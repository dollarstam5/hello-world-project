BEGIN;

-- Scan V1 has a strict 2 km visitor-radius ceiling. Keep the shared
-- scan_public_flashes RPC unchanged for Flash feed and Radar discovery.
CREATE OR REPLACE FUNCTION public.scan_nearby_flashes(
  p_text TEXT DEFAULT NULL,
  p_category TEXT DEFAULT NULL,
  p_latitude DOUBLE PRECISION DEFAULT NULL,
  p_longitude DOUBLE PRECISION DEFAULT NULL,
  p_radius_km DOUBLE PRECISION DEFAULT 2,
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
  expires_at BIGINT
)
LANGUAGE plpgsql
STABLE
SET search_path = pg_catalog, public
AS $$
BEGIN
  IF p_radius_km IS NULL OR NOT (p_radius_km > 0 AND p_radius_km <= 2) THEN
    RAISE EXCEPTION 'invalid_scan_radius' USING ERRCODE = '22023';
  END IF;

  RETURN QUERY
  SELECT *
  FROM public.scan_public_flashes(
    p_text,
    p_category,
    p_latitude,
    p_longitude,
    p_radius_km,
    p_limit
  );
END
$$;

REVOKE ALL ON FUNCTION public.scan_nearby_flashes(TEXT, TEXT, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION, INTEGER) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.scan_nearby_flashes(TEXT, TEXT, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION, INTEGER) TO anon, authenticated;

COMMENT ON FUNCTION public.scan_nearby_flashes(TEXT, TEXT, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION, INTEGER) IS
  'Scan V1 public proximity search. Enforces a strict visitor radius above 0 km and at most 2 km before delegating to the shared public Flash discovery RPC.';

COMMIT;
