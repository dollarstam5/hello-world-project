BEGIN;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SELECT plan(8);

SELECT ok(
  has_function('public', 'publish_flash', ARRAY['uuid', 'double precision', 'double precision', 'double precision']),
  'atomic Flash publication RPC exists'
);
SELECT ok(
  has_function_privilege(
    'authenticated',
    'public.publish_flash(uuid,double precision,double precision,double precision)',
    'EXECUTE'
  ),
  'authenticated users can invoke the publication command'
);
SELECT ok(
  NOT has_function_privilege(
    'anon',
    'public.publish_flash(uuid,double precision,double precision,double precision)',
    'EXECUTE'
  ),
  'anonymous users cannot publish Flash records'
);
SELECT ok(
  position('flash_private_locations' IN pg_get_functiondef(
    'public.publish_flash(uuid,double precision,double precision,double precision)'::regprocedure
  )) > 0
  AND position('flash_lifecycle_authorizations' IN pg_get_functiondef(
    'public.publish_flash(uuid,double precision,double precision,double precision)'::regprocedure
  )) > 0,
  'publication writes private location and lifecycle authorization in the same RPC'
);


SELECT ok(
  position('flash_row.scope IS NULL' IN pg_get_functiondef(
    'public.publish_flash(uuid,double precision,double precision,double precision)'::regprocedure
  )) > 0
  AND position('flash_row.urgency IS NULL' IN pg_get_functiondef(
    'public.publish_flash(uuid,double precision,double precision,double precision)'::regprocedure
  )) > 0,
  'publication rejects a missing author scope or urgency'
);


INSERT INTO auth.users (
  id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data
) VALUES (
  'f5600000-0000-4000-8000-000000000001',
  'authenticated', 'authenticated', 'flash-publish-test@example.invalid', '', now(), '{}', '{}'
);

INSERT INTO public.flashes (
  id, author_id, title, body, status, expires_at,
  kind, category, time_slot, area_label, scope, urgency
) VALUES (
  'f5700000-0000-4000-8000-000000000001',
  'f5600000-0000-4000-8000-000000000001',
  'Publication transaction', 'Test publication payload', 'draft',
  (extract(epoch FROM now()) * 1000)::bigint + 3600000,
  'need', 'personal', 'today', 'Akwa', 'current_area', 'today'
);

SELECT set_config(
  'request.jwt.claims',
  '{"sub":"f5600000-0000-4000-8000-000000000001","role":"authenticated"}',
  true
);
SET LOCAL ROLE authenticated;

SELECT lives_ok(
  $SELECT public.publish_flash(
    'f5700000-0000-4000-8000-000000000001', 4.05, 9.7, 12
  )$,
  'the authenticated owner can publish a valid server-accepted draft'
);
SELECT is(
  (SELECT status FROM public.flashes WHERE id = 'f5700000-0000-4000-8000-000000000001'),
  'live'::text,
  'the publication transaction changes the draft to live'
);
SELECT is(
  (SELECT count(*)::integer FROM public.flash_private_locations
   WHERE flash_id = 'f5700000-0000-4000-8000-000000000001'),
  1,
  'the publication transaction stores one private location row'
);

RESET ROLE;

SELECT * FROM finish();
ROLLBACK;
