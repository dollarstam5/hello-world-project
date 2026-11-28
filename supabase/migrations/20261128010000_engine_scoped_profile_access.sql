-- Engine-scoped authorization to read a member's full profile.
-- Presence discovery is deliberately not represented here: the En direct eye
-- control belongs to the presence engine's own presence lifecycle.
CREATE TABLE public.profile_access_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  profile_owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  engine TEXT NOT NULL CHECK (engine IN ('flash', 'scan', 'radar')),
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'approved', 'denied', 'revoked')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  responded_at TIMESTAMPTZ,
  CONSTRAINT profile_access_request_not_self CHECK (requester_id <> profile_owner_id)
);

CREATE UNIQUE INDEX profile_access_one_active_request_per_engine
  ON public.profile_access_requests (requester_id, profile_owner_id, engine)
  WHERE status IN ('pending', 'approved');

CREATE INDEX profile_access_requests_owner_inbox_idx
  ON public.profile_access_requests (profile_owner_id, status, created_at DESC);

ALTER TABLE public.profile_access_requests ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.profile_access_requests FROM PUBLIC, anon;
GRANT SELECT ON public.profile_access_requests TO authenticated;
GRANT UPDATE (status, updated_at, responded_at)
  ON public.profile_access_requests TO authenticated;

CREATE POLICY "members read their own profile access requests"
  ON public.profile_access_requests
  FOR SELECT
  TO authenticated
  USING (
    requester_id = (SELECT auth.uid())
    OR profile_owner_id = (SELECT auth.uid())
  );

CREATE POLICY "profile owners respond to access requests"
  ON public.profile_access_requests
  FOR UPDATE
  TO authenticated
  USING (profile_owner_id = (SELECT auth.uid()))
  WITH CHECK (profile_owner_id = (SELECT auth.uid()));

CREATE OR REPLACE FUNCTION public.enforce_profile_access_request_transition()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog, public
AS $$
BEGIN
  IF NEW.requester_id IS DISTINCT FROM OLD.requester_id
     OR NEW.profile_owner_id IS DISTINCT FROM OLD.profile_owner_id
     OR NEW.engine IS DISTINCT FROM OLD.engine
     OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'profile access request identity is immutable';
  END IF;

  IF auth.uid() IS DISTINCT FROM OLD.profile_owner_id THEN
    RAISE EXCEPTION 'only the profile owner may respond';
  END IF;

  IF NOT (
    (OLD.status = 'pending' AND NEW.status IN ('approved', 'denied'))
    OR (OLD.status = 'approved' AND NEW.status = 'revoked')
  ) THEN
    RAISE EXCEPTION 'invalid profile access request transition';
  END IF;

  NEW.updated_at := now();
  NEW.responded_at := now();
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.enforce_profile_access_request_transition()
  FROM PUBLIC, anon, authenticated;

CREATE TRIGGER enforce_profile_access_request_transition
  BEFORE UPDATE ON public.profile_access_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_profile_access_request_transition();

COMMENT ON TABLE public.profile_access_requests IS
  'Explicit per-engine consent requests to read a member profile in Flash, Scan or Radar. It does not control presence discovery.';

-- Full profile data is exposed only through this narrowly-scoped RPC.
-- SECURITY DEFINER is required because ordinary profile RLS is owner-only;
-- the function independently checks auth.uid(), engine and approved consent.
CREATE OR REPLACE FUNCTION public.get_engine_profile_full(
  p_profile_owner_id UUID,
  p_engine TEXT
)
RETURNS TABLE (
  display_name TEXT,
  handle TEXT,
  bio TEXT,
  locale TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
BEGIN
  IF auth.uid() IS NULL
     OR p_engine NOT IN ('flash', 'scan', 'radar') THEN
    RETURN;
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.profile_access_requests AS access_request
    WHERE access_request.requester_id = auth.uid()
      AND access_request.profile_owner_id = p_profile_owner_id
      AND access_request.engine = p_engine
      AND access_request.status = 'approved'
  ) THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT
    profile.display_name,
    profile.handle,
    profile.bio,
    profile.locale
  FROM public.profiles AS profile
  WHERE profile.id = p_profile_owner_id
    AND profile.status = 'active'
    AND profile.deleted_at IS NULL;
END;
$$;

REVOKE ALL ON FUNCTION public.get_engine_profile_full(UUID, TEXT)
  FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_engine_profile_full(UUID, TEXT)
  TO authenticated;

COMMENT ON FUNCTION public.get_engine_profile_full(UUID, TEXT) IS
  'Returns the approved profile fields only when the caller has explicit, active consent for the requested engine.';

-- Requests are created by opaque profile reference, not by exposing auth user IDs.
CREATE OR REPLACE FUNCTION public.request_engine_profile_access(
  p_profile_ref UUID,
  p_engine TEXT
)
RETURNS public.profile_access_requests
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
DECLARE
  v_owner_id UUID;
  v_request public.profile_access_requests;
