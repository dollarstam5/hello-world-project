BEGIN;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SELECT plan(19);

SELECT has_column('public', 'profiles', 'profile_ref', 'profiles expose an opaque public reference, not the auth user ID');

SELECT ok(
  position('bio' IN pg_get_functiondef('public.scan_public_flashes_with_author_preview(text,text,double precision,double precision,double precision,integer)'::regprocedure)) = 0
  AND position('summary' IN pg_get_functiondef('public.scan_public_flashes_with_author_preview(text,text,double precision,double precision,double precision,integer)'::regprocedure)) > 0,
  'limited author preview never exposes biography'
);

SELECT ok(
  has_table_privilege('authenticated', 'public.profiles', 'SELECT')
  AND EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'profiles'
      AND policyname = 'own profile readable' AND cmd = 'SELECT'
      AND qual LIKE '%auth.uid()%'
  )
  AND NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'profiles'
      AND policyname = 'profiles readable by members'
  ),
  'sync retains SELECT access but RLS restricts profile rows to their owner'
);

SELECT ok(
  has_function_privilege('authenticated', 'public.get_own_profile()', 'EXECUTE')
  AND NOT has_function_privilege('anon', 'public.get_own_profile()', 'EXECUTE'),
  'only authenticated owners can load their private profile fields'
);

SELECT ok(
  position('profile.id = auth.uid()' IN pg_get_functiondef('public.get_own_profile()'::regprocedure)) > 0,
  'owner profile RPC can return only the caller profile row'
);

SELECT ok(EXISTS (
  SELECT 1 FROM pg_constraint
  WHERE conrelid = 'public.profiles'::regclass
    AND conname = 'profiles_profile_ref_unique'
), 'opaque profile references are unique');
SELECT ok(
  position('access_request.engine = p_engine' IN pg_get_functiondef('public.get_engine_profile_full(uuid,text)'::regprocedure)) > 0
  AND position('access_request.status = ''approved''' IN pg_get_functiondef('public.get_engine_profile_full(uuid,text)'::regprocedure)) > 0,
  'full profile reads require approval for the exact requested engine'
);

SELECT has_table(
  'public', 'profile_access_requests',
  'engine-scoped profile access requests table exists'
);

SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.profile_access_requests'::regclass),
  'row-level security is enabled'
);

SELECT ok(EXISTS (
  SELECT 1 FROM pg_policies
  WHERE schemaname = 'public' AND tablename = 'profile_access_requests'
    AND policyname = 'members read their own profile access requests'
    AND cmd = 'SELECT'
), 'only request participants can read request rows');

SELECT ok(
  has_function_privilege('authenticated', 'public.request_engine_profile_access(uuid,text)', 'EXECUTE')
  AND has_function_privilege('authenticated', 'public.respond_engine_profile_access(uuid,text)', 'EXECUTE')
  AND has_function_privilege('authenticated', 'public.revoke_engine_profile_access(uuid)', 'EXECUTE')
  AND NOT has_function_privilege('anon', 'public.request_engine_profile_access(uuid,text)', 'EXECUTE')
  AND NOT has_function_privilege('anon', 'public.respond_engine_profile_access(uuid,text)', 'EXECUTE')
  AND NOT has_function_privilege('anon', 'public.revoke_engine_profile_access(uuid)', 'EXECUTE'),
  'only authenticated members can use the request, response and revocation RPCs'
);

SELECT ok(
  NOT has_table_privilege('authenticated', 'public.profile_access_requests', 'SELECT')
  AND NOT has_table_privilege('authenticated', 'public.profile_access_requests', 'INSERT')
  AND NOT has_table_privilege('authenticated', 'public.profile_access_requests', 'UPDATE'),
  'requests cannot expose internal participant IDs or bypass consent RPCs through direct table access'
);

SELECT ok(EXISTS (
  SELECT 1 FROM pg_policies
  WHERE schemaname = 'public' AND tablename = 'profile_access_requests'
    AND policyname = 'profile owners respond to access requests'
    AND cmd = 'UPDATE'
), 'only profile owners can respond');

SELECT ok(EXISTS (
  SELECT 1 FROM pg_indexes
  WHERE schemaname = 'public'
    AND indexname = 'profile_access_one_active_request_per_engine'
), 'duplicate pending or approved requests are prevented per engine');

SELECT ok(EXISTS (
  SELECT 1 FROM pg_trigger
  WHERE tgrelid = 'public.profile_access_requests'::regclass
    AND tgname = 'enforce_profile_access_request_transition'
    AND NOT tgisinternal
), 'request status transitions are enforced by a database trigger');

SELECT ok(
  has_function_privilege(
    'authenticated',
    'public.get_engine_profile_full(uuid,text)',
    'EXECUTE'
  )
  AND NOT has_function_privilege(
    'anon',
    'public.get_engine_profile_full(uuid,text)',
    'EXECUTE'
  ),
  'only authenticated members can call the full-profile consent gate'
);

SELECT ok(EXISTS (
  SELECT 1 FROM pg_constraint
  WHERE conrelid = 'public.profile_access_requests'::regclass
    AND conname = 'profile_access_requests_engine_check'
), 'only supported engines can request access');

SELECT ok(
  has_function_privilege(
    'authenticated',
    'public.list_incoming_profile_access_requests()',
    'EXECUTE'
  )
  AND NOT has_function_privilege(
    'anon',
    'public.list_incoming_profile_access_requests()',
    'EXECUTE'
  ),
  'only authenticated owners can list requests with limited requester identity'
);

SELECT ok(
  has_function_privilege(
    'anon',
    'public.scan_public_flashes_with_author_preview(text,text,double precision,double precision,double precision,integer)',
    'EXECUTE'
  )
  AND has_function_privilege(
    'authenticated',
    'public.scan_public_flashes_with_author_preview(text,text,double precision,double precision,double precision,integer)',
    'EXECUTE'
  ),
  'visible content may expose only the limited author preview to feed readers'
);

SELECT * FROM finish();
ROLLBACK;
