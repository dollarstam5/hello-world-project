-- Optional public profile preview.
-- Public access is disabled by default and limited to an explicit column allowlist.
-- No engine-specific visibility is implied by this global profile setting.

ALTER TABLE public.profiles
  ADD COLUMN bio TEXT NOT NULL DEFAULT '',
  ADD COLUMN public_profile_id UUID NOT NULL DEFAULT gen_random_uuid(),
  ADD COLUMN public_profile_enabled BOOLEAN NOT NULL DEFAULT false,
  ADD CONSTRAINT profiles_bio_length_check CHECK (char_length(bio) <= 500),
  ADD CONSTRAINT profiles_public_profile_id_unique UNIQUE (public_profile_id);

CREATE INDEX profiles_public_preview_lookup_idx
  ON public.profiles (public_profile_id)
  WHERE public_profile_enabled = true
    AND status = 'active'
    AND deleted_at IS NULL;

-- The existing authenticated column grants remain restricted to the approved
-- profile fields. Add only biography and the explicit public-visibility switch.
GRANT UPDATE (bio, public_profile_enabled)
  ON public.profiles TO authenticated;

-- Anonymous callers may read only the public preview allowlist. They cannot
-- select internal account IDs, handles, locale, trust, status or sync metadata.
REVOKE ALL ON TABLE public.profiles FROM PUBLIC, anon;
GRANT SELECT (public_profile_id, display_name, bio)
  ON public.profiles TO anon;

DROP POLICY IF EXISTS "public profile preview readable" ON public.profiles;
CREATE POLICY "public profile preview readable"
  ON public.profiles
  FOR SELECT
  TO anon
  USING (
    public_profile_enabled = true
    AND status = 'active'
    AND deleted_at IS NULL
    AND char_length(btrim(display_name)) > 0
  );

COMMENT ON COLUMN public.profiles.bio IS
  'Optional user-authored biography; maximum 500 characters.';
COMMENT ON COLUMN public.profiles.public_profile_enabled IS
  'Explicit opt-in to the minimal public profile preview. Does not grant engine-specific access.';
COMMENT ON COLUMN public.profiles.public_profile_id IS
  'Opaque public identifier; never use the internal auth user UUID in public profile links.';
