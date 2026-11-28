import { supabase } from "@/integrations/supabase/client";

/** Supabase-specific implementation of the profile persistence port. */
export const supabaseProfileRepository = {
  async loadCurrentProfile() {
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user) {
      return { userId: null, profile: null, error: authError };
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("display_name,handle")
      .eq("id", authData.user.id)
      .maybeSingle();

    return {
      userId: authData.user.id,
      profile: data as { display_name: string; handle: string | null } | null,
      error,
    };
  },

  async updateProfileField(
    userId: string,
    field: "display_name" | "handle",
    value: string | null,
  ) {
    const result =
      field === "handle"
        ? await supabase.from("profiles").update({ handle: value }).eq("id", userId)
        : await supabase
            .from("profiles")
            .update({ display_name: value ?? "" })
            .eq("id", userId);

    return { error: result.error };
  },
};
