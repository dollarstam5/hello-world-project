import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  addScanHistory,
  clearLegacyScanHistory,
  clearScanHistory,
  deleteScanHistoryEntry,
  readScanHistory,
  type ScanHistoryEntry,
  type ScanHistoryInput,
} from "../services/scan-history.service";

export function useScanHistory() {
  const [history, setHistory] = useState<ScanHistoryEntry[]>([]);
  const [isMember, setIsMember] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [entries, auth] = await Promise.all([
        readScanHistory(),
        supabase.auth.getUser(),
      ]);
      setIsMember(Boolean(auth.data.user));
      setHistory(entries);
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
      const saved = await addScanHistory(input);
      setHistory((current) =>
        [saved, ...current.filter((entry) => entry.id !== saved.id)].slice(0, 50),
      );
    } catch {
      // Do not fail a completed Scan if local history cannot be written.
    }
  }, []);

  const deleteEntry = useCallback(async (id: string) => {
    try {
      await deleteScanHistoryEntry(id);
      setHistory((current) => current.filter((entry) => entry.id !== id));
    } catch {
      // Keep UI and local data consistent on failure.
    }
  }, []);

  const clearHistory = useCallback(async () => {
    try {
      await clearScanHistory();
      setHistory([]);
    } catch {
      // Keep UI and local data consistent on failure.
    }
  }, []);

  return { history, isMember, addEntry, deleteEntry, clearHistory };
}
