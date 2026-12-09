BEGIN;

-- The confirmed user distance is a separate upper bound from the UI radius
-- and the author's publication scope. All three are enforced in raw meters.
-- Replace the previous eight-argument RPC with a backward-compatible signature:
-- the new maximum-distance argument defaults to NULL for existing named callers.
DROP FUNCTION IF EXISTS public.scan_public_flashes(
  TEXT, TEXT, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION, INTEGER, TEXT[], TEXT[]
);

CREATE FUNCTION public.scan_public_flashes(
  p_text TEXT DEFAULT NULL,
  p_category TEXT DEFAULT NULL,
  p_latitude DOUBLE PRECISION DEFAULT NULL,
  p_longitude DOUBLE PRECISION DEFAULT NULL,
  p_radius_km DOUBLE PRECISION DEFAULT 5,
  p_limit INTEGER DEFAULT 50,
  p_strict_filters TEXT[] DEFAULT ARRAY[]::TEXT[],
  p_preference_filters TEXT[] DEFAULT ARRAY[]::TEXT[],
  p_max_distance_km DOUBLE PRECISION DEFAULT NULL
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
  matched_strict_filters TEXT[],
  matched_preference_filters TEXT[]
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
BEGIN
  IF p_latitude IS NULL OR p_longitude IS NULL
     OR NOT (p_latitude BETWEEN -90 AND 90)
     OR NOT (p_longitude BETWEEN -180 AND 180) THEN
    RAISE EXCEPTION 'invalid_scan_coordinates' USING ERRCODE = '22023';
  END IF;

  IF p_radius_km IS NULL OR NOT (p_radius_km > 0 AND p_radius_km <= 50) THEN
    RAISE EXCEPTION 'invalid_scan_radius' USING ERRCODE = '22023';
  END IF;

  IF p_max_distance_km IS NOT NULL
     AND NOT (p_max_distance_km > 0 AND p_max_distance_km <= 50) THEN
    RAISE EXCEPTION 'invalid_scan_max_distance' USING ERRCODE = '22023';
  END IF;

  IF p_category IS NOT NULL AND p_category NOT IN (
    'personal', 'professional', 'commercial', 'home', 'transport',
    'food', 'education', 'health', 'events', 'other'
  ) THEN
    RAISE EXCEPTION 'invalid_scan_category' USING ERRCODE = '22023';
  END IF;

  IF length(coalesce(p_text, '')) > 120 THEN
    RAISE EXCEPTION 'scan_text_too_long' USING ERRCODE = '22023';
  END IF;

  IF coalesce(cardinality(p_strict_filters), 0) > 12
     OR coalesce(cardinality(p_preference_filters), 0) > 12
     OR EXISTS (
       SELECT 1
       FROM unnest(coalesce(p_strict_filters, ARRAY[]::TEXT[])
         || coalesce(p_preference_filters, ARRAY[]::TEXT[])) AS supplied(value)
       WHERE nullif(btrim(supplied.value), '') IS NULL
          OR length(supplied.value) > 120
     ) THEN
    RAISE EXCEPTION 'invalid_scan_filters' USING ERRCODE = '22023';
  END IF;

  RETURN QUERY
  WITH visitor AS (
    SELECT extensions.ST_SetSRID(
      extensions.ST_MakePoint(p_longitude, p_latitude),
      4326
    )::extensions.geography AS location
  ),
  candidates AS (
    SELECT
      f.id,
      f.kind,
      f.category,
      f.title,
      f.time_slot,
      coalesce(nullif(btrim(f.area_label), ''), 'Zone non précisée') AS area_label,
      f.created_at,
      f.expires_at,
      CASE f.scope
        WHEN 'current_area' THEN 500.0
        WHEN 'expanded_area' THEN 2000.0
        WHEN 'half_city' THEN 5000.0
        WHEN 'whole_city' THEN 15000.0
        ELSE NULL
      END AS author_radius_m,
      extensions.ST_Distance(loc.location, visitor.location) AS raw_distance_m,
      ARRAY(
        SELECT btrim(required.value)
        FROM unnest(coalesce(p_strict_filters, ARRAY[]::TEXT[])) AS required(value)
        WHERE position(lower(btrim(required.value)) IN translate(lower(concat_ws(' ', f.title, f.body)), 'àáâäãåçèéêëìíîïñòóôöõùúûüýÿ', 'aaaaaaceeeeiiiinooooouuuuyy')) > 0
          OR (
            lower(btrim(required.value)) IN (
              'ouvert maintenant', 'disponible maintenant',
              'open now', 'available now', 'maintenant', 'tout de suite'
            )
            AND f.time_slot = 'now'
          )
          OR (
            lower(btrim(required.value)) IN ('demain', 'demain matin')
            AND f.time_slot = 'tomorrow'
          )
          OR (
            lower(btrim(required.value)) IN ('aujourd hui', 'ce soir', 'cet apres midi')
            AND f.time_slot = 'today'
          )
          OR (
            lower(btrim(required.value)) IN ('cette semaine', 'ce week end')
            AND f.time_slot = 'this_week'
          )
      ) AS matched_strict_filters,
      ARRAY(
        SELECT btrim(preference.value)
        FROM unnest(coalesce(p_preference_filters, ARRAY[]::TEXT[])) AS preference(value)
        WHERE position(
          lower(btrim(preference.value))
          IN translate(lower(concat_ws(' ', f.title, f.body)), 'àáâäãåçèéêëìíîïñòóôöõùúûüýÿ', 'aaaaaaceeeeiiiinooooouuuuyy')
        ) > 0
        OR (
          lower(btrim(preference.value)) IN ('demain', 'demain matin')
          AND f.time_slot = 'tomorrow'
        )
        OR (
          lower(btrim(preference.value)) IN ('aujourd hui', 'ce soir', 'cet apres midi')
          AND f.time_slot = 'today'
        )
        OR (
          lower(btrim(preference.value)) IN ('cette semaine', 'ce week end')
          AND f.time_slot = 'this_week'
        )
        OR (
          lower(btrim(preference.value)) IN ('maintenant', 'tout de suite')
          AND f.time_slot = 'now'
        )
      ) AS matched_preference_filters
    FROM public.flashes AS f
    JOIN public.flash_private_locations AS loc
      ON loc.flash_id = f.id
     AND loc.author_id = f.author_id
    CROSS JOIN visitor
    WHERE extensions.ST_DWithin(
      loc.location,
      visitor.location,
      p_radius_km * 1000.0
    )
      AND f.status = 'live'
      AND f.deleted_at IS NULL
      AND f.expires_at > (extract(epoch FROM now()) * 1000)::bigint
      AND f.kind IN ('need', 'offer')
      AND f.category IN (
        'personal', 'professional', 'commercial', 'home', 'transport',
        'food', 'education', 'health', 'events', 'other'
      )
      AND f.time_slot IN ('now', 'today', 'tomorrow', 'this_week')
      AND f.scope IN ('current_area', 'expanded_area', 'half_city', 'whole_city')
      AND (p_category IS NULL OR f.category = p_category)
      AND (
        cardinality(coalesce(p_strict_filters, ARRAY[]::TEXT[])) > 0
        OR cardinality(coalesce(p_preference_filters, ARRAY[]::TEXT[])) > 0
        OR nullif(btrim(p_text), '') IS NULL
        OR f.title ILIKE '%' || btrim(p_text) || '%'
        OR f.body ILIKE '%' || btrim(p_text) || '%'
      )
      -- Strict criteria are conjunctive: every one must be evidenced in the
      -- public title/body, except the explicit "available now" concept which
      -- is backed by the structured time_slot field.
      AND NOT EXISTS (
        SELECT 1
        FROM unnest(coalesce(p_strict_filters, ARRAY[]::TEXT[])) AS required(value)
        WHERE NOT (
          position(lower(btrim(required.value)) IN translate(lower(concat_ws(' ', f.title, f.body)), 'àáâäãåçèéêëìíîïñòóôöõùúûüýÿ', 'aaaaaaceeeeiiiinooooouuuuyy')) > 0
          OR (
            lower(btrim(required.value)) IN (
              'ouvert maintenant', 'disponible maintenant',
              'open now', 'available now', 'maintenant', 'tout de suite'
            )
            AND f.time_slot = 'now'
          )
          OR (
            lower(btrim(required.value)) IN ('demain', 'demain matin')
            AND f.time_slot = 'tomorrow'
          )
          OR (
            lower(btrim(required.value)) IN ('aujourd hui', 'ce soir', 'cet apres midi')
            AND f.time_slot = 'today'
          )
          OR (
            lower(btrim(required.value)) IN ('cette semaine', 'ce week end')
            AND f.time_slot = 'this_week'
          )
        )
      )
  )
  SELECT
    c.id,
    c.kind,
    c.category,
    c.title,
    c.time_slot,
    c.area_label,
    round((c.raw_distance_m / 1000.0)::numeric, 1)::double precision,
    c.created_at,
    c.expires_at,
    c.matched_strict_filters,
    c.matched_preference_filters
  FROM candidates AS c
  WHERE c.author_radius_m IS NOT NULL
    AND c.raw_distance_m <= LEAST(
      p_radius_km * 1000.0,
      coalesce(p_max_distance_km * 1000.0, p_radius_km * 1000.0),
      c.author_radius_m
    )
  -- Preferences only influence ordering; they never appear in the WHERE clause.
  ORDER BY cardinality(c.matched_preference_filters) DESC,
           c.raw_distance_m ASC,
           c.created_at DESC,
           c.id
  LIMIT least(greatest(coalesce(p_limit, 50), 1), 50);
END
$$;

REVOKE ALL ON FUNCTION public.scan_public_flashes(
  TEXT, TEXT, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION, INTEGER, TEXT[], TEXT[], DOUBLE PRECISION
) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.scan_public_flashes(
  TEXT, TEXT, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION, INTEGER, TEXT[], TEXT[], DOUBLE PRECISION
) TO anon, authenticated;

COMMENT ON FUNCTION public.scan_public_flashes(
  TEXT, TEXT, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION, INTEGER, TEXT[], TEXT[], DOUBLE PRECISION
) IS
  'Public proximity search. Strict confirmed criteria are conjunctive text/available-now filters; preference matches only rank candidates. Enforces the minimum of visitor radius, confirmed maximum distance, and author Flash scope in raw meters; never returns precise coordinates.';

COMMIT;
