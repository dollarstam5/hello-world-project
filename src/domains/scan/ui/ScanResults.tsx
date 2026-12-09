import type { ScanCandidateAssessment } from "@eco/core-contracts";
import { useI18n } from "@/lib/i18n/useI18n";
import { PublicProfilePreview } from "@/components/app/PublicProfilePreview";

const LEVELS = ["exact", "close", "alternative", "unverified"] as const;

const GROUP_STYLES: Record<(typeof LEVELS)[number], string> = {
  exact: "border-primary/30 bg-primary/[0.035]",
  close: "border-border-soft bg-surface",
  alternative: "border-border-soft bg-muted/20",
  unverified: "border-dashed border-border-soft bg-muted/10",
};

const CARD_STYLES: Record<(typeof LEVELS)[number], string> = {
  exact: "border-primary/25 bg-surface shadow-sm",
  close: "border-border-soft bg-surface",
  alternative: "border-border-soft bg-surface/70",
  unverified: "border-dashed border-border-soft bg-surface/60",
};

export function ScanResults({ assessments }: { assessments: ScanCandidateAssessment[] }) {
  const { t } = useI18n();
  return (
    <div className="stack-3">
      <p className="rounded-xl border border-border-soft bg-muted/40 px-3 py-2 text-xs leading-relaxed text-muted-foreground" role="note">{t("scan.results.rankingNote")}</p>
      {LEVELS.map((level) => {
        const items = assessments.filter((item) => item.level === level);
        if (!items.length) return null;
        return (
          <section
            key={level}
            className={`stack-3 rounded-2xl border p-3 sm:p-4 ${GROUP_STYLES[level]}`}
            aria-labelledby={`scan-results-${level}`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 id={`scan-results-${level}`} className="text-sm font-semibold">
                {t(`scan.results.group.${level})}
              </h3>
              <span className="shrink-0 rounded-full border border-border-soft bg-surface/80 px-2.5 py-1 text-xs font-medium tabular-nums text-muted-foreground" aria-label={String(items.length)}>
                {items.length}
              </span>
            </div>
            <ul className="stack-2">
              {items.map(({ result }) => (
                <li
                  key={result.id}
                  className={`rounded-2xl border p-4 transition-colors ${CARD_STYLES[level]}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-base font-semibold leading-snug">{result.title}</span>
                    <span className="shrink-0 rounded-full bg-muted/70 px-2.5 py-1 text-xs font-medium tabular-nums text-muted-foreground">
                      {result.distanceKm.toFixed(1)} km
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {t(`flash.kind.${result.kind})} · {t(`flash.category.${result.category})} ·
                    {t(`flash.slot.${result.timeSlot})} · {result.areaLabel}
                  </p>
                  {level === "unverified" ? (
                    <p className="mt-2 rounded-lg bg-muted/40 px-2.5 py-2 text-xs leading-relaxed text-muted-foreground">
                      {t("scan.results.unverified.description")}
                    </p>
                  ) : null}
                  {result.authorPreview ? (
                    <div className="mt-3 border-t border-border-soft pt-3">
                      <PublicProfilePreview profile={result.authorPreview} origin="real" />
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
