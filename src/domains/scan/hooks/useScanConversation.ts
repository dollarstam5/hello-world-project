import { useCallback, useId, useState } from "react";
import type { ScanConversation } from "@eco/core-contracts";
import {
  answerScanConversation,
  confirmScanConversation,
  startScanConversation,
} from "@eco/core-logic";

/** React adapter for the pure Scan conversation state machine. */
export function useScanConversation() {
  const hookId = useId();
  const [conversation, setConversation] = useState<ScanConversation | null>(null);

  const start = useCallback(
    (text: string) => {
      const next = startScanConversation({ id: `scan-${hookId}`, text });
      setConversation(next);
      return next;
    },
    [hookId],
  );

  const answer = useCallback(
    (slotId: string, value: string) => {
      if (!conversation) return null;
      const next = answerScanConversation(conversation, { slotId, value });
      if (next !== conversation) setConversation(next);
      return next;
    },
    [conversation],
  );

  const confirm = useCallback(() => {
    setConversation((current) => (current ? confirmScanConversation(current) : current));
  }, []);

  const reset = useCallback(() => setConversation(null), []);

  return { conversation, start, answer, confirm, reset };
}
