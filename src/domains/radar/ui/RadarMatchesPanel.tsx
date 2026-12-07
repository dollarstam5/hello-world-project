import type { RadarOpportunity } from "../model/radar-matcher";
import { Surface } from "@/components/app/Surface";
import { Indicator } from "@/components/app/Indicator";
import { useI18n } from "@/lib/i18n/useI18n";

export interface RadarMatchesPanelProps {
  matches: readonly RadarOpportunity[];
  /** True only after the caller has completed its authorized source reads. */
  loading?: boolean;
  /** Caller supplies this only for a real read failure; never use it for empty results. */
  error?: boolean;
}

/** Presents actual matcher output; does not fetch records or imply background processing. */
export function RadarMatchesPanel({
  matches,
  loading = false,
  error = false,
}: RadarMatchesPanelProps) {
  const { t, locale } = useI18n();

  if (loading) {
    return (
      <p role="status" className="text-sm text-muted-foreground">
        {t("radar.matches.loading")}
      </p>
    );
  }

  if (error) {
    return (
      <p role="alert" className="text-sm text-destructive">
        {t("radar.matches.error")}
      </p>
    );
  }

  if (matches.length === 0) {
    return (
      <Surface variant="sunken" padding="md" bordered>
        <p className="text-sm text-muted-foreground">{t("radar.matches.empty")}</p>
      </Surface>
    );
  }

  return (
    <section className="stack-3" aria-labelledby="radar-matches-heading">
      <div className="flex items-center justify-between gap-3">
        <h3 id="radar-matches-heading" className="font-semibold">
          {t("radar.matches.title")}
        </h3>
        <Indicator tone="neutral" label={String(matches.length)} />
      </div>
      <div className="stack-3">
        {matches.map((match) => (
          <Surface key={match.id} variant="elevated" padding="md" bordered>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium leading-snug">{match.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t(
                    match.sourceType === "flash"
                      ? "radar.matches.source.flash"
                      : "radar.matches.source.mission",
                  )}
                  {" · "}
                  {t("radar.matches.sourceId").replace("{id}", match.sourceId)}
                </p>
              </div>
              <Indicator tone="neutral" label={`${Math.round(match.score * 100)}%`} />
            </div>
            <p className="mt-2 text-sm leading-relaxed">{match.excerpt}</p>
            <p className="mt-3 text-xs text-muted-foreground">
              {t("radar.matches.reason").replace("{terms}", match.matchedTerms.join(", "))}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {t("radar.matches.updated").replace(
                "{date}",
                new Intl.DateTimeFormat(locale, {
                  dateStyle: "medium",
                  timeStyle: "short",
                }).format(match.sourceCreatedAt),
              )}
            </p>
          </Surface>
        ))}
      </div>
    </section>
  );
}
