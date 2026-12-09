import type { ScanClarificationQuestion } from "@eco/core-contracts";
import { useI18n } from "@/lib/i18n/useI18n";
import type { MessageKey } from "@/lib/i18n/messages";

interface ScanClarificationProps {
  question: ScanClarificationQuestion;
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onEdit: () => void;
}

export function ScanClarification({
  question,
  value,
  disabled = false,
  onChange,
  onSubmit,
  onEdit,
}: ScanClarificationProps) {
  const { t } = useI18n();
  const promptKey = `scan.clarification.${question.slotId}.prompt` as MessageKey;
  const reasonKey = `scan.clarification.${question.slotId}.reason` as MessageKey;

  return (
    <section className="stack-3 rounded-2xl border border-primary/15 bg-surface p-4 sm:p-5">
      <div className="stack-1">
        <h3 className="text-base font-semibold">{t("scan.clarification.title")}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {t("scan.clarification.helper")}
        </p>
      </div>
      <div className="stack-1">
        <p className="text-sm font-medium">{t(promptKey)}</p>
        <p className="text-xs leading-relaxed text-muted-foreground">{t(reasonKey)}</p>
      </div>
      <label className="stack-2">
        <span className="text-sm font-medium">{t("scan.clarification.answerLabel")}</span>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          maxLength={120}
          placeholder={t("scan.clarification.answerPlaceholder")}
          disabled={disabled}
          className="min-h-12 w-full rounded-xl border border-border bg-background px-3 py-2 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
        />
      </label>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={onSubmit}
          disabled={!value.trim() || disabled}
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
        >
          {t("scan.clarification.continue")}
        </button>
        <button
          type="button"
          onClick={onEdit}
          disabled={disabled}
          className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border bg-background px-4 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
        >
          {t("scan.clarification.edit")}
        </button>
      </div>
    </section>
  );
}
