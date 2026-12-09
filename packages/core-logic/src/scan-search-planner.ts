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

  // Location, distance and quantity need dedicated source fields or geocoding;
  // do not pretend that a text match applies them. They remain outside this RPC.
  const preferenceFilters = Object.values(conversation.slots)
    .filter((slot) =>
      slot.status === "confirmed" &&
      slot.value &&
      ["time", "task", "object", "work_type", "help_task", "repair_target"].includes(slot.id),
    )
    .map((slot) => ({
      id: slot.id,
      value: slot.value as string,
      mode: "preference" as const,
      confirmedByUser: true,
    }));
  const strictFilters = conversation.interpretation.requiredCriteria.map((value, index) => ({
    id: `required-${index + 1}`,
    value,
    mode: "strict" as const,
    confirmedByUser: true,
  }));
  const filters = [...strictFilters, ...preferenceFilters];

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
