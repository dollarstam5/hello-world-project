BEGIN;
CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;
SELECT plan(2);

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

SELECT * FROM finish();
ROLLBACK;
