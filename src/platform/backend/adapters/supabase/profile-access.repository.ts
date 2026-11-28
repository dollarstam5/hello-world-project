import { supabase } from "@/integrations/supabase/client";
import type {
  ProfileAccessEngine,
  ProfileAccessRepository,
  ProfileAccessRequest,
  EngineFullProfile,
} from "@/shared/types/profile-access";

async function currentUserId() {
  const { data, error } = await supabase.auth.getUser();
  return { userId: data.user?.id ?? null, error };
}

export const supabaseProfileAccessRepository: ProfileAccessRepository = {
  async requestAccess(profileOwnerId, engine) {
    const auth = await currentUserId();
    if (auth.error || !auth.userId) {
      return { request: null, error: auth.error ?? new Error("An authenticated session is required.") };
    }
    if (auth.userId === profileOwnerId) {
      return { request: null, error: new Error("profile.access.cannotRequestOwnProfile") };
    }

    const { data, error } = await supabase
      .from("profile_access_requests")
      .insert({ requester_id: auth.userId, profile_owner_id: profileOwnerId, engine })
      .select("*")
      .single();

    return { request: data as ProfileAccessRequest | null, error };
  },

  async listIncoming() {
    const auth = await currentUserId();
    if (auth.error || !auth.userId) {
      return { requests: [], error: auth.error ?? new Error("An authenticated session is required.") };
    }
    const { data, error } = await supabase
      .from("profile_access_requests")
      .select("*")
      .eq("profile_owner_id", auth.userId)
      .order("created_at", { ascending: false });
    return { requests: (data ?? []) as ProfileAccessRequest[], error };
  },

  async listOutgoing() {
    const auth = await currentUserId();
    if (auth.error || !auth.userId) {
      return { requests: [], error: auth.error ?? new Error("An authenticated session is required.") };
    }
    const { data, error } = await supabase
      .from("profile_access_requests")
      .select("*")
      .eq("requester_id", auth.userId)
      .order("created_at", { ascending: false });
    return { requests: (data ?? []) as ProfileAccessRequest[], error };
  },

  async respond(requestId, decision) {
    const auth = await currentUserId();
    if (auth.error || !auth.userId) {
      return { error: auth.error ?? new Error("An authenticated session is required.") };
    }
    const { data, error } = await supabase
      .from("profile_access_requests")
      .update({ status: decision })
      .eq("id", requestId)
      .eq("profile_owner_id", auth.userId)
      .eq("status", "pending")
      .select("id")
      .maybeSingle();
    return { error: error ?? (data ? null : new Error("profile.access.requestNotPending")) };
  },

  async revoke(requestId) {
    const auth = await currentUserId();
    if (auth.error || !auth.userId) {
      return { error: auth.error ?? new Error("An authenticated session is required.") };
    }
    const { data, error } = await supabase
      .from("profile_access_requests")
      .update({ status: "revoked" })
      .eq("id", requestId)
      .eq("profile_owner_id", auth.userId)
      .eq("status", "approved")
      .select("id")
      .maybeSingle();
    return { error: error ?? (data ? null : new Error("profile.access.notApproved")) };
  },

  async loadFullProfile(profileOwnerId, engine) {
    const auth = await currentUserId();
    if (auth.error || !auth.userId) {
      return { profile: null, error: auth.error ?? new Error("An authenticated session is required.") };
    }
    const { data, error } = await supabase.rpc("get_engine_profile_full", {
      p_profile_owner_id: profileOwnerId,
      p_engine: engine,
    });
    const row = Array.isArray(data) ? data[0] : null;
    return { profile: (row ?? null) as EngineFullProfile | null, error };
  },

  async hasApprovedAccess(profileOwnerId, engine) {
    const auth = await currentUserId();
    if (auth.error || !auth.userId) {
      return { allowed: false, error: auth.error ?? new Error("An authenticated session is required.") };
    }
    const { data, error } = await supabase
      .from("profile_access_requests")
      .select("id")
      .eq("requester_id", auth.userId)
      .eq("profile_owner_id", profileOwnerId)
      .eq("engine", engine)
      .eq("status", "approved")
      .maybeSingle();
    return { allowed: Boolean(data) && !error, error };
  },
};
