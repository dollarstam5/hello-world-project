import type {
  ScanConversationSlot,
  ScanInterpretation,
} from "@eco/core-contracts";

/** Extracts only values present in the deterministic interpretation. */
export function extractScanSlots(
  interpretation: ScanInterpretation,
): Record<string, ScanConversationSlot> {
  const slots: Record<string, ScanConversationSlot> = {};
  const add = (id: string, value: string | null) => {
    slots[id] = {
      id,
      value,
      source: value ? "explicit" : "unknown",
      status: value ? "proposed" : "unknown",
      confidence: value ? "medium" : "low",
    };
  };

  add("location", interpretation.locationContext);
  add("time", interpretation.timeContext);
  add("distance", interpretation.distanceContext);
  add("quantity", interpretation.quantityContext);
  add("task", interpretation.taskContext.join(", ") || null);
  add("object", interpretation.objectContext.join(", ") || null);
  add("work_type", interpretation.intent === "work"
    ? [interpretation.taskContext, interpretation.objectContext].flat().join(", ") || null
    : null);
  add("help_task", interpretation.intent === "help"
    ? [interpretation.taskContext, interpretation.objectContext].flat().join(", ") || null
    : null);
  add("repair_target", interpretation.intent === "repair"
    ? [interpretation.taskContext, interpretation.objectContext].flat().join(", ") || null
    : null);

  return slots;
}
