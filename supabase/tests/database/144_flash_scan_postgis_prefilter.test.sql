BEGIN;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SELECT plan(10);

SELECT ok(
  position('st_dwithin' IN lower(pg_get_functiondef(
    'public.scan_public_flashes(text,text,double precision,double precision,double precision,integer,text[],text[],double precision)'::regprocedure
  ))) > 0,
  'Scan uses PostGIS ST_DWithin for the visitor-radius spatial prefilter'
);
SELECT ok(
  position('loc.location' IN pg_get_functiondef(
    'public.scan_public_flashes(text,text,double precision,double precision,double precision,integer,text[],text[],double precision)'::regprocedure
  )) > 0,
  'the spatial prefilter uses the derived private geography column'
);
SELECT ok(
  position('st_distance' IN lower(pg_get_functiondef(
    'public.scan_public_flashes(text,text,double precision,double precision,double precision,integer,text[],text[],double precision)'::regprocedure
  ))) > 0,
  'Scan computes final distance with PostGIS ST_Distance'
);
SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_indexes
    WHERE schemaname = 'public'
      AND tablename = 'flash_private_locations'
      AND indexname = 'flash_private_locations_geography_gist'
  ),
  'the geography prefilter has the expected GiST index available'
);
SELECT ok(
  position('latitude' IN pg_get_function_result(
    'public.scan_public_flashes(text,text,double precision,double precision,double precision,integer,text[],text[],double precision)'::regprocedure
  )) = 0
  AND position('longitude' IN pg_get_function_result(
    'public.scan_public_flashes(text,text,double precision,double precision,double precision,integer,text[],text[],double precision)'::regprocedure
  )) = 0,
  'Scan public return schema does not expose private latitude or longitude'
);

INSERT INTO auth.users (
  id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data
) VALUES (
  'f7400000-0000-4000-8000-000000000001',
  'authenticated', 'authenticated', 'scan-b4-prefilter@example.invalid', '', now(), '{}', '{}'
);

INSERT INTO public.flashes (
  id, author_id, title, body, status, expires_at,
  kind, category, time_slot, area_label, scope, urgency
) VALUES
  ('f7500000-0000-4000-8000-000000000001','f7400000-0000-4000-8000-000000000001','B4 geospatial 400m','B4 geospatial test','live',(extract(epoch FROM now())*1000)::bigint+3600000,'need','personal','today','Akwa','current_area','today'),
  ('f7500000-0000-4000-8000-000000000002','f7400000-0000-4000-8000-000000000001','B4 geospatial 1500m','B4 geospatial test','live',(extract(epoch FROM now())*1000)::bigint+3600000,'need','personal','today','Akwa','expanded_area','today'),
  ('f7500000-0000-4000-8000-000000000003','f7400000-0000-4000-8000-000000000001','B4 geospatial author cutoff','B4 geospatial test','live',(extract(epoch FROM now())*1000)::bigint+3600000,'need','personal','today','Akwa','current_area','today'),
  ('f7500000-0000-4000-8000-000000000004','f7400000-0000-4000-8000-000000000001','B4 geospatial visitor cutoff','B4 geospatial test','live',(extract(epoch FROM now())*1000)::bigint+3600000,'need','personal','today','Akwa','whole_city','today');

INSERT INTO public.flash_private_locations (
  flash_id, author_id, latitude, longitude, accuracy_meters
)
SELECT
  v.id,
  'f7400000-0000-4000-8000-000000000001'::uuid,
  0.0,
  degrees(v.distance_m / 6371000.0),
  8
FROM (VALUES
  ('f7500000-0000-4000-8000-000000000001'::uuid, 400.0),
  ('f7500000-0000-4000-8000-000000000002'::uuid, 1500.0),
  ('f7500000-0000-4000-8000-000000000003'::uuid, 501.0),
  ('f7500000-0000-4000-8000-000000000004'::uuid, 3000.0)
) AS v(id, distance_m);


INSERT INTO public.flashes (
  id, author_id, title, body, status, expires_at,
  kind, category, time_slot, area_label, scope, urgency
) VALUES (
  'f7500000-0000-4000-8000-000000000005',
  'f7400000-0000-4000-8000-000000000001',
  'B4 unlabeled nearby', 'Optional area label test', 'live',
  (extract(epoch FROM now()) * 1000)::bigint + 3600000,
  'need', 'personal', 'today', NULL, 'current_area', 'today'
);

INSERT INTO public.flash_private_locations (
  flash_id, author_id, latitude, longitude, accuracy_meters
) VALUES (
  'f7500000-0000-4000-8000-000000000005',
  'f7400000-0000-4000-8000-000000000001',
  0.0, degrees(400.0 / 6371000.0), 8
);

SELECT is(
  (SELECT s.area_label
   FROM public.scan_public_flashes('B4 unlabeled',NULL,0,0,2,50) AS s
   WHERE s.id = 'f7500000-0000-4000-8000-000000000005'),
  'Zone non précisée',
  'a Flash with private coordinates but no optional area label remains discoverable'
);

SELECT is(
  (SELECT count(*)::integer
   FROM public.scan_public_flashes('B4 geospatial',NULL,0,0,2,50)),
  2,
  'visitor radius of 2 km and author scopes admit only 400 m and 1.5 km test rows'
);
SELECT is(
  (SELECT count(*)::integer
   FROM public.scan_public_flashes('B4 geospatial',NULL,0,0,1,50)),
  1,
  'reducing visitor radius to 1 km further filters candidates'
);
SELECT is(
  (SELECT array_agg(s.id ORDER BY s.distance_km, s.created_at DESC, s.id)
   FROM public.scan_public_flashes('B4 geospatial',NULL,0,0,2,50) AS s),
  ARRAY[
    'f7500000-0000-4000-8000-000000000001'::uuid,
    'f7500000-0000-4000-8000-000000000002'::uuid
  ],
  'accepted results are returned in increasing distance order'
);

SELECT is(
  (SELECT count(*)::integer
   FROM public.scan_public_flashes(
     'B4 geospatial', NULL, 0, 0, 2, 50,
     ARRAY[]::text[], ARRAY[]::text[], 1
   )),
  1,
  'the confirmed maximum distance further caps the visitor radius'
);

SELECT * FROM finish();
ROLLBACK;
