import type { ScanQuery, ScanResult } from "@eco/core-contracts";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { callAppRpc } from "@/lib/api/rpc.server";
import { discoverPublicFlashes } from "@/services/public-flash-discovery.server";

export async function fetchNearbyFlashFeed(query: ScanQuery): Promise<ScanResult[]> {
  return discoverPublicFlashes(query);
}

export async function transitionFlash(
  client: SupabaseClient<Database>,
  id: string,
  status: "live" | "archived",
) {
  return callAppRpc<boolean>(client as never, "transition_flash", {
    p_flash_id: id,
    p_status: status,
  });
}


export async function publishFlashRecord(
  client: SupabaseClient<Database>,
  input: { id: string; latitude: number; longitude: number; accuracyMeters: number },
) {
  return callAppRpc<boolean>(client as never, "publish_flash", {
    p_flash_id: input.id,
    p_latitude: input.latitude,
    p_longitude: input.longitude,
    p_accuracy_meters: input.accuracyMeters,
  });
}
