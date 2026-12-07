import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import type { RadarRecord } from "@eco/core-contracts";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n/useI18n";
import { discoverRadarPublicFlashes } from "../api/radar-discover.functions";
import { matchRadarPublicFlashResults } from "../model/radar-public-flash-matcher";
import { RadarMatchesPanel } from "./RadarMatchesPanel";

/** User-initiated one-shot lookup; browser coordinates are never persisted here. */
export function RadarPublicFlashDiscovery({ radar }: { radar: RadarRecord }) {
  const { t } = useI18n();
  const discover = useServerFn(discoverRadarPublicFlashes);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [matches, setMatches] = useState<ReturnType<typeof matchRadarPublicFlashResults> | null>(
    null,
  );

  async function search() {
    if (loading) return;
    setLoading(true);
    setError(false);
    setMatches(null);
    try {
      if (
        typeof navigator === "undefined"" + " ||
        !navigator.geolocation?.getCurrentPosition
      ) {
        throw new Error("geolocation-unsupported");
      }
      const position = await new Promise<GeolocationPosition>((resolve, reject) =>
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: false,
          timeout: 8000,
        }),
      );
      const rows = await discover({
        data: {
          text: radar.query.slice(0, 160),
          category: radar.category,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          radiusKm: radar.radiusKm,
        },
      });
      setMatches(matchRadarPublicFlashResults(radar, rows, Date.now()));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-3 stack-2">
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={loading}
        onClick={() => void search()}
      >
        {loading ? t("radar.discover.loading") : t("radar.discover.action")}
      </Button>
      <p className="text-xs text-muted-foreground">{t("radar.discover.privacy")}</p>
      {loading || error || matches !== null ? (
        <RadarMatchesPanel matches={matches ?? []} loading={loading} error={error} />
      ) : null}
    </div>
  );
}
