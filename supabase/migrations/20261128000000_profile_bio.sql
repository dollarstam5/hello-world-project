-- Optional user-authored biography only.
-- Presence discovery and full-profile access are engine-scoped capabilities,
-- never a global public-profile switch.
ALTER TABLE public.profiles
  ADD COLUMN bio TEXT NOT NULL DEFAULT '',
  ADD CONSTRAINT profiles_bio_length_check CHECK (char_length(bio) <= 500);

GRANT UPDATE (bio) ON public.profiles TO authenticated;

COMMENT ON COLUMN public.profiles.bio IS
  'Optional user-authored biography; maximum 500 characters. It is not a public visibility flag.';
