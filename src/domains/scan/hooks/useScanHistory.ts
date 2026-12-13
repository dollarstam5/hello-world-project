import { useCallback, useEffect, useState } from "react";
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

  const refresh = useCallback(async () => {
    try {
      setHistory(await readScanHistory());
    } catch {
      // History availability must never block the public Scan flow.
    }
  }, []);

  useEffect(() => {
    clearLegacyScanHistory();
    void refresh();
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
      // Preserve UI state if local storage fails.
    }
  }, []);

  const clearHistory = useCallback(async () => {
    try {
      await clearScanHistory();
      setHistory([]);
    } catch {
      // Preserve UI state if local storage fails.
    }
  }, []);

  return { history, isMember: false, addEntry, deleteEntry, clearHistory };
}
