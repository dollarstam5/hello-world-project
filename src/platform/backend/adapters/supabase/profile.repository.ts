import { supabase } from "@/integrations/supabase/client";
import type {
  EditableProfileField,
  ProfileRecord,
  ProfileRepository,
} from "@/shared/types/profile";

/** Supabase-specific implementation of the shared profile persistence contract. */
export const supabaseProfileRepository = {
  async loadCurrentProfile() {
    const { data: authData, error: authError } = await supabase.auth.getUser();

    // Supabase reports a missing session as an AuthSessionMissingError. That is
    // a normal signed-out state, not a profile-loading failure.
    if (!authData.user) {
      const isSignedOut = !authError || authError.name === "AuthSessionMissingError";
      return {
        userId: null,
        profile: null,
        error: isSignedOut ? null : authError,
      };
    }

    if (authError) {
      return { userId: authData.user.id, profile: null, error: authError };
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("display_name,handle")
      .eq("id", authData.user.id)
      .maybeSingle();

    return {
      userId: authData.user.id,
      profile: data as ProfileRecord | null,
      error,
    };
  },

  async updateProfileField(field: EditableProfileField, value: string | null) {
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user) {
      return { error: authError ?? new Error("An authenticated session is required.") };
    }

    const result =
      field === "handle"
        ? await supabase
            .from("profiles")
            .update({ handle: value })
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
