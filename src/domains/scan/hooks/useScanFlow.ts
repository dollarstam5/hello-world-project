import { useCallback, useMemo, useState, type SetStateAction } from "react";
import { useScan } from "./useScan";
import { useScanLocation } from "./useScanLocation";
import { useScanPreferences } from "./useScanPreferences";
import { getScanStatus } from "../utils/scanStatus";
import { interpretScanRequest } from "@eco/core-logic";
import { useScanConversation } from "./useScanConversation";

const SCAN_LIMIT = 20;
export type ScanPreparationStage = "need" | "clarification" | "confirmation" | "criteria" | "final";

export function useScanFlow() {
  const scan = useScan();
  const location = useScanLocation();
  const preferences = useScanPreferences();
  const conversationFlow = useScanConversation();
  const { conversation, start: startConversation, answer: answerConversation, confirm: confirmConversation, reset: resetConversation } = conversationFlow;
  const { clearResults, execute, busy, failed, rows, assessments, history, clearHistory } = scan;
  const { locate, locating, locationError, unsupported } = location;
  const { radiusKm, setRadiusKm, availableRadii } = preferences;
  const [started, setStarted] = useState(false);
  const [needText, setNeedText] = useState("");
  const [stage, setStage] = useState<ScanPreparationStage>("need");
  const [refineReturn, setRefineReturn] = useState(false);

  const updateNeedText = useCallback(
    (value: SetStateAction<string>) => {
      setNeedText((current) => (typeof value === "function" ? value(current) : value).slice(0, 120));
      resetConversation();
      setStage("need");
      setRefineReturn(false);
      setStarted(false);
      clearResults();
    },
    [clearResults, resetConversation],
  );

  const updateRadiusKm = useCallback(
    (radius: typeof radiusKm) => {
      setRadiusKm(radius);
      setStarted(false);
      clearResults();
    },
    [setRadiusKm, clearResults],
  );

  const confirmNeed = useCallback(() => {
    if (!needText.trim()) return;
    const next = startConversation(needText.trim());
    setRefineReturn(false);
    setStage(next.pendingQuestion ? "clarification" : "confirmation");
  }, [needText, startConversation]);

  const answerClarification = useCallback((slotId: string, value: string) => {
    const next = answerConversation(slotId, value);
    if (!next) return;
    setStage(next.pendingQuestion ? "clarification" : "confirmation");
  }, [answerConversation]);

  const confirmInterpretation = useCallback(() => {
    confirmConversation();
    setStage("criteria");
  }, [confirmConversation]);

  const confirmCriteria = useCallback(() => setStage("final"), []);
  const refineSearch = useCallback(() => {
    clearResults();
    setStarted(false);
    setRefineReturn(true);
    setStage("need");
  }, [clearResults]);

  const newSearch = useCallback(() => {
    resetConversation();
    clearResults();
    setStarted(false);
    setNeedText("");
    setRefineReturn(false);
    setStage("need");
  }, [clearResults, resetConversation]);
  const backToCriteria = useCallback(() => setStage("criteria"), []);

  const interpretation = useMemo(() => interpretScanRequest(needText), [needText]);

  const status = getScanStatus({
    started,
    locating,
    busy,
    failed,
    unsupported,
    locationError,
    resultCount: rows.length,
  });

  const start = useCallback(() => {
    if (stage !== "final" || !needText.trim() || busy || locating) return;
    setStarted(true);
    void locate().then((coordinates) => {
      if (!coordinates) return;
      void execute({
        text: needText.trim(),
        category: null,
        ...coordinates,
        radiusKm,
        limit: SCAN_LIMIT,
      });
    });
  }, [stage, needText, busy, locating, locate, execute, radiusKm]);

  return {
    rows,
    assessments,
    busy,
    history,
    clearHistory,
    locating,
    locationError,
    unsupported,
    radiusKm,
    setRadiusKm: updateRadiusKm,
    availableRadii,
    needText,
    interpretation,
    conversation,
    answerClarification,
    setNeedText: updateNeedText,
    stage,
    refineReturn,
    confirmNeed,
    confirmInterpretation,
    confirmCriteria,
    backToNeed: refineSearch,
    backToCriteria,
    refineSearch,
    newSearch,
    status,
    start,
  };
}
