BEGIN;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SELECT plan(6);

SELECT has_column(
  'public', 'flashes', 'capabilities',
  'Flash stores the optional declared capability payload'
);
SELECT ok(
  (SELECT is_nullable = 'YES'
   FROM information_schema.columns
   WHERE table_schema = 'public'
     AND table_name = 'flashes'
     AND column_name = 'capabilities'),
  'historical Flash rows can keep an unknown capability value'
);

INSERT INTO auth.users (
  id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data
) VALUES (
  'f8400000-0000-4000-8000-000000000001',
  'authenticated', 'authenticated', 'flash-capabilities-contract@example.invalid', '', now(), '{}', '{}'
);

INSERT INTO public.flashes (
  id, author_id, title, body, status, expires_at,
  kind, category, time_slot, area_label, scope, urgency, capabilities
) VALUES (
  'f8500000-0000-4000-8000-000000000001',
  'f8400000-0000-4000-8000-000000000001',
  'Offer with explicit empty capabilities',
  'No structured capability declared',
  'draft',
  (extract(epoch FROM now()) * 1000)::bigint + 3600000,
  'offer', 'other', 'today', 'Akwa', 'current_area', 'today', '[]'::jsonb
);

SELECT is(
  (SELECT jsonb_array_length(capabilities)
   FROM public.flashes
   WHERE id = 'f8500000-0000-4000-8000-000000000001'),
  0,
  'an explicit empty capability declaration is distinct from NULL'
);

SELECT throws_ok(
  $$
    INSERT INTO public.flashes (
      id, author_id, title, body, status, expires_at,
      kind, category, time_slot, area_label, scope, urgency, capabilities
    ) VALUES (
      'f8500000-0000-4000-8000-000000000002',
      'f8400000-0000-4000-8000-000000000001',
      'Need with forbidden capabilities',
      'A need cannot declare an offer capability',
      'draft',
      (extract(epoch FROM now()) * 1000)::bigint + 3600000,
      'need', 'other', 'today', 'Akwa', 'current_area', 'today',
      '[{"kind":"quantity"}]'::jsonb
    )
  $$,
  '23514',
  NULL,
  'the database rejects capabilities attached to a need Flash'
);

SELECT throws_ok(
  $$
    INSERT INTO public.flashes (
      id, author_id, title, body, status, expires_at,
      kind, category, time_slot, area_label, scope, urgency, capabilities
    ) VALUES (
      'f8500000-0000-4000-8000-000000000003',
      'f8400000-0000-4000-8000-000000000001',
      'Oversized capabilities',
      'The SQL boundary limits collection size',
      'draft',
      (extract(epoch FROM now()) * 1000)::bigint + 3600000,
      'offer', 'other', 'today', 'Akwa', 'current_area', 'today',
      '[1,2,3,4,5,6,7,8,9,10,11,12,13]'::jsonb
    )
  $$,
  '23514',
  NULL,
  'the database rejects more than twelve capability attributes'
);

SELECT ok(
  position('coalesce(p_max_distance_km * 1000.0' IN pg_get_functiondef(
    'public.scan_public_flashes(text,text,double precision,double precision,double precision,integer,text[],text[],double precision)'::regprocedure
  )) > 0
  AND position('LEAST(' IN pg_get_functiondef(
    'public.scan_public_flashes(text,text,double precision,double precision,double precision,integer,text[],text[],double precision)'::regprocedure
  )) > 0,
  'the current Scan RPC signature exposes the confirmed maximum-distance bound'
);

SELECT * FROM finish();
ROLLBACK;
