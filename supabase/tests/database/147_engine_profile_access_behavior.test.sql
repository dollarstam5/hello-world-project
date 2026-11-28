BEGIN;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SELECT plan(8);

INSERT INTO auth.users (
  id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at
) VALUES
  ('d9000000-0000-4000-8000-000000000147',
   'authenticated', 'authenticated', 'profile-requester@example.invalid',
   '', now(), '{}', '{}', now(), now()),
  ('d9000000-0000-4000-8000-000000000148',
   'authenticated', 'authenticated', 'profile-owner@example.invalid',
   '', now(), '{}', '{}', now(), now());

UPDATE public.profiles
SET display_name = 'Profile requester'
WHERE id = 'd9000000-0000-4000-8000-000000000147';

UPDATE public.profiles
SET display_name = 'Profile owner',
    bio = 'Owner biography',
    profile_ref = 'd9000000-0000-4000-8000-000000000149'
WHERE id = 'd9000000-0000-4000-8000-000000000148';

SET LOCAL ROLE authenticated;
SELECT set_config(
  'request.jwt.claims',
  '{"sub":"d9000000-0000-4000-8000-000000000147","role":"authenticated"}',
  true
);

SELECT lives_ok(
  $ SELECT * FROM public.request_engine_profile_access(
    'd9000000-0000-4000-8000-000000000149',
    'flash'
  ) $,
  'a member can request a profile using its opaque reference'
);

SELECT set_config(
  'test.profile_access_request_id',
  (
    SELECT id::text
    FROM public.request_engine_profile_access(
      'd9000000-0000-4000-8000-000000000149',
      'flash'
    )
  ),
  true
);

SELECT is(
  public.respond_engine_profile_access(
    current_setting('test.profile_access_request_id')::uuid,
    'approved'
  ),
  false,
  'the requester cannot approve their own access request'
);

RESET ROLE;
SET LOCAL ROLE authenticated;
SELECT set_config(
  'request.jwt.claims',
  '{"sub":"d9000000-0000-4000-8000-000000000148","role":"authenticated"}',
  true
);

SELECT is(
  (SELECT requester_display_name
   FROM public.list_incoming_profile_access_requests()
   LIMIT 1),
  'Profile requester',
  'the profile owner sees the requesters display name without internal account IDs'
);

SELECT lives_ok(
  $ UPDATE public.profile_access_requests
     SET status = 'approved'
     WHERE requester_id = 'd9000000-0000-4000-8000-000000000147'
       AND profile_owner_id = auth.uid()
       AND engine = 'flash'
       AND status = 'pending' $$,
  'only the profile owner approves the Flash request'
);

RESET ROLE;
SET LOCAL ROLE authenticated;
SELECT set_config(
  'request.jwt.claims',
  '{"sub":"d9000000-0000-4000-8000-000000000147","role":"authenticated"}',
  true
);

SELECT is(
  (SELECT count(*)::integer FROM public.get_engine_profile_full(
    'd9000000-0000-4000-8000-000000000149',
    'flash'
  )),
  1,
  'approved consent grants full profile access in Flash'
);

SELECT is(
  (SELECT count(*)::integer FROM public.get_engine_profile_full(
    'd9000000-0000-4000-8000-000000000149',
    'scan'
  )),
  0,
  'Flash consent does not grant full profile access in Scan'
);

RESET ROLE;
SET LOCAL ROLE authenticated;
SELECT set_config(
  'request.jwt.claims',
  '{"sub":"d9000000-0000-4000-8000-000000000148","role":"authenticated"}',
  true
);

SELECT is(
  public.revoke_engine_profile_access(
    current_setting('test.profile_access_request_id')::uuid
  ),
  true,
  'the profile owner can revoke previously approved consent through the RPC'
);

RESET ROLE;
SET LOCAL ROLE authenticated;
SELECT set_config(
  'request.jwt.claims',
  '{"sub":"d9000000-0000-4000-8000-000000000147","role":"authenticated"}',
  true
);

SELECT is(
  (SELECT count(*)::integer FROM public.get_engine_profile_full(
    'd9000000-0000-4000-8000-000000000149',
    'flash'
  )),
  0,
  'revoked consent blocks subsequent full profile reads'
);

SELECT * FROM finish();
ROLLBACK;
