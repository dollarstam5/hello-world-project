BEGIN;

-- Scan now enforces both visitor radius and author publication scope in raw
-- meters. Publication is therefore safe to expose to authenticated owners.
-- The RPC writes exact coordinates only to the private location table.
REVOKE ALL ON FUNCTION public.publish_flash(UUID, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.publish_flash(UUID, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION)
  TO authenticated;

COMMENT ON FUNCTION public.publish_flash(UUID, DOUBLE PRECISION, DOUBLE PRECISION, DOUBLE PRECISION) IS
  'Authenticated owner-only atomic draft publication. Scan applies both visitor radius and author scope; precise coordinates remain private.';

COMMIT;
