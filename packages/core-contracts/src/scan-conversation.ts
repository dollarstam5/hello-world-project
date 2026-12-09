import type { ScanInterpretation, ScanNeedIntent } from "./scan-interpretation";

/** Where a conversation slot value came from. */
export type ScanSlotSource = "explicit" | "inferred" | "default" | "unknown";
export type ScanSlotStatus = "proposed" | "confirmed" | "rejected" | "unknown";

export type ScanConversationStage =
  | "clarifying"
  | "ready"
  | "confirmed"
  | "searching"
  | "completed"
  | "failed";

export interface ScanConversationSlot {
  id: string;
  value: string | null;
  source: ScanSlotSource;
  status: ScanSlotStatus;
  confidence: "high" | "medium" | "low";
}

export interface ScanClarificationOption {
  value: string;
  label: string;
}

export interface ScanClarificationQuestion {
  id: string;
  slotId: string;
  prompt: string;
  reason: string;
  required: boolean;
  options?: ScanClarificationOption[];
}

export interface ScanConversation {
  id: string;
  revision: number;
  originalText: string;
  interpretation: ScanInterpretation;
  intent: ScanNeedIntent;
  slots: Record<string, ScanConversationSlot>;
  pendingQuestion: ScanClarificationQuestion | null;
  stage: ScanConversationStage;
}

export interface StartScanConversationInput {
  id: string;
  text: string;
}

export interface AnswerScanConversationInput {
  slotId: string;
  value: string;
}
