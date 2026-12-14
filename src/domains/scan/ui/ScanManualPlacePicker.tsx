import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Search, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n/useI18n";
import { searchScanPlaces } from "../api/scan-places.functions";
import type { ScanPublicPlaceSuggestion } from "../model/scan-public-place";

interface ScanManualPlacePickerProps {
  disabled?: boolean;
  onSelect: (place: ScanPublicPlaceSuggestion) => void;
}

export function ScanManualPlacePicker({ disabled = false, onSelect }: ScanManualPlacePickerProps) {
  const { t, locale } = useI18n();
  const search = useServerFn(searchScanPlaces);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ScanPublicPlaceSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState(false);

  const submit = async () => {
    if (query.trim().length < 3 || loading || disabled) return;
    setLoading(true);
    setError(false);
    setSearched(false);
    try {
      const places = await search({ data: { query: query.trim(), locale } });
      setResults(places);
      setSearched(true);
    } catch {
      setResults([]);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="stack-3 rounded-2xl border border-border-soft bg-surface p-4">
      <div className="stack-1">
        <h3 className="text-sm font-semibold">{t("scan.place.title")}</h3>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {t("scan.place.description")}
        </p>
      </div>
      <form
        className="flex flex-col gap-2 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <label className="sr-only" htmlFor="scan-public-place">
          {t("scan.place.searchLabel")}
        </label>
        <input
          id="scan-public-place"
          value={query}
          onChange={(event) => setQuery(event.target.value.slice(0, 100))}
          minLength={3}
          maxLength={100}
          placeholder={t("scan.place.placeholder")}
          disabled={disabled || loading}
          className="min-h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={disabled || loading || query.trim().length < 3}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-50"
        >
          <Search className="h-4 w-4" aria-hidden />
          {loading ? t("scan.place.searching") : t("scan.place.search")}
        </button>
      </form>
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {t("scan.place.error")}
        </p>
      ) : null}
      {searched && results.length === 0 ? (
        <p className="text-xs text-muted-foreground" role="status">
          {t("scan.place.empty")}
        </p>
      ) : null}
      {results.length > 0 ? (
        <ul className="stack-2" aria-label={t("scan.place.results")}>
          {results.map((place) => (
            <li key={place.id}>
              <button
                type="button"
                onClick={() => onSelect(place)}
                disabled={disabled}
                className="flex min-h-14 w-full items-start gap-3 rounded-xl border border-border bg-background p-3 text-left hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span className="min-w-0 stack-1">
                  <span className="text-sm font-medium">{place.name}</span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {place.address}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="text-xs leading-relaxed text-muted-foreground">{t("scan.place.accessNote")}</p>
      <p className="text-[11px] text-muted-foreground">{t("scan.place.provider")}</p>
    </section>
  );
}
