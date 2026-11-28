import { supabase } from "@/integrations/supabase/client";

export type ProfileRecord = {
  display_name: string;
  handle: string | null;
};

export type EditableProfileField = "display_name" | "handle";

/** Loads the authenticated user's editable profile fields. */
export async function loadCurrentProfile() {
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
    profile: data as ProfileRecord | null,
    error,
  };
}

/** Persists a single editable profile field for the authenticated user. */
export async function updateProfileField(
  userId: string,
  field: EditableProfileField,
  value: string | null,
) {
  if (field === "handle") {
    return supabase.from("profiles").update({ handle: value }).eq("id", userId);
  }

  return supabase
    .from("profiles")
    .update({ display_name: value ?? "" })
    .eq("id", userId);
}
