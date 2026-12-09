import { useCallback, useMemo, useState, type SetStateAction } from "react";
import { useScan } from "./useScan";
import { useScanLocation } from "./useScanLocation";
import { useScanPreferences } from "./useScanPreferences";
import { getScanStatus } from "../utils/scanStatus";
import {
  buildScanSearchPlan,
  interpretScanRequest,
  selectConfirmedScanConversationSlots,
} from "@eco/core-logic";
import { useScanConversation } from "./useScanConversation";

const SCAN_LIMIT = 20;
export type ScanPreparationStage = "need" | "clarification" | "confirmation" | "criteria" | "final";

export function useScanFlow() {
  const scan = useScan();
  const location = useScanLocation();
  const preferences = useScanPreferences();
  const conversationFlow = useScanConversation();
  const {
    conversation,
    start: startConversation,
    answer: answerConversation,
    confirm: confirmConversation,
    reset: resetConversation,
  } = conversationFlow;
  const { clearResults, execute, busy, failed, rows, assessments, history, clearHistory } = scan;
  const { locate, locating, locationError, unsupported } = location;
  const { radiusKm, setRadiusKm, availableRadii } = preferences;
  const [started, setStarted] = useState(false);
  const [needText, setNeedText] = useState("");
  const [clarificationText, setClarificationText] = useState("");
  const [stage, setStage] = useState<ScanPreparationStage>("need");
  const [refineReturn, setRefineReturn] = useState(false);

  const updateNeedText = useCallback(
    (value: SetStateAction<string>) => {
      setNeedText((current) =>
        (typeof value === "function" ? value(current) : value).slice(0, 120),
      );
      resetConversation();
      setClarificationText("");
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
    setClarificationText("");
    setRefineReturn(false);
    setStage(next.pendingQuestion ? "clarification" : "confirmation");
  }, [needText, startConversation]);

  const updateClarificationText = useCallback((value: string) => {
    setClarificationText(value.slice(0, 120));
  }, []);

  const submitClarification = useCallback(() => {
    const question = conversation?.pendingQuestion;
    if (!question || !clarificationText.trim()) return;
    const next = answerConversation(question.slotId, clarificationText.trim());
    if (!next) return;
    setClarificationText("");
    setStage(next.pendingQuestion ? "clarification" : "confirmation");
  }, [conversation, clarificationText, answerConversation]);

  const confirmInterpretation = useCallback(() => {
    confirmConversation();
    setStage("criteria");
  }, [confirmConversation]);

  const confirmCriteria = useCallback(() => setStage("final"), []);
  const refineSearch = useCallback(() => {
    resetConversation();
    setClarificationText("");
    clearResults();
    setStarted(false);
    setRefineReturn(true);
    setStage("need");
  }, [clearResults, resetConversation]);

  const newSearch = useCallback(() => {
    resetConversation();
    setClarificationText("");
    clearResults();
    setStarted(false);
    setNeedText("");
    setRefineReturn(false);
    setStage("need");
  }, [clearResults, resetConversation]);
  const backToCriteria = useCallback(() => setStage("criteria"), []);

  const interpretation = useMemo(() => interpretScanRequest(needText), [needText]);
  const confirmedSlots = useMemo(
    () => selectConfirmedScanConversationSlots(conversation),
    [conversation],
  );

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
    if (
      stage !== "final" ||
      !needText.trim() ||
      !conversation ||
      conversation.stage !== "confirmed" ||
      busy ||
      locating
    )
      return;
    setStarted(true);
    void locate().then((coordinates) => {
      if (!coordinates) return;
      const plan = buildScanSearchPlan({
        conversation,
        radiusKm,
        limit: SCAN_LIMIT,
        location: { mode: "consented_device", ...coordinates },
      });
      void execute({
        text: plan.text,
        category: plan.category,
        ...coordinates,
        radiusKm: plan.radiusKm,
        maxDistanceKm: plan.maxDistanceKm,
        limit: plan.limit,
        filters: plan.filters,
      });
    });
  }, [stage, needText, conversation, busy, locating, locate, execute, radiusKm]);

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
    confirmedSlots,
    clarificationText,
    setClarificationText: updateClarificationText,
    submitClarification,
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
