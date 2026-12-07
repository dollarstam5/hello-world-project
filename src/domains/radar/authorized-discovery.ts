import { asId, type MissionRecord } from "@eco/core-contracts";
import { supabase } from "@/integrations/supabase/client";

const MAX_DISCOVERY_MISSIONS = 50;

/**
 * Fetches only currently discoverable open missions through the user's
 * authenticated Supabase session and existing member RLS. No service-role key,
 * local owner-sync cache, profile join, or broad table projection is used.
 *
 * Radar's current matcher consumes MissionRecord. This adapter intentionally
 * returns the narrow public-to-members projection required by that matcher.
 */
export async function discoverOpenMissions(now = Date.now()): Promise<MissionRecord[]> {
  const { data: auth, error: authError } = await supabase.auth.getUser();
  if (authError || !auth.user) {
    throw new Error("radar_discovery_requires_authenticated_user");
  }

  const { data, error } = await supabase
    .from("missions")
    .select(
      "id, author_id, assignee_id, title, brief, status, reward_amount, reward_currency, due_at, created_at, updated_at, deleted_at, revision",
    )
    .eq("status", "open")
    .is("assignee_id", null)
    .is("deleted_at", null)
    .or(`due_at.is.null,due_at.gt.${Math.floor(now)}`)
    .order("created_at", { ascending: false })
    .limit(MAX_DISCOVERY_MISSIONS);

  if (error) throw new Error("radar_mission_discovery_failed");

  return (data ?? []).map((row) => ({
    id: asId<"MissionId">(row.id),
    authorId: asId<"UserId">(row.author_id),
    assigneeId: null,
    title: row.title,
    brief: row.brief,
    status: "open",
    rewardAmount: Number(row.reward_amount),
    rewardCurrency: row.reward_currency,
    dueAt: row.due_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    deletedAt: null,
    revision: row.revision,
  }));
}

/**
 * Flash discovery remains deliberately gated: scan_public_flashes enforces
 * consented publication scope with real visitor coordinates. Radar has only a
 * free-form area label, so passing fabricated coordinates or reading the
 * owner-private Flash repository would be an authorization/privacy regression.
 */
export const radarFlashDiscoveryStatus = "requires_explicit_location" as const;
