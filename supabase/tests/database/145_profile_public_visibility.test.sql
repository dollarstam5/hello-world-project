BEGIN;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SELECT plan(16);

SELECT ok(
  has_column_privilege('anon', 'public.profiles', 'public_profile_id', 'SELECT')
  AND has_column_privilege('anon', 'public.profiles', 'display_name', 'SELECT')
  AND has_column_privilege('anon', 'public.profiles', 'bio', 'SELECT')
  AND has_column_privilege('anon', 'public.profiles', 'public_profile_enabled', 'SELECT'),
  'anonymous readers receive only the public preview allowlist'
);
SELECT ok(
  NOT has_column_privilege('anon', 'public.profiles', 'id', 'SELECT')
  AND NOT has_column_privilege('anon', 'public.profiles', 'handle', 'SELECT')
  AND NOT has_column_privilege('anon', 'public.profiles', 'locale', 'SELECT')
  AND NOT has_column_privilege('anon', 'public.profiles', 'trust_score', 'SELECT')
  AND NOT has_column_privilege('anon', 'public.profiles', 'status', 'SELECT'),
  'anonymous readers cannot select internal or private profile columns'
);
SELECT ok(EXISTS (
  SELECT 1 FROM pg_policies
  WHERE schemaname = 'public'
    AND tablename = 'profiles'
    AND policyname = 'public profile preview readable'
    AND roles @> ARRAY['anon']::name[]
    AND cmd = 'SELECT'
), 'public profile reads are guarded by a dedicated anon RLS policy');
SELECT has_trigger('public', 'profiles', 'z_enforce_public_profile_visibility',
  'database trigger revokes public visibility for invalid profile states');
SELECT ok(
  NOT has_table_privilege('anon', 'public.profiles', 'SELECT'),
  'anonymous role has no unrestricted table-level SELECT grant'
);
SELECT ok(
  has_column_privilege('authenticated', 'public.profiles', 'bio', 'UPDATE')
  AND has_column_privilege('authenticated', 'public.profiles', 'public_profile_enabled', 'UPDATE'),
  'authenticated members may update only the new approved profile fields'
);

INSERT INTO auth.users (
  id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at
) VALUES
  ('d9000000-0000-4000-8000-000000000145',
   'authenticated', 'authenticated', 'profile-public@example.invalid',
   '', now(), '{}', '{}', now(), now()),
  ('d9000000-0000-4000-8000-000000000146',
   'authenticated', 'authenticated', 'profile-private@example.invalid',
   '', now(), '{}', '{}', now(), now());

UPDATE public.profiles
SET display_name = 'Public member',
    bio = 'A short public introduction.',
    public_profile_enabled = true
WHERE id = 'd9000000-0000-4000-8000-000000000145';

UPDATE public.profiles
SET display_name = 'Private member',
    bio = 'This biography must remain private.'
WHERE id = 'd9000000-0000-4000-8000-000000000146';

SELECT is((SELECT public_profile_enabled FROM public.profiles
  WHERE id = 'd9000000-0000-4000-8000-000000000146'),
  false, 'new profiles remain private by default');

SET LOCAL ROLE anon;
SELECT set_config('request.jwt.claims', '{"role":"anon"}', true);

SELECT is((SELECT count(public_profile_id)::integer FROM public.profiles), 1,
  'anonymous readers see only profiles that opted into public visibility');
SELECT is((SELECT display_name FROM public.profiles
  WHERE public_profile_id = (
    SELECT public_profile_id FROM public.profiles
    WHERE display_name = 'Public member'
  )), 'Public member', 'public preview exposes the approved display name');
SELECT is((SELECT bio FROM public.profiles
  WHERE public_profile_id = (
    SELECT public_profile_id FROM public.profiles
    WHERE display_name = 'Public member'
  )), 'A short public introduction.', 'public preview exposes the approved biography');
SELECT throws_ok(
  $$ SELECT handle FROM public.profiles LIMIT 1 $$,
  '42501', 'permission denied for table profiles',
  'anonymous readers cannot select a private profile field'
);

RESET ROLE;
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims',
  '{"sub":"d9000000-0000-4000-8000-000000000145","role":"authenticated"}', true);

SELECT lives_ok($$
  UPDATE public.profiles
  SET bio = 'Updated biography', public_profile_enabled = false
  WHERE id = auth.uid()
$$, 'the profile owner can edit biography and revoke public visibility');

RESET ROLE;
SET LOCAL ROLE anon;
SELECT set_config('request.jwt.claims', '{"role":"anon"}', true);
SELECT is((SELECT count(public_profile_id)::integer FROM public.profiles), 0,
  'revoked public profiles disappear from subsequent anonymous reads');

RESET ROLE;
UPDATE public.profiles
SET public_profile_enabled = true, status = 'suspended'
WHERE id = 'd9000000-0000-4000-8000-000000000145';
SELECT is((SELECT public_profile_enabled FROM public.profiles
  WHERE id = 'd9000000-0000-4000-8000-000000000145'),
  false, 'suspending an account automatically disables public visibility');

UPDATE public.profiles
SET public_profile_enabled = true, status = 'active', deleted_at = extract(epoch from now())::bigint
WHERE id = 'd9000000-0000-4000-8000-000000000145';
SELECT is((SELECT public_profile_enabled FROM public.profiles
  WHERE id = 'd9000000-0000-4000-8000-000000000145'),
  false, 'soft deletion automatically disables public visibility');

UPDATE public.profiles
SET public_profile_enabled = true, deleted_at = NULL, display_name = ''
WHERE id = 'd9000000-0000-4000-8000-000000000145';
SELECT is((SELECT public_profile_enabled FROM public.profiles
  WHERE id = 'd9000000-0000-4000-8000-000000000145'),
  false, 'removing the display name automatically disables public visibility');

SELECT * FROM finish();
ROLLBACK;
