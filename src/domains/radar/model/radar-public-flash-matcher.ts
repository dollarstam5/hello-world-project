import type { RadarRecord, ScanResult } from "@eco/core-contracts";
import type { RadarOpportunity } from "./radar-matcher";

/**
 * Match the sanitized public Scan projection against a Radar.
 * ScanResult intentionally has no Flash body; this adapter uses title only and
 * never fabricates excerpts or maps public rows into private FlashRecord models.
 * Geographic eligibility is enforced by the authorized Scan RPC, not here.
 */
export function matchRadarPublicFlashResults(
  radar: RadarRecord,
  results: readonly ScanResult[],
  now: number,
): RadarOpportunity[] {
  const queryTerms = tokenize(radar.query);
  if (
    queryTerms.length === 0 ||
    radar.deletedAt !== null ||
    radar.startsAt > now ||
    radar.expiresAt <= now ||
    (radar.status !== "active" && radar.status !== "watching")
  ) {
    return [];
  }

  return results
    .filter(
      (result) =>
        result.expiresAt > now &&
        result.distanceKm >= 0 &&
        result.distanceKm <= radar.radiusKm &&
        (radar.category === null || radar.category === result.category),
    )
    .flatMap((result): RadarOpportunity[] => {
      const sourceTerms = new Set(tokenize(result.title));
      const matchedTerms = queryTerms.filter((term) => sourceTerms.has(term));
      const score = matchedTerms.length / queryTerms.length;
      if (score < 0.5) return [];
      return [
        {
          id: "flash:" + result.id,
          sourceType: "flash",
          sourceId: result.id,
          title: result.title,
          excerpt: result.areaLabel + " · " + result.distanceKm.toFixed(1) + " km",
          matchedTerms,
          score,
          sourceCreatedAt: result.createdAt,
        },
      ];
    })
    .sort(
      (a, b) =>
        b.score - a.score || b.sourceCreatedAt - a.sourceCreatedAt || a.id.localeCompare(b.id),
    );
}

function tokenize(value: string): string[] {
  return [
    ...new Set(
      value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("fr")
        .split(/[^a-z0-9]+/)
        .filter((term) => term.length >= 3),
    ),
  ];
}
