import { useI18n } from "@/lib/i18n/useI18n";
import type { ScanHistoryEntry } from "../services/scan-history.service";

type ScanHistoryProps = {
  entries: ScanHistoryEntry[];
  onClear: () => void;
  onDelete: (id: string) => void;
  onReplay: (entry: ScanHistoryEntry) => void;
  isMember: boolean;
};

export function ScanHistory({ entries, onClear, onDelete, onReplay, isMember }: ScanHistoryProps) {
  const { t, locale } = useI18n();

  if (entries.length === 0) return null;

  return (
    <details
      className="group rounded-2xl border border-border-soft px-4 py-3"
      aria-labelledby="scan-history-heading"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
        <h3 id="scan-history-heading" className="text-sm font-semibold">
          {t("scan.history.title")}
        </h3>
        <span className="text-xs text-muted-foreground">{entries.length}</span>
      </summary>
      <div className="stack-3 pt-3">
        <button
          type="button"
          onClick={onClear}
          className="min-h-11 self-start rounded-full px-3 text-xs font-medium text-muted-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t("scan.history.clear")}
        </button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {t(isMember ? "scan.history.memberPrivacy" : "scan.history.guestPrivacy")}
        </p>
        <ul className="stack-2">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="stack-2 rounded-2xl border border-border-soft bg-surface px-4 py-3"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="min-w-0 text-sm font-medium">{entry.queryText}</span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {t("scan.history.results").replace("{count}", String(entry.resultCount))}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">
                  {new Intl.DateTimeFormat(locale, {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(entry.searchedAt)}
                  {" · "}
                  {entry.radiusKm} km
                  {entry.locationMode === "manual_place" && entry.placeName
                    ? ` · ${entry.placeName}`
                    : ` · ${t("scan.history.gps")}`}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onReplay(entry)}
                    className="min-h-10 text-xs font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {t("scan.history.replay")}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(entry.id)}
                    aria-label={t("scan.history.delete")}
                    className="min-h-10 text-xs font-medium text-muted-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {t("scan.history.delete")}
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
