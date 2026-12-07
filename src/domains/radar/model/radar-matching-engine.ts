import type { FlashRecord, MissionRecord, RadarRecord } from "@eco/core-contracts";
import { matchRadarSources, type RadarOpportunity } from "./radar-matcher";

export interface RadarMatchingSnapshot {
  /** Must be assembled from sources the caller is authorized to discover. */
  radars: readonly RadarRecord[];
  flashes: readonly FlashRecord[];
  missions: readonly MissionRecord[];
  now: number;
}

export interface RadarMatchBatchItem {
  radarId: string;
  opportunities: RadarOpportunity[];
}

/**
 * Runs one deterministic matching pass over an explicit, authorization-scoped
 * snapshot. It performs no I/O, persistence, scheduling, or notification.
 * The caller is responsible for sourcing public Flash projections and visible
 * Missions; private owner-sync tables must not be treated as discovery feeds.
 */
export function runRadarMatchingPass(snapshot: RadarMatchingSnapshot): RadarMatchBatchItem[] {
  return snapshot.radars
    .filter(
      (radar) =>
        radar.deletedAt === null &&
        radar.startsAt <= snapshot.now &&
        radar.expiresAt > snapshot.now &&
        (radar.status === "active" || radar.status === "watching"),
    )
    .slice()
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((radar) => ({
      radarId: radar.id,
      opportunities: matchRadarSources(radar, snapshot.flashes, snapshot.missions, snapshot.now),
    }));
}
