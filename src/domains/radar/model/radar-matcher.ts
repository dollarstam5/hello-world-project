import type { FlashRecord, MissionRecord, RadarRecord } from "@eco/core-contracts";

export type RadarMatchSource =
  | { type: "flash"; record: FlashRecord }
  | { type: "mission"; record: MissionRecord };

export interface RadarOpportunity {
  id: string;
  sourceType: RadarMatchSource["type"];
  sourceId: string;
  title: string;
  excerpt: string;
  matchedTerms: string[];
  score: number;
  sourceCreatedAt: number;
}

/**
 * Deterministic first-pass matcher for already-authorized source records.
 *
 * This function does not query storage, bypass RLS, activate a Radar, or schedule
 * work. Callers must pass only records the current user is entitled to discover.
 * V1 deliberately uses lexical overlap; semantic/geo matching is not implied.
 */
export function matchRadarSources(
  radar: RadarRecord,
  flashes: readonly FlashRecord[],
  missions: readonly MissionRecord[],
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

  const candidates: RadarMatchSource[] = [
    ...flashes
      .filter(
        (flash) =>
          flash.status === "live" &&
          (radar.category === null || flash.category === radar.category) &&
          flash.deletedAt === null &&
          (flash.expiresAt === null || flash.expiresAt > now),
      )
      .map((record) => ({ type: "flash" as const, record })),
    ...missions
      .filter(
        (mission) =>
          mission.status === "open" &&
          mission.assigneeId === null &&
          mission.deletedAt === null &&
          (mission.dueAt === null || mission.dueAt > now),
      )
      .map((record) => ({ type: "mission" as const, record })),
  ];

  return candidates
    .flatMap((candidate): RadarOpportunity[] => {
      const title = candidate.record.title;
      const excerpt = candidate.type === "flash" ? candidate.record.body : candidate.record.brief;
      const sourceTerms = new Set(tokenize(title + " " + excerpt));
      const matchedTerms = queryTerms.filter((term) => sourceTerms.has(term));
      const score = matchedTerms.length / queryTerms.length;
      if (score < 0.5) return [];
      return [
        {
          id: candidate.type + ":" + candidate.record.id,
          sourceType: candidate.type,
          sourceId: String(candidate.record.id),
          title,
          excerpt,
          matchedTerms,
          score,
          sourceCreatedAt: candidate.record.createdAt,
        } satisfies RadarOpportunity,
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