BEGIN
  IF auth.uid() IS NULL
     OR p_profile_ref IS NULL
     OR p_engine NOT IN ('flash', 'scan', 'radar') THEN
    RAISE EXCEPTION 'invalid_profile_access_request' USING ERRCODE = '22023';
  END IF;

  SELECT profile.id INTO v_owner_id
  FROM public.profiles AS profile
  WHERE profile.profile_ref = p_profile_ref
    AND profile.status = 'active'
    AND profile.deleted_at IS NULL;

  IF v_owner_id IS NULL THEN
    RAISE EXCEPTION 'profile_not_found' USING ERRCODE = 'P0002';
  END IF;

  IF v_owner_id = auth.uid() THEN
    RAISE EXCEPTION 'cannot_request_own_profile' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO v_request
  FROM public.profile_access_requests AS existing
  WHERE existing.requester_id = auth.uid()
    AND existing.profile_owner_id = v_owner_id
    AND existing.engine = p_engine
    AND existing.status IN ('pending', 'approved');

  IF FOUND THEN
    RETURN v_request;
  END IF;

  INSERT INTO public.profile_access_requests (requester_id, profile_owner_id, engine)
  VALUES (auth.uid(), v_owner_id, p_engine)
  RETURNING * INTO v_request;

  RETURN v_request;
END;
$$;

REVOKE ALL ON FUNCTION public.request_engine_profile_access(UUID, TEXT)
  FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.request_engine_profile_access(UUID, TEXT)
  TO authenticated;

COMMENT ON FUNCTION public.request_engine_profile_access(UUID, TEXT) IS
  'Creates an engine-scoped access request using an opaque profile reference; does not expose internal auth IDs.';

CREATE OR REPLACE FUNCTION public.get_engine_profile_full(
  p_profile_ref UUID,
  p_engine TEXT
)
RETURNS TABLE (
  display_name TEXT,
  handle TEXT,
  bio TEXT,
  locale TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
DECLARE
  v_owner_id UUID;
BEGIN
  IF auth.uid() IS NULL
     OR p_profile_ref IS NULL
     OR p_engine NOT IN ('flash', 'scan', 'radar') THEN
    RETURN;
  END IF;

  SELECT profile.id INTO v_owner_id
  FROM public.profiles AS profile
  WHERE profile.profile_ref = p_profile_ref
    AND profile.status = 'active'
    AND profile.deleted_at IS NULL;

  IF v_owner_id IS NULL OR NOT EXISTS (
    SELECT 1
    FROM public.profile_access_requests AS access_request
    WHERE access_request.requester_id = auth.uid()
      AND access_request.profile_owner_id = v_owner_id
      AND access_request.engine = p_engine
      AND access_request.status = 'approved'
  ) THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT
    profile.display_name,
    profile.handle,
    profile.bio,
    profile.locale
  FROM public.profiles AS profile
  WHERE profile.id = v_owner_id
    AND profile.status = 'active'
    AND profile.deleted_at IS NULL;
END;
$$;

REVOKE ALL ON FUNCTION public.get_engine_profile_full(UUID, TEXT)
  FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_engine_profile_full(UUID, TEXT)
  TO authenticated;

COMMENT ON FUNCTION public.get_engine_profile_full(UUID, TEXT) IS
  'Returns the approved profile fields only when the caller has explicit, active consent for the requested engine and opaque profile reference.';

-- Scan's author preview is attached to a content row the caller can already see.
-- It is deliberately independent of En direct presence and has no profile-wide
-- opt-in switch. The RPC returns only a small projection plus an opaque ref.
CREATE OR REPLACE FUNCTION public.scan_public_flashes_with_author_preview(
  p_text TEXT DEFAULT NULL,
  p_category TEXT DEFAULT NULL,
  p_latitude DOUBLE PRECISION DEFAULT NULL,
  p_longitude DOUBLE PRECISION DEFAULT NULL,
  p_radius_km DOUBLE PRECISION DEFAULT 5,
  p_limit INTEGER DEFAULT 50
)
RETURNS TABLE (
  id UUID,
  kind TEXT,
  category TEXT,
  title TEXT,
  time_slot TEXT,
  area_label TEXT,
  distance_km DOUBLE PRECISION,
  created_at BIGINT,
  expires_at BIGINT,
  author_preview JSONB
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
  SELECT
    scanned.id,
    scanned.kind,
    scanned.category,
    scanned.title,
    scanned.time_slot,
    scanned.area_label,
    scanned.distance_km,
    scanned.created_at,
    scanned.expires_at,
    CASE
      WHEN profile.profile_ref IS NULL THEN NULL
      ELSE jsonb_build_object(
        'profile_ref', profile.profile_ref,
        'display_name', coalesce(profile.display_name, ''),
        'area_label', scanned.area_label,
        'summary', left(coalesce(profile.bio, ''), 160),
        'category', scanned.category
      )
    END AS author_preview
  FROM public.scan_public_flashes(
    p_text, p_category, p_latitude, p_longitude, p_radius_km, p_limit
  ) AS scanned
  JOIN public.flashes AS flash ON flash.id = scanned.id
  LEFT JOIN public.profiles AS profile
    ON profile.id = flash.author_id
   AND profile.status = 'active'
   AND profile.deleted_at IS NULL
$$;

REVOKE ALL ON FUNCTION public.scan_public_flashes_with_author_preview(
  TEXT, TEXT, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION, INTEGER
) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.scan_public_flashes_with_author_preview(
  TEXT, TEXT, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION, INTEGER
) TO anon, authenticated;

COMMENT ON FUNCTION public.scan_public_flashes_with_author_preview(
  TEXT, TEXT, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION, INTEGER
) IS
  'Scan result projection with a minimal author preview attached to visible Flash content; does not consult En direct presence or a global profile visibility flag.';
