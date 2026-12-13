BEGIN;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SELECT plan(5);

SELECT has_function(
  'public',
  'scan_nearby_flashes',
  ARRAY['text', 'text', 'double precision', 'double precision', 'double precision', 'integer'],
  'Scan has a dedicated radius-capped public discovery RPC'
);
SELECT ok(
  position('DEFAULT 2' IN pg_get_function_arguments(
    'public.scan_nearby_flashes(text,text,double precision,double precision,double precision,integer)'::regprocedure
  )) > 0,
  'the dedicated Scan RPC defaults to a 2 km radius'
);
SELECT throws_ok(
  $$SELECT * FROM public.scan_nearby_flashes(NULL, NULL, 4.02, 9.69, 2.01, 50)$$,
  '22023', 'invalid_scan_radius',
  'Scan rejects a radius just above 2 km'
);
SELECT throws_ok(
  $$SELECT * FROM public.scan_nearby_flashes(NULL, NULL, 4.02, 9.69, 50, 50)$$,
  '22023', 'invalid_scan_radius',
  'Scan rejects the legacy 50 km radius'
);
SELECT lives_ok(
  $$SELECT * FROM public.scan_nearby_flashes(NULL, NULL, 4.02, 9.69, 2, 50)$$,
  'Scan accepts its exact 2 km maximum'
);

SELECT * FROM finish();
ROLLBACK;
