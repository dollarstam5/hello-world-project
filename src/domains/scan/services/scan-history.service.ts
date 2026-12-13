import { supabase } from "@/integrations/supabase/client";

export interface ScanHistoryEntry {
  id: string;
  searchedAt: number;
  resultCount: number;
  queryText: string;
  category: string | null;
  radiusKm: number;
  locationMode: "gps" | "manual_place";
  placeId: string | null;
  placeName: string | null;
  placeAddress: string | null;
}

let guestSessionHistory: ScanHistoryEntry[] = [];

export function clearLegacyScanHistory(): void {
  try {
    localStorage.removeItem("vitalis.scan.history.v1");
  } catch {
    // Legacy browser storage may be unavailable; Scan remains usable.
  }
}

export function readGuestScanHistory(): ScanHistoryEntry[] {
  return [...guestSessionHistory];
}

export function addGuestScanHistory(entry: ScanHistoryEntry): ScanHistoryEntry[] {
  guestSessionHistory = [entry, ...guestSessionHistory].slice(0, 10);
  return readGuestScanHistory();
}

export function deleteGuestScanHistoryEntry(id: string): ScanHistoryEntry[] {
  guestSessionHistory = guestSessionHistory.filter((entry) => entry.id !== id);
  return readGuestSessionHistory();
}

export function clearGuestScanHistory(): void {
  guestSessionHistory = [];
}

export interface ScanHistoryInput {
  resultCount: number;
  queryText: string;
  category: string | null;
  radiusKm: number;
  locationMode: "gps" | "manual_place";
  place?: { id: string; name: string; address: string };
}

function fromRow(row: {
  id: string;
  searched_at: string;
  result_count: number;
  query_text: string;
  category: string | null;
  radius_km: number;
  location_mode: "gps" | "manual_place";
  place_id: string | null;
  place_name: string | null;
  place_address: string | null;
}): ScanHistoryEntry {
  return {
    id: row.id,
    searchedAt: new Date(row.searched_at).getTime(),
    resultCount: row.result_count,
    queryText: row.query_text,
    category: row.category,
    radiusKm: Number(row.radius_km),
    locationMode: row.location_mode,
    placeId: row.place_id,
    placeName: row.place_name,
    placeAddress: row.place_address,
  };
}

/** Returns null for guests; member history is always read from the account-owned table. */
export async function readMemberScanHistory(): Promise<ScanHistoryEntry[] | null> {
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return null;

  const { data, error } = await supabase
    .from("scan_search_history")
    .select(
      "id,searched_at,result_count,query_text,category,radius_km,location_mode,place_id,place_name,place_address",
    )
    .eq("user_id", auth.user.id)
    .gt("expires_at", new Date().toISOString())
    .order("searched_at", { ascending: false })
    .limit(50);

  if (error) throw error;
  return (data ?? []).map(fromRow);
}

export async function recordMemberScanHistory(
  input: ScanHistoryInput,
): Promise<ScanHistoryEntry | null> {
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return null;

  const { data, error } = await supabase
    .from("scan_search_history")
    .insert({
      user_id: auth.user.id,
      query_text: input.queryText.trim().slice(0, 160),
      category: input.category,
      radius_km: input.radiusKm,
      location_mode: input.locationMode,
      place_id: input.place?.id ?? null,
      place_name: input.place?.name ?? null,
      place_address: input.place?.address ?? null,
      result_count: input.resultCount,
    })
    .select(
      "id,searched_at,result_count,query_text,category,radius_km,location_mode,place_id,place_name,place_address",
    )
    .single();

  if (error) throw error;
  return fromRow(data);
}

export async function deleteMemberScanHistoryEntry(id: string): Promise<void> {
  const { error } = await supabase.from("scan_search_history").delete().eq("id", id);
  if (error) throw error;
}

export async function clearMemberScanHistory(): Promise<void> {
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return;

  const { error } = await supabase
    .from("scan_search_history")
    .delete()
    .eq("user_id", auth.user.id);

  if (error) throw error;
}
