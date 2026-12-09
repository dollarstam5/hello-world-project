import type {
  AnswerScanConversationInput,
  ScanConversation,
  StartScanConversationInput,
} from "@eco/core-contracts";
import { interpretScanRequest } from "./scan-interpreter";
import { getNextScanClarification } from "./scan-policy-registry";
import { extractScanSlots } from "./scan-slot-extractor";

/** Pure conversation initialization; no IDs, clocks, network or UI dependencies are generated here. */
export function startScanConversation(
  input: StartScanConversationInput,
): ScanConversation {
  const interpretation = interpretScanRequest(input.text);
  const conversation: ScanConversation = {
    id: input.id,
    revision: 0,
    originalText: input.text,
    interpretation,
    intent: interpretation.intent,
    slots: extractScanSlots(interpretation),
    pendingQuestion: null,
    stage: "ready",
  };
  const pendingQuestion = getNextScanClarification(conversation);
  return {
    ...conversation,
    pendingQuestion,
    stage: pendingQuestion ? "clarifying" : "ready",
  };
}

/** Applies an answer only to the currently requested slot. */
export function answerScanConversation(
  conversation: ScanConversation,
  input: AnswerScanConversationInput,
): ScanConversation {
  if (
    conversation.stage !== "clarifying" ||
    !conversation.pendingQuestion ||
    conversation.pendingQuestion.slotId !== input.slotId ||
    !input.value.trim()
  ) {
    return conversation;
  }

  const current = conversation.slots[input.slotId];
  const slots = {
    ...conversation.slots,
    [input.slotId]: {
      id: input.slotId,
      value: input.value.trim(),
      source: "explicit" as const,
      status: "confirmed" as const,
      confidence: "high" as const,
    },
  };
  const updated: ScanConversation = {
    ...conversation,
    revision: conversation.revision + 1,
    slots,
    pendingQuestion: null,
    stage: "ready",
  };
  const pendingQuestion = getNextScanClarification(updated);
  return {
    ...updated,
    pendingQuestion,
    stage: pendingQuestion ? "clarifying" : "ready",
  };
}

/** Explicit user confirmation is a separate transition from interpretation. */
export function confirmScanConversation(
  conversation: ScanConversation,
): ScanConversation {
  if (conversation.stage !== "ready" || conversation.pendingQuestion) return conversation;
  const slots = Object.fromEntries(
    Object.entries(conversation.slots).map(([id, slot]) => [
      id,
      slot.status === "proposed" && slot.source === "explicit"
        ? { ...slot, status: "confirmed" as const }
        : slot,
    ]),
  );
  return {
    ...conversation,
    revision: conversation.revision + 1,
    slots,
    stage: "confirmed",
  };
}
