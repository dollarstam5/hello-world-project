import type { SupabaseClient } from "@supabase/supabase-js";
import { callAppRpc } from "@/lib/api/rpc.server";

export interface RadarPublicMissionCandidate {
  id: string;
  title: string;
  rewardAmount: number;
  rewardCurrency: string;
  createdAt: number;
  dueAt: number | null;
}

interface RadarPublicMissionRow {
  id: string;
  title: string;
  reward_amount: number | string;
  reward_currency: string;
  created_at: number;
  due_at: number | null;
}

type MissionRpc =
  | "search_radar_public_missions"
  | "get_radar_public_mission"
  | "publish_mission_for_radar"
  | "revoke_mission_radar_publication";

async function invoke<T>(
  client: SupabaseClient<never>,
  name: MissionRpc,
  args: Record<string, unknown>,
): Promise<T> {
  return callAppRpc<T>(client, name, args);
}

function mapCandidate(row: RadarPublicMissionRow): RadarPublicMissionCandidate {
  return {
    id: row.id,
    title: row.title,
    rewardAmount: Number(row.reward_amount),
    rewardCurrency: row.reward_currency,
    createdAt: row.created_at,
    dueAt: row.due_at,
  };
}

/** Uses the caller's JWT/RLS context; never uses the service-role client. */
export async function discoverPublicMissions(
  client: SupabaseClient<never>,
  input: { query?: string | null; limit?: number },
): Promise<RadarPublicMissionCandidate[]> {
  const rows = await invoke<RadarPublicMissionRow[]>(client, "search_radar_public_missions", {
    p_query: input.query ?? null,
    p_limit: input.limit ?? 30,
  });

  return (rows ?? []).map(mapCandidate);
}

/** Revalidates publication and eligibility at the moment a result is opened. */
export async function getPublicMission(
  client: SupabaseClient<never>,
  missionId: string,
): Promise<RadarPublicMissionCandidate | null> {
  const rows = await invoke<RadarPublicMissionRow[]>(client, "get_radar_public_mission", {
    p_mission_id: missionId,
  });

  return rows?.[0] ? mapCandidate(rows[0]) : null;
}

export async function publishMissionForRadar(
  client: SupabaseClient<never>,
  missionId: string,
): Promise<void> {
  await invoke<null>(client, "publish_mission_for_radar", { p_mission_id: missionId });
}

export async function revokeMissionRadarPublication(
  client: SupabaseClient<never>,
  missionId: string,
): Promise<void> {
  await invoke<null>(client, "revoke_mission_radar_publication", { p_mission_id: missionId });
}
