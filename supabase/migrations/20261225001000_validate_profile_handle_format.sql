BEGIN;

-- A public handle is lower case, 3 to 30 letters, digits or underscores.
-- NOT VALID: existing rows are not checked now, but ANY later update of a row
-- with a non-compliant handle will fail until that handle is corrected.
-- Safe to run again if the constraint was already added by hand.
ALTER TABLE public.profiles
  DROP CONSTRAINT IF EXISTS profiles_handle_format;

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_handle_format
  CHECK (handle IS NULL OR handle ~ '^[a-z0-9_]{3,30}$') NOT VALID;

COMMIT;
