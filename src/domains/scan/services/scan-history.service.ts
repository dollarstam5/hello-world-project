import { getDb, type ScanHistoryLocalRecord } from "@eco/core-db";

export type ScanHistoryEntry = ScanHistoryLocalRecord;

export interface ScanHistoryInput {
  resultCount: number;
  queryText: string;
  category: string | null;
  radiusKm: number;
  locationMode: "gps" | "manual_place";
  place?: { id: string; name: string; address: string };
}

const HISTORY_TTL_MS = 3 * 24 * 60 * 60 * 1000;
const MAX_HISTORY_ENTRIES = 50;

function purgeExpired(now = Date.now()): Promise<number> {
  return getDb().scanHistory.where("expiresAt").belowOrEqual(now).delete();
}

/** Legacy cleanup only; current history is persisted in the scoped Dexie database. */
export function clearLegacyScanHistory(): void {
  try {
    localStorage.removeItem("vitalis.scan.history.v1");
  } catch {
    // Browser storage may be unavailable; local Dexie history remains independent.
  }
}

export async function readScanHistory(): Promise<ScanHistoryEntry[]> {
  const db = getDb();
  await purgeExpired();
  const rows = await db.scanHistory
    .orderBy("searchedAt")
    .reverse()
    .limit(MAX_HISTORY_ENTRIES)
    .toArray();
  return rows;
}

export async function addScanHistory(input: ScanHistoryInput): Promise<ScanHistoryEntry> {
  const now = Date.now();
  await purgeExpired(now);
  const entry: ScanHistoryEntry = {
    id:
      globalThis.crypto?.randomUUID?.() ??
      `scan-history-${now}-${Math.random().toString(36).slice(2)}`,
    searchedAt: now,
    expiresAt: now + HISTORY_TTL_MS,
    resultCount: input.resultCount,
    queryText: input.queryText.trim().slice(0, 120),
    category: input.category,
    radiusKm: input.radiusKm,
    locationMode: input.locationMode,
    placeId: input.place?.id ?? null,
    placeName: input.place?.name ?? null,
    placeAddress: input.place?.address ?? null,
  };
  await getDb().scanHistory.add(entry);
  await getDb().scanHistory.orderBy("searchedAt").reverse().offset(MAX_HISTORY_ENTRIES).delete();
  return entry;
}

export async function deleteScanHistoryEntry(id: string): Promise<void> {
  await getDb().scanHistory.delete(id);
}

export async function clearScanHistory(): Promise<void> {
  await getDb().scanHistory.clear();
}
