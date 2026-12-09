import type { ScanConversation, ScanConversationSlot } from "@eco/core-contracts";

/** Selects user-confirmed values for review; presentation components receive ready-to-render data. */
export function selectConfirmedScanConversationSlots(
  conversation: ScanConversation | null,
): ScanConversationSlot[] {
  if (!conversation) return [];
  return Object.values(conversation.slots).filter(
    (slot) => slot.status === "confirmed" && Boolean(slot.value),
  );
}
