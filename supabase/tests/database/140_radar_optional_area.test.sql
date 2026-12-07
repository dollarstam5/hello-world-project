BEGIN;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SELECT plan(3);

INSERT INTO auth.users (
  id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data
) VALUES (
  'c1000000-0000-4000-8000-000000000001', 'authenticated', 'authenticated',
  'radar-optional-area@example.invalid', '', now(), '{}', '{}'
);

SET LOCAL ROLE authenticated;
SELECT set_config(
  'request.jwt.claims',
  '{"sub":"c1000000-0000-4000-8000-000000000001","role":"authenticated"}',
  true
);

SELECT lives_ok($$
  INSERT INTO public.radars (
    id, owner_id, title, query, area_label, radius_km, starts_at, expires_at
  ) VALUES (
    'c1000000-0000-4000-8000-000000000010',
    auth.uid(), 'Recherche sans zone', 'Je cherche une opportunité sans zone précisée',
    NULL, 5,
    (extract(epoch FROM now()) * 1000)::bigint,
    (extract(epoch FROM now() + interval '7 days') * 1000)::bigint
  )
$$, 'owner can persist a private intent with no area');

SELECT is(
  (SELECT area_label FROM public.radars WHERE id = 'c1000000-0000-4000-8000-000000000010'),
  NULL,
  'unspecified area remains SQL NULL'
);

SELECT throws_ok($$
  INSERT INTO public.radars (
    owner_id, title, query, area_label, radius_km, starts_at, expires_at
  ) VALUES (
    auth.uid(), 'Zone trop courte', 'Recherche avec une zone trop courte',
    'x', 5,
    (extract(epoch FROM now()) * 1000)::bigint,
    (extract(epoch FROM now() + interval '7 days') * 1000)::bigint
  )
$$, '23514', 'new row for relation "radars" violates check constraint "radars_area_length"',
  'non-null area labels still require two to eighty characters');

SELECT * FROM finish();
ROLLBACK;
