import type {
  ScanClarificationQuestion,
  ScanConversation,
  ScanNeedIntent,
} from "@eco/core-contracts";

interface ScanClarificationPolicy {
  slotId: string;
  prompt: string;
  reason: string;
}

/**
 * Minimal first-pass policies. Only ambiguities that materially change the
 * search block progression; optional context is deliberately not requested.
 */
const POLICIES: Partial<Record<ScanNeedIntent, ScanClarificationPolicy>> = {
  work: {
    slotId: "work_type",
    prompt: "Quel type de travail ou de mission recherches-tu ?",
    reason: "La nature du travail détermine les résultats pertinents.",
  },
  help: {
    slotId: "help_task",
    prompt: "Pour quelle tâche as-tu besoin d'aide ?",
    reason: "Il faut identifier la tâche avant de rechercher une aide adaptée.",
  },
  repair: {
    slotId: "repair_target",
    prompt: "Quel objet ou équipement souhaites-tu faire réparer ?",
    reason: "L'objet à réparer détermine le type de prestataire à rechercher.",
  },
};

export function getScanClarificationPolicy(
  intent: ScanNeedIntent,
): ScanClarificationPolicy | null {
  return POLICIES[intent] ?? null;
}

export function getNextScanClarification(
  conversation: Pick<ScanConversation, "intent" | "slots">,
): ScanClarificationQuestion | null {
  const policy = getScanClarificationPolicy(conversation.intent);
  if (!policy) return null;

  const slot = conversation.slots[policy.slotId];
  if (slot?.value?.trim()) return null;

  return {
    id: `clarify:${policy.slotId}`,
    slotId: policy.slotId,
    prompt: policy.prompt,
    reason: policy.reason,
    required: true,
  };
}
