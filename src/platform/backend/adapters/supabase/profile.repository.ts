import { supabase } from "@/integrations/supabase/client";
import { publicProfileSupabase } from "./public-profile.client";
import type {
  EditableProfileField,
  IdentityProgressRecord,
  ProfileRecord,
  ProfileRepository,
  PublicProfilePreviewRecord,
} from "@/shared/types/profile";

/** Supabase-specific implementation of the shared profile persistence contract. */
export const supabaseProfileRepository = {
  async loadCurrentProfile() {
    const { data: authData, error: authError } = await supabase.auth.getUser();

    // A missing session is a normal signed-out state, not a profile-loading failure.
    if (!authData.user) {
      const isSignedOut = !authError || authError.name === "AuthSessionMissingError";
      return {
        userId: null,
        profile: null,
        identity: null,
        identityError: null,
        error: isSignedOut ? null : authError,
      };
    }

    if (authError) {
      return {
        userId: authData.user.id,
        profile: null,
        identity: null,
        identityError: null,
        error: authError,
      };
    }

    const [profileResult, identityResult] = await Promise.all([
      supabase
        .from("profiles")
        .select("display_name,handle,locale,bio,public_profile_id,public_profile_enabled")
        .eq("id", authData.user.id)
        .maybeSingle(),
      // UDI is server-managed. The authenticated member has read-only access
      // to their own row under the existing RLS policy.
      supabase
        .from("udi")
        .select("level,verified_at")
        .eq("user_id", authData.user.id)
        .maybeSingle(),
    ]);

    return {
      userId: authData.user.id,
      profile: profileResult.data as ProfileRecord | null,
      identity: identityResult.data as IdentityProgressRecord | null,
      identityError: identityResult.error,
      error: profileResult.error,
    };
  },

  async loadPublicProfilePreview(publicProfileId: string) {
    const result = await publicProfileSupabase
      .from("profiles")
      .select("public_profile_id,display_name,bio")
      .eq("public_profile_id", publicProfileId)
      .maybeSingle();

    return {
      profile: result.data as PublicProfilePreviewRecord | null,
      error: result.error,
    };
  },

  async updateProfileField(
    field: EditableProfileField,
    value: string | null,
    expectedUserId?: string,
  ) {
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user) {
      return { error: authError ?? new Error("An authenticated session is required.") };
    }
    if (expectedUserId && authData.user.id !== expectedUserId) {
      return { error: new Error("profile.sessionChanged") };
    }

    const result =
      field === "handle"
        ? await supabase
            .from("profiles")
            .update({ handle: value })
            .eq("id", authData.user.id)
            .select("id")
            .maybeSingle()
        : field === "locale"
          ? await supabase
              .from("profiles")
              .update({ locale: value ?? "fr" })
              .eq("id", authData.user.id)
              .select("id")
              .maybeSingle()
          : field === "bio"
            ? await supabase
                .from("profiles")
                .update({ bio: value ?? "" })
                .eq("id", authData.user.id)
                .select("id")
                .maybeSingle()
            : await supabase
                .from("profiles")
                .update({ display_name: value ?? "" })
                .eq("id", authData.user.id)
                .select("id")
                .maybeSingle();

    return {
      error: result.error ?? (result.data ? null : new Error("Profile update was not applied.")),
    };
  },

  async updateProfileVisibility(enabled: boolean, expectedUserId?: string) {
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user) {
      return { error: authError ?? new Error("An authenticated session is required.") };
    }
    if (expectedUserId && authData.user.id !== expectedUserId) {
      return { error: new Error("profile.sessionChanged") };
    }

    const result = await supabase
      .from("profiles")
      .update({ public_profile_enabled: enabled })
      .eq("id", authData.user.id)
      .select("id")
      .maybeSingle();

    return {
      error:
        result.error ??
        (result.data ? null : new Error("Profile visibility update was not applied.")),
    };
  },
} satisfies ProfileRepository;
