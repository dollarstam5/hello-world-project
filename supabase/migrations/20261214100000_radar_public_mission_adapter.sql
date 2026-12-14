BEGIN;

-- Dedicated non-exposed schema: do not change privileges on any shared schema.
CREATE SCHEMA IF NOT EXISTS radar_private;
REVOKE ALL ON SCHEMA radar_private FROM PUBLIC, anon, authenticated;
GRANT USAGE ON SCHEMA radar_private TO authenticated;

CREATE TABLE radar_private.radar_mission_publications (
  mission_id UUID PRIMARY KEY REFERENCES public.missions(id) ON DELETE CASCADE,
  published_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  published_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  revoked_at TIMESTAMPTZ
);

ALTER TABLE radar_private.radar_mission_publications ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE radar_private.radar_mission_publications FROM PUBLIC, anon, authenticated;

COMMENT ON TABLE radar_private.radar_mission_publications IS
  'Explicit author opt-in for public Radar discovery. Never exposed directly; accessed only through guarded RPCs.';

CREATE OR REPLACE FUNCTION radar_private.publish_mission_for_radar(p_mission_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, auth
AS $$
DECLARE
  actor UUID := auth.uid();
BEGIN
  IF actor IS NULL THEN
    RAISE EXCEPTION 'authentication_required' USING ERRCODE = '42501';
  END IF;

  PERFORM 1
  FROM public.missions AS m
  WHERE m.id = p_mission_id
    AND m.author_id = actor
    AND m.status = 'open'
    AND m.assignee_id IS NULL
    AND m.deleted_at IS NULL
    AND (m.due_at IS NULL OR m.due_at > (extract(epoch FROM clock_timestamp()) * 1000)::bigint)
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'mission_not_publishable' USING ERRCODE = '42501';
  END IF;

  INSERT INTO radar_private.radar_mission_publications (mission_id, published_by, published_at, revoked_at)
  VALUES (p_mission_id, actor, clock_timestamp(), NULL)
  ON CONFLICT (mission_id) DO UPDATE
    SET published_by = EXCLUDED.published_by,
        published_at = EXCLUDED.published_at,
        revoked_at = NULL;
END;
$$;

CREATE OR REPLACE FUNCTION radar_private.revoke_mission_radar_publication(p_mission_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, auth
AS $$
DECLARE
  actor UUID := auth.uid();
BEGIN
  IF actor IS NULL THEN
    RAISE EXCEPTION 'authentication_required' USING ERRCODE = '42501';
  END IF;

  UPDATE radar_private.radar_mission_publications AS publication
  SET revoked_at = clock_timestamp()
  FROM public.missions AS mission
  WHERE publication.mission_id = p_mission_id
    AND publication.published_by = actor
    AND mission.id = publication.mission_id
    AND mission.author_id = actor
    AND publication.revoked_at IS NULL;
END;
$$;

CREATE OR REPLACE FUNCTION radar_private.search_radar_public_missions(
  p_query TEXT DEFAULT NULL,
  p_limit INTEGER DEFAULT 30
)
RETURNS TABLE (
  id UUID,
  title TEXT,
  reward_amount NUMERIC,
  reward_currency TEXT,
  created_at BIGINT,
  due_at BIGINT
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, auth
AS $$
DECLARE
  actor UUID := auth.uid();
  normalized_query TEXT := NULLIF(btrim(p_query), '');
BEGIN
  IF actor IS NULL THEN
    RAISE EXCEPTION 'authentication_required' USING ERRCODE = '42501';
  END IF;
  IF p_query IS NOT NULL AND char_length(p_query) > 120 THEN
    RAISE EXCEPTION 'invalid_query' USING ERRCODE = '22023';
  END IF;
  IF p_limit IS NULL OR p_limit < 1 OR p_limit > 50 THEN
    RAISE EXCEPTION 'invalid_limit' USING ERRCODE = '22023';
  END IF;

  RETURN QUERY
  WITH eligible_public_missions AS MATERIALIZED (
    SELECT m.id, m.title, m.reward_amount, m.reward_currency, m.created_at, m.due_at
    FROM public.missions AS m
    INNER JOIN radar_private.radar_mission_publications AS publication
      ON publication.mission_id = m.id
    WHERE publication.revoked_at IS NULL
      AND publication.published_by = m.author_id
      AND m.author_id <> actor
      AND m.status = 'open'
      AND m.assignee_id IS NULL
      AND m.deleted_at IS NULL
      AND (m.due_at IS NULL OR m.due_at > (extract(epoch FROM statement_timestamp()) * 1000)::bigint)
  )
  SELECT eligible.id, eligible.title, eligible.reward_amount, eligible.reward_currency,
         eligible.created_at, eligible.due_at
  FROM eligible_public_missions AS eligible
  WHERE normalized_query IS NULL
     OR position(lower(normalized_query) IN lower(eligible.title)) > 0
  ORDER BY eligible.created_at DESC, eligible.id ASC
  LIMIT p_limit;
END;
$$;

CREATE OR REPLACE FUNCTION radar_private.get_radar_public_mission(p_mission_id UUID)
RETURNS TABLE (
  id UUID,
  title TEXT,
  reward_amount NUMERIC,
  reward_currency TEXT,
  created_at BIGINT,
  due_at BIGINT
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, auth
AS $$
DECLARE
  actor UUID := auth.uid();
BEGIN
  IF actor IS NULL THEN
    RAISE EXCEPTION 'authentication_required' USING ERRCODE = '42501';
  END IF;

  RETURN QUERY
  SELECT m.id, m.title, m.reward_amount, m.reward_currency, m.created_at, m.due_at
  FROM public.missions AS m
  INNER JOIN radar_private.radar_mission_publications AS publication
    ON publication.mission_id = m.id
  WHERE m.id = p_mission_id
    AND publication.revoked_at IS NULL
    AND publication.published_by = m.author_id
    AND m.author_id <> actor
    AND m.status = 'open'
    AND m.assignee_id IS NULL
    AND m.deleted_at IS NULL
    AND (m.due_at IS NULL OR m.due_at > (extract(epoch FROM statement_timestamp()) * 1000)::bigint)
  LIMIT 1;
END;
$$;

-- The privileged implementation lives outside exposed API schemas.
-- Public RPCs are SECURITY INVOKER wrappers only.
REVOKE ALL ON FUNCTION radar_private.publish_mission_for_radar(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION radar_private.revoke_mission_radar_publication(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION radar_private.search_radar_public_missions(TEXT, INTEGER) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION radar_private.get_radar_public_mission(UUID) FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION radar_private.publish_mission_for_radar(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION radar_private.revoke_mission_radar_publication(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION radar_private.search_radar_public_missions(TEXT, INTEGER) TO authenticated;
GRANT EXECUTE ON FUNCTION radar_private.get_radar_public_mission(UUID) TO authenticated;

CREATE OR REPLACE FUNCTION public.publish_mission_for_radar(p_mission_id UUID)
RETURNS VOID LANGUAGE sql SECURITY INVOKER SET search_path = pg_catalog
AS $$ SELECT radar_private.publish_mission_for_radar(p_mission_id) $$;

CREATE OR REPLACE FUNCTION public.revoke_mission_radar_publication(p_mission_id UUID)
RETURNS VOID LANGUAGE sql SECURITY INVOKER SET search_path = pg_catalog
AS $$ SELECT radar_private.revoke_mission_radar_publication(p_mission_id) $$;

CREATE OR REPLACE FUNCTION public.search_radar_public_missions(
  p_query TEXT DEFAULT NULL, p_limit INTEGER DEFAULT 30
)
RETURNS TABLE (
  id UUID, title TEXT, reward_amount NUMERIC, reward_currency TEXT,
  created_at BIGINT, due_at BIGINT
)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = pg_catalog
AS $$ SELECT * FROM radar_private.search_radar_public_missions(p_query, p_limit) $$;

CREATE OR REPLACE FUNCTION public.get_radar_public_mission(p_mission_id UUID)
RETURNS TABLE (
  id UUID, title TEXT, reward_amount NUMERIC, reward_currency TEXT,
  created_at BIGINT, due_at BIGINT
)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = pg_catalog
AS $$ SELECT * FROM radar_private.get_radar_public_mission(p_mission_id) $$;

REVOKE ALL ON FUNCTION public.publish_mission_for_radar(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.revoke_mission_radar_publication(UUID) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.search_radar_public_missions(TEXT, INTEGER) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.get_radar_public_mission(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.publish_mission_for_radar(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.revoke_mission_radar_publication(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.search_radar_public_missions(TEXT, INTEGER) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_radar_public_mission(UUID) TO authenticated;

COMMENT ON FUNCTION public.search_radar_public_missions(TEXT, INTEGER) IS
  'Invoker wrapper for the private Radar Mission adapter; filters eligibility before matching.';
COMMENT ON FUNCTION public.get_radar_public_mission(UUID) IS
  'Invoker wrapper; revalidates explicit publication and eligibility in the private adapter.';

COMMIT;
