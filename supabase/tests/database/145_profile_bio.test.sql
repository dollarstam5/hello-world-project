BEGIN;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SELECT plan(4);

SELECT has_column(
  'public', 'profiles', 'bio',
  'profiles has an optional biography field'
);

SELECT ok(
  EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conrelid = 'public.profiles'::regclass
      AND conname = 'profiles_bio_length_check'
  ),
  'biography length is constrained in the database'
);

SELECT has_column(
  'public', 'profiles', 'profile_ref',
  'profiles has a stable opaque reference for engine-scoped author previews'
);

SELECT ok(
  EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conrelid = 'public.profiles'::regclass
      AND conname = 'profiles_profile_ref_unique'
  ),
  'opaque profile references are unique'
);

SELECT * FROM finish();
ROLLBACK;
