import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  addGuestScanHistory,
  clearGuestScanHistory,
  clearLegacyScanHistory,
  clearMemberScanHistory,
  deleteGuestScanHistoryEntry,
  deleteMemberScanHistoryEntry,
  readGuestScanHistory,
  readMemberScanHistory,
  recordMemberScanHistory,
  type ScanHistoryEntry,
  type ScanHistoryInput,
} from "../services/scan-history.service";

export function useScanHistory() {
  const [history, setHistory] = useState<ScanHistoryEntry[]>([]);
  const [isMember, setIsMember] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const entries = await readMemberScanHistory();
      if (entries === null) {
        setIsMember(false);
        setHistory(readGuestScanHistory());
      } else {
        setIsMember(true);
        clearGuestScanHistory();
        setHistory(entries);
      }
    } catch {
      // History availability must never block the public Scan flow.
    }
  }, []);

  useEffect(() => {
    clearLegacyScanHistory();
    void refresh();
    const { data } = supabase.auth.onAuthStateChange(() => {
      void Promise.resolve().then(refresh);
    });
    return () => data.subscription.unsubscribe();
  }, [refresh]);

  const addEntry = useCallback(async (input: ScanHistoryInput) => {
    if (!Number.isInteger(input.resultCount) || input.resultCount < 0) return;

    try {
      const saved = await recordMemberScanHistory(input);
      if (saved) {
        setIsMember(true);
        setHistory((current) =>
          [saved, ...current.filter((entry) => entry.id !== saved.id)].slice(0, 50),
        );
        return;
      }
    } catch {
      // A history write failure must not turn a successful Scan into a failure.
    }

    setIsMember(false);
    const entry: ScanHistoryEntry = {
      id: globalThis.crypto?.randomUUID?.() ?? `session-${Date.now()}`,
      searchedAt: Date.now(),
      resultCount: input.resultCount,
      queryText: input.queryText,
      category: input.category,
      radiusKm: input.radiusKm,
      locationMode: input.locationMode,
      placeId: input.place?.id ?? null,
      placeName: input.place?.name ?? null,
      placeAddress: input.place?.address ?? null,
    };
    setHistory(addGuestScanHistory(entry));
  }, []);

  const deleteEntry = useCallback(async (id: string) => {
    if (isMember) {
      try {
        await deleteMemberScanHistoryEntry(id);
      } catch {
        return;
      }
      setHistory((current) => current.filter((entry) => entry.id !== id));
      return;
    }

    setHistory(deleteGuestScanHistoryEntry(id));
  }, [isMember]);

  const clearHistory = useCallback(async () => {
    if (isMember) {
      try {
        await clearMemberScanHistory();
      } catch {
        return;
      }
      clearGuestScanHistory();
    } else {
      clearGuestScanHistory();
    }
    setHistory([]);
  }, [isMember]);

  return { history, isMember, addEntry, deleteEntry, clearHistory };
}
