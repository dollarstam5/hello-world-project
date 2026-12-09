import type { ScanConversation } from "@eco/core-contracts";
import { useI18n } from "@/lib/i18n/useI18n";
import type { MessageKey } from "@/lib/i18n/messages";

interface ScanConversationSummaryProps {
  conversation: ScanConversation;
}

export function ScanConversationSummary({ conversation }: ScanConversationSummaryProps) {
  const { t } = useI18n();
  const confirmedSlots = Object.values(conversation.slots).filter(
    (slot) => slot.status === "confirmed" && slot.value,
  );

  if (confirmedSlots.length === 0) return null;

  return (
    <section className="stack-2 rounded-2xl border border-border-soft bg-surface p-3 sm:p-4">
      <h3 className="text-sm font-semibold">{t("scan.conversation.summaryTitle")}</h3>
      <ul className="stack-2">
        {confirmedSlots.map((slot) => (
          <li key={slot.id} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
            <span className="text-muted-foreground">
              {t(`scan.conversation.slot.${slot.id}` as MessageKey)}
            </span>
            <span className="font-medium text-right">{slot.value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
