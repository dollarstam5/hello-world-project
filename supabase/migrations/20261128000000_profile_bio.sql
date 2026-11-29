-- Optional user-authored biography only.
-- Presence discovery and full-profile access are engine-scoped capabilities,
-- never a global public-profile switch.
ALTER TABLE public.profiles
  ADD COLUMN bio TEXT NOT NULL DEFAULT '',
  ADD COLUMN profile_ref UUID NOT NULL DEFAULT gen_random_uuid(),
  ADD CONSTRAINT profiles_bio_length_check CHECK (char_length(bio) <= 500),
  ADD CONSTRAINT profiles_profile_ref_unique UNIQUE (profile_ref);

GRANT UPDATE (bio) ON public.profiles TO authenticated;

COMMENT ON COLUMN public.profiles.profile_ref IS
  'Opaque stable profile reference used in engine-specific author previews and access requests; it does not enable public profile visibility.';

COMMENT ON COLUMN public.profiles.bio IS
  'Optional user-authored biography; maximum 500 characters. It is not a public visibility flag.';
