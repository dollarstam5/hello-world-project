import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import type { ScanCandidateAssessment, ScanQuery, ScanResult } from "@eco/core-contracts";
import { shouldExpandScanRadius } from "../model/scan-radius";
import { buildScanSourceEvidence, interpretScanRequest, selectScanResults } from "@eco/core-logic";
import { scanNearby } from "../api/scan.functions";
import { subscribeToFlashChanges } from "../services/scan-realtime.service";
import { useScanHistory } from "./useScanHistory";
import type { ScanHistoryInput } from "../services/scan-history.service";

export function useScan() {
  const run = useServerFn(scanNearby);
  const runRef = useRef(run);
  const queryRef = useRef<ScanQuery | undefined>(undefined);
  const inFlightRef = useRef(false);
  const [rows, setRows] = useState<ScanResult[]>([]);
  const [assessments, setAssessments] = useState<ScanCandidateAssessment[]>([]);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const {
    history,
    isMember: isHistoryMember,
    addEntry,
    deleteEntry: deleteHistoryEntry,
    clearHistory,
  } = useScanHistory();

  useEffect(() => {
    runRef.current = run;
  }, [run]);

  const execute = useCallback(
    async (
      query: ScanQuery,
      options: {
        recordHistory?: boolean;
        location?: ScanHistoryInput["locationMode"];
        place?: ScanHistoryInput["place"];
      } = {},
    ) => {
      if (inFlightRef.current) return;
      inFlightRef.current = true;
      queryRef.current = query;
      setBusy(true);
      setFailed(false);
      if (options.recordHistory !== false) {
        setRows([]);
        setAssessments([]);
      }
      try {
        let effectiveQuery = query;
        let sourceRows = await runRef.current({ data: effectiveQuery });
        // Sparse first-radius results trigger one bounded expansion (1 km -> 2 km).
        if (shouldExpandScanRadius(query.radiusKm, sourceRows.length)) {
          effectiveQuery = { ...query, radiusKm: 2 };
          sourceRows = await runRef.current({ data: effectiveQuery });
        }
        const interpretation = interpretScanRequest(query.text);
        const evidencedRows = sourceRows.map((row) => ({
          ...row,
          evidence: buildScanSourceEvidence(row, interpretation),
        }));
        const nextAssessments = selectScanResults(evidencedRows, interpretation);
        const nextRows = nextAssessments.map((assessment) => assessment.result);
        setRows(nextRows);
        setAssessments(nextAssessments);
        if (options.recordHistory !== false) {
          void addEntry({
            resultCount: nextRows.length,
            queryText: query.text,
            category: query.category,
            radiusKm: effectiveQuery.radiusKm,
            locationMode: options.location ?? "gps",
            ...(options.place ? { place: options.place } : {}),
          });
        }
      } catch {
        setFailed(true);
      } finally {
        inFlightRef.current = false;
        setBusy(false);
      }
    },
    [addEntry],
  );

  useEffect(
    () =>
      subscribeToFlashChanges(() => {
        const query = queryRef.current;
        if (query) void execute(query, { recordHistory: false });
      }),
    [execute],
  );

  const clearResults = useCallback(() => {
    queryRef.current = undefined;
    setRows([]);
    setAssessments([]);
    setFailed(false);
  }, []);

  return {
    rows,
    assessments,
    busy,
    failed,
    execute,
    clearResults,
    history,
    isHistoryMember,
    deleteHistoryEntry,
    clearHistory,
  };
}
