import type {
  ScanConversation,
  ScanSearchLocation,
  ScanSearchPlan,
} from "@eco/core-contracts";

export interface BuildScanSearchPlanInput {
  conversation: ScanConversation;
  radiusKm: number;
  limit: number;
  location: ScanSearchLocation;
}

/**
 * Builds a client-side plan draft from a confirmed conversation.
 * The server must validate all limits, permissions and supported filters again.
 */
export function buildScanSearchPlan(input: BuildScanSearchPlanInput): ScanSearchPlan {
  const { conversation, radiusKm, limit, location } = input;
  if (conversation.stage !== "confirmed") {
    throw new Error("Scan conversation must be confirmed before planning a search.");
  }

  const filters = Object.values(conversation.slots)
    .filter((slot) => slot.status === "confirmed" && slot.value)
    .map((slot) => ({
      id: slot.id,
      value: slot.value as string,
      mode: conversation.interpretation.requiredCriteria.includes(slot.value as string)
        ? ("strict" as const)
        : ("preference" as const),
      confirmedByUser: true,
    }));

  return {
    version: 1,
    conversationId: conversation.id,
    text: conversation.originalText,
    intent: conversation.intent,
    category: conversation.interpretation.category,
    filters,
    location,
    radiusKm,
    limit,
  };
}
