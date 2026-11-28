import { supabase } from "@/integrations/supabase/client";
import type {
  EditableProfileField,
  IdentityProgressRecord,
  ProfileRecord,
  ProfileRepository,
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
        .select("display_name,handle,locale,bio")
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
} satisfies ProfileRepository;
