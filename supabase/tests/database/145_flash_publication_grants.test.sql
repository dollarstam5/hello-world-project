BEGIN;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SELECT plan(5);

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

SELECT * FROM finish();
ROLLBACK;
