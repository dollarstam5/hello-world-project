BEGIN;

-- Close the NULL semantics gap in the original validation: SQL NOT IN returns
-- NULL for a NULL value, which is not sufficient inside a PL/pgSQL IF guard.
-- A publication must always have an explicit author scope and urgency.
CREATE OR REPLACE FUNCTION public.publish_flash(
  p_flash_id UUID,
  p_latitude DOUBLE PRECISION,
  p_longitude DOUBLE PRECISION,
  p_accuracy_meters DOUBLE PRECISION
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
DECLARE
  flash_row public.flashes%ROWTYPE;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'not_authenticated' USING ERRCODE = '42501';
  END IF;

  IF p_flash_id IS NULL
     OR p_latitude IS NULL
     OR p_longitude IS NULL
     OR p_accuracy_meters IS NULL
     OR NOT (p_latitude BETWEEN -90 AND 90)
     OR NOT (p_longitude BETWEEN -180 AND 180)
     OR NOT (p_accuracy_meters BETWEEN 0 AND 5000) THEN
    RAISE EXCEPTION 'invalid_location' USING ERRCODE = '22023';
  END IF;

  SELECT f.* INTO flash_row
  FROM public.flashes AS f
  WHERE f.id = p_flash_id
    AND f.author_id = auth.uid()
    AND f.deleted_at IS NULL
  FOR UPDATE;

  IF NOT FOUND OR flash_row.status <> 'draft' THEN
    RAISE EXCEPTION 'flash_not_found_or_not_owner_or_not_draft'
      USING ERRCODE = '42501';
  END IF;

  IF nullif(btrim(flash_row.title), '') IS NULL
     OR nullif(btrim(flash_row.body), '') IS NULL
     OR flash_row.expires_at IS NULL
     OR flash_row.expires_at <= (extract(epoch FROM now()) * 1000)::bigint
     OR flash_row.kind IS NULL
     OR flash_row.kind NOT IN ('need', 'offer')
     OR flash_row.category IS NULL
     OR flash_row.category NOT IN (
       'personal', 'professional', 'commercial', 'home', 'transport',
       'food', 'education', 'health', 'events', 'other'
     )
     OR flash_row.time_slot IS NULL
     OR flash_row.time_slot NOT IN ('now', 'today', 'tomorrow', 'this_week')
     OR nullif(btrim(flash_row.area_label), '') IS NULL
     OR flash_row.scope IS NULL
     OR flash_row.scope NOT IN ('current_area', 'expanded_area', 'half_city', 'whole_city')
     OR flash_row.urgency IS NULL
     OR flash_row.urgency NOT IN ('urgent', 'very_urgent', 'today', 'as_soon_as_possible', 'anytime') THEN
    RAISE EXCEPTION 'flash_content_incomplete' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.flash_private_locations (
    flash_id, author_id, latitude, longitude, accuracy_meters
  ) VALUES (
    flash_row.id, flash_row.author_id, p_latitude, p_longitude, p_accuracy_meters
  )
  ON CONFLICT (flash_id) DO UPDATE
    SET author_id = EXCLUDED.author_id,
        latitude = EXCLUDED.latitude,
        longitude = EXCLUDED.longitude,
        accuracy_meters = EXCLUDED.accuracy_meters,
        updated_at = now();

  INSERT INTO private.flash_lifecycle_authorizations (
    transaction_id, actor_id, flash_id, transition
  ) VALUES (txid_current(), auth.uid(), flash_row.id, 'publish');

  UPDATE public.flashes
     SET status = 'live',
         updated_at = (extract(epoch FROM now()) * 1000)::bigint,
         server_updated_at = now()
   WHERE id = flash_row.id
     AND author_id = auth.uid()
     AND status = 'draft';

  RETURN FOUND;
END;
$$;

REVOKE ALL ON FUNCTION public.publish_flash(UUID, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.publish_flash(UUID, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION)
  TO authenticated;

COMMENT ON FUNCTION public.publish_flash(UUID, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION) IS
  'Authenticated owner-only atomic draft publication. Validates non-null author scope and urgency; Scan applies both visitor radius and author scope; precise coordinates remain private.';

COMMIT;
