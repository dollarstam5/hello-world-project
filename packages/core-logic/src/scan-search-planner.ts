import type { ScanConversation, ScanSearchLocation, ScanSearchPlan } from "@eco/core-contracts";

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

  // Location and quantity remain unapplied. A confirmed distance slot is
  // converted to a numeric maximum and enforced by the spatial query.
  const preferenceFilters = Object.values(conversation.slots)
    .filter(
      (slot) =>
        slot.status === "confirmed" &&
        slot.value &&
        ["time", "task", "object", "work_type", "help_task", "repair_target"].includes(slot.id),
    )
    .map((slot) => ({
      id: slot.id,
      value: slot.value as string,
      mode: "preference" as const,
      confirmedByUser: true as const,
    }));
  // Distance is represented by maxDistanceKm, not by a text predicate.
  // Quantity is intentionally withheld until Flash has a typed comparable field.
  const strictFilters = conversation.interpretation.requiredCriteria
    .filter(
      (value) =>
        !/\b(?:dans un rayon de|a moins de|moins de|dans|a) [0-9]+(?:[.,][0-9]+)? ?(?:km|kilometres?|m|metres?)\b/i.test(
          value,
        ) &&
        !/\b[0-9]+ (?:personnes?|meubles?|cartons?|chambres?|pieces?|kilos?|kg|litres?|articles?|colis|bagages?)\b/i.test(
          value,
        ),
    )
    .map((value, index) => ({
      id: `required-${index + 1}`,
      value,
      mode: "strict" as const,
      confirmedByUser: true as const,
    }));
  const filters = [...strictFilters, ...preferenceFilters];
  const distanceSlot = conversation.slots.distance;
  const distanceMatch =
    distanceSlot?.status === "confirmed"
      ? distanceSlot.value?.match(/([0-9]+(?:[.,][0-9]+)?)\s*(km|kilometres?|m|metres?)/i)
      : null;
  const distanceValue = distanceMatch ? Number(distanceMatch[1].replace(",", ".")) : null;
  const maxDistanceKm =
    distanceValue === null
      ? null
      : /^(?:m|metres?)$/i.test(distanceMatch?.[2] ?? "")
        ? distanceValue / 1000
        : distanceValue;

  return {
    version: 1,
    conversationId: conversation.id,
    text: conversation.originalText,
    intent: conversation.intent,
    category: conversation.interpretation.category,
    filters,
    location,
    radiusKm,
    maxDistanceKm,
    limit,
  };
}
