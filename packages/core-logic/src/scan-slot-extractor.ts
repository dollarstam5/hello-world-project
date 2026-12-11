import type { ScanConversationSlot, ScanInterpretation } from "@eco/core-contracts";

function extractWorkType(text: string): string | null {
  const match = text.match(
    /\b(?:emploi|poste|travail|mission)\s+(?:de|dans|comme|en tant que)\s+(.+?)(?:\s+(?:a|au|aux|dans|pres de|maintenant|tout de suite|aujourd hui|ce soir|cet apres midi|demain|cette semaine|ce week end)\b|$)/,
  );
  const value = match?.[1]?.trim();
  return value && !/^(?:recherche|chercher|trouver|emploi|travail)$/i.test(value) ? value : null;
}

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
  add(
    "work_type",
    interpretation.intent === "work" ? extractWorkType(interpretation.normalizedText) : null,
  );
  add(
    "help_task",
    interpretation.intent === "help"
      ? [interpretation.taskContext, interpretation.objectContext].flat().join(", ") || null
      : null,
  );
  add(
    "repair_target",
    interpretation.intent === "repair" ? interpretation.objectContext.join(", ") || null : null,
  );

  return slots;
}
