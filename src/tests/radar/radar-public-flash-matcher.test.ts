import { describe, expect, it } from "vitest";
import type { RadarRecord, ScanResult } from "@eco/core-contracts";
import { matchRadarPublicFlashResults } from "@/domains/radar/model/radar-public-flash-matcher";

const now = 1_800_000_000_000;
const radar: RadarRecord = {
  id: "r1",
  ownerId: "u1",
  title: "Cours professeur",
  query: "professeur mathématiques",
  category: "education",
  areaLabel: null,
  radiusKm: 5,
  startsAt: now - 1,
  expiresAt: now + 100_000,
  status: "active",
  nextReviewAt: null,
  lastReviewedAt: null,
  createdAt: now - 10,
  updatedAt: now - 10,
  revision: 1,
  deletedAt: null,
};
const row = (overrides: Partial<ScanResult> = {}): ScanResult => ({
  id: "flash-1",
  kind: "offer",
  category: "education",
  title: "Professeur mathématiques disponible",
  timeSlot: "today",
  areaLabel: "Centre",
  distanceKm: 2.4,
  createdAt: now - 100,
  expiresAt: now + 10_000,
  ...overrides,
});

describe("Radar matching of authorized public Scan projections", () => {
  it("uses only fields present in public projection and produces deterministic score", () => {
    const result = matchRadarPublicFlashResults(radar, [row()], now);
    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({
      id: "flash:flash-1",
      sourceType: "flash",
      sourceId: "flash-1",
      title: row().title,
      excerpt: "Centre · 2.4 km",
      matchedTerms: ["professeur", "mathematiques"],
      score: 1,
    });
  });

  it("filters category, expiry, radius and weak title-only overlap", () => {
    expect(
      matchRadarPublicFlashResults(
        { ...radar, query: "professeur mathématiques sciences" },
        [
          row({ category: "food" }),
          row({ id: "weak", title: "Professeur" }),
          row({ id: "expired", expiresAt: now }),
          row({ id: "far", distanceKm: 8 }),
        ],
        now,
      ),
    ).toEqual([]);
  });

  it("does not match inactive, not-yet-started, expired or deleted Radar", () => {
    expect(matchRadarPublicFlashResults({ ...radar, status: "paused" }, [row()], now)).toEqual([]);
    expect(matchRadarPublicFlashResults({ ...radar, startsAt: now + 1 }, [row()], now)).toEqual([]);
    expect(matchRadarPublicFlashResults({ ...radar, expiresAt: now }, [row()], now)).toEqual([]);
    expect(matchRadarPublicFlashResults({ ...radar, deletedAt: now }, [row()], now)).toEqual([]);
  });
});
