import type { ScanCandidateAssessment, ScanMatchLevel } from "@eco/core-contracts";
import { Check, Compass, Lightbulb, Sparkles, SlidersHorizontal, Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n/useI18n";
import { PublicProfilePreview } from "@/components/app/PublicProfilePreview";

const LEVELS: ScanMatchLevel[] = ["exact", "close", "alternative", "unverified"];

const GROUP_STYLES: Record<ScanMatchLevel, string> = {
  exact: "border-primary/30 bg-primary/[0.035]",
  close: "border-border-soft bg-surface",
  alternative: "border-border-soft bg-muted/20",
  unverified: "border-dashed border-border-soft bg-muted/10",
};

const CARD_STYLES: Record<ScanMatchLevel, string> = {
  exact: "border-primary/25 bg-surface shadow-sm",
  close: "border-border-soft bg-surface",
  alternative: "border-border-soft bg-surface/70",
  unverified: "border-dashed border-border-soft bg-surface/60",
};

const LEVEL_PILL_STYLES: Record<ScanMatchLevel, string> = {
  exact: "border-primary/25 bg-primary/10 text-primary",
  close: "border-border-soft bg-surface text-foreground",
  alternative: "border-border-soft bg-muted/60 text-muted-foreground",
  unverified: "border-dashed border-border-soft bg-muted/40 text-muted-foreground",
};

export function ScanResults({
  assessments,
  query,
  radiusKm,
  onRefine,
  onNewSearch,
}: {
  assessments: ScanCandidateAssessment[];
  query: string;
  radiusKm: number;
  onRefine: () => void;
  onNewSearch: () => void;
}) {
  const { t } = useI18n();
  const counts = LEVELS.reduce(
    (acc, level) => ({
      ...acc,
      [level]: assessments.filter((item) => item.level === level).length,
    }),
    { exact: 0, close: 0, alternative: 0, unverified: 0 },
  );
  const suggestions = [
    ...(counts.exact > 0 ? (["exact"] as const) : []),
    ...(counts.close > 0 ? (["close"] as const) : []),
    ...(counts.alternative > 0 ? (["alternative"] as const) : []),
    ...(counts.unverified > 0 ? (["unverified"] as const) : []),
  ];

  return (
    <div className="stack-4" aria-labelledby="scan-results-title">
      <style>{`@keyframes scan-results-enter {
        from { opacity: 0; transform: translateY(22px) scale(.985); clip-path: inset(0 0 12% 0 round 1.5rem); }
        to { opacity: 1; transform: translateY(0) scale(1); clip-path: inset(0 0 0 0 round 1.5rem); }
      }`}</style>
      <section
        className="stack-3 rounded-[1.5rem] border border-primary/20 bg-gradient-to-br from-primary/[0.08] via-surface to-surface p-4 shadow-sm sm:rounded-[2rem] sm:p-6 motion-safe:[animation:scan-results-enter_650ms_cubic-bezier(0.16,1,0.3,1)_both]"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="flex items-center gap-2 text-primary">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
            <Sparkles className="h-5 w-5" aria-hidden />
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.12em]">
            {t("scan.results.eyebrow")}
          </span>
        </div>
        <div className="stack-1">
          <h2
            id="scan-results-title"
            className="text-fluid-display-sm font-semibold tracking-tight"
          >
            {t("scan.results.title")}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("scan.results.intro")}</p>
        </div>
        <div className="rounded-2xl border border-border-soft bg-background/75 p-3 sm:p-4">
          <p className="text-xs font-medium text-muted-foreground">
            {t("scan.results.requestLabel")}
          </p>
          <p className="mt-1 text-sm font-semibold leading-relaxed">{query}</p>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Compass className="h-3.5 w-3.5" aria-hidden />
            {t("scan.results.radius") + " " + radiusKm + " " + t("scan.radius.unit")}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground tabular-nums">
            {assessments.length} {t("scan.results.found")}
          </span>
          {LEVELS.map((level) =>
            counts[level] > 0 ? (
              <span
                key={level}
                className={`rounded-full border px-2.5 py-1.5 text-xs font-medium tabular-nums ${LEVEL_PILL_STYLES[level]}`}
              >
                {counts[level]} {t(`scan.results.group.${level}`)}
              </span>
            ) : null,
          )}
        </div>
      </section>

      {suggestions.length > 0 ? (
        <section className="stack-3 rounded-2xl border border-border-soft bg-surface p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-primary" aria-hidden />
            <h3 className="text-sm font-semibold">{t("scan.results.suggestionsTitle")}</h3>
          </div>
          <ul className="stack-2">
            {suggestions.map((suggestion) => (
              <li
                key={suggestion}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                {t(`scan.results.suggestion.${suggestion}`)}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <p
        className="rounded-xl border border-border-soft bg-muted/40 px-3 py-2 text-xs leading-relaxed text-muted-foreground"
        role="note"
      >
        {t("scan.results.rankingNote")}
      </p>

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
                {t(`scan.results.group.${level}`)}
              </h3>
              <span className="shrink-0 rounded-full border border-border-soft bg-surface/80 px-2.5 py-1 text-xs font-medium tabular-nums text-muted-foreground">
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
                    {t(`flash.kind.${result.kind}`)} · {t(`flash.category.${result.category}`)} ·{" "}
                    {t(`flash.slot.${result.timeSlot}`)} · {result.areaLabel}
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
      <section
        className="stack-3 rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.045] to-surface p-4 sm:p-5"
        aria-label={t("scan.results.nextActions")}
      >
        <div className="stack-1">
          <h3 className="text-sm font-semibold">{t("scan.results.refineTitle")}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("scan.results.refineDescription")}
          </p>
        </div>
        <button
          type="button"
          onClick={onRefine}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden />
          {t("scan.results.refineAction")}
        </button>
        <button
          type="button"
          onClick={onNewSearch}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Plus className="h-4 w-4" aria-hidden />
          {t("scan.results.newSearch")}
        </button>
      </section>
    </div>
  );
}
