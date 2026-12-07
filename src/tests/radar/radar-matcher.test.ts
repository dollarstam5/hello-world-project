import { describe, expect, it } from "vitest";
import { asId, type FlashRecord, type MissionRecord, type RadarRecord } from "@eco/core-contracts";
import { matchRadarSources } from "@/domains/radar/model/radar-matcher";

const now = 1_800_000_000_000;
const base = { createdAt: now - 10_000, updatedAt: now - 10_000, revision: 1, deletedAt: null };
const radar: RadarRecord = {
  ...base,
  id: "radar-1",
  ownerId: "user-1",
  title: "Cours de mathématiques",
  query: "cherche professeur mathématiques",
  category: "education",
  areaLabel: null,
  radiusKm: 5,
  startsAt: now,
  expiresAt: now + 7 * 24 * 60 * 60 * 1000,
  status: "watching",
  nextReviewAt: null,
  lastReviewedAt: null,
};
const flash = (overrides: Partial<FlashRecord> = {}): FlashRecord => ({
  ...base,
  id: asId<"FlashId">("flash-1"),
  authorId: asId<"UserId">("author-1"),
  title: "Professeur de mathématiques disponible",
  body: "Cours particuliers pour élèves",
  status: "live",
  kind: "offer",
  category: "education",
  timeSlot: "today",
  scope: "whole_city",
  urgency: "anytime",
  areaLabel: "Centre",
  expiresAt: now + 60_000,
  ...overrides,
});
const mission = (overrides: Partial<MissionRecord> = {}): MissionRecord => ({
  ...base,
  id: asId<"MissionId">("mission-1"),
  authorId: asId<"UserId">("author-2"),
  assigneeId: null,
  title: "Recherche professeur",
  brief: "Accompagnement en mathématiques",
  status: "open",
  rewardAmount: 0,
  rewardCurrency: "XAF",
  dueAt: now + 60_000,
  ...overrides,
});

describe("Radar deterministic Flash + Mission matcher", () => {
  it("returns matching live Flash and open unassigned missions only for active Radar", () => {
    const results = matchRadarSources(radar, [flash()], [mission()], now);
    expect(results.map((result) => result.sourceType)).toEqual(["flash", "mission"]);
    expect(results.every((result) => result.score >= 0.5)).toBe(true);
    expect(matchRadarSources({ ...radar, status: "draft" }, [flash()], [mission()], now)).toEqual(
      [],
    );
    expect(matchRadarSources({ ...radar, startsAt: now + 1 }, [flash()], [mission()], now)).toEqual(
      [],
    );
    expect(matchRadarSources({ ...radar, expiresAt: now }, [flash()], [mission()], now)).toEqual(
      [],
    );
  });

  it("filters Flash by Radar category and ignores expired/non-live sources", () => {
    const results = matchRadarSources(
      radar,
      [
        flash({ status: "expired" }),
        flash({ id: asId<"FlashId">("flash-exp"), expiresAt: now - 1 }),
        flash({ id: asId<"FlashId">("flash-other-category"), category: "food" }),
      ],
      [
        mission({ status: "assigned", assigneeId: asId<"UserId">("user-3") }),
        mission({ id: asId<"MissionId">("mission-due"), dueAt: now - 1 }),
      ],
      now,
    );
    expect(results).toEqual([]);
  });

  it("normalizes accents and ranks by lexical coverage deterministically", () => {
    const results = matchRadarSources(
      { ...radar, query: "professeur mathématiques" },
      [
        flash({ title: "Mathématiques et professeur", createdAt: now - 100 }),
        flash({
          id: asId<"FlashId">("newer"),
          title: "Professeur",
          body: "Mathématiques",
          createdAt: now,
        }),
      ],
      [],
      now,
    );
    expect(results).toHaveLength(2);
    expect(results[0].id).toBe("flash:newer");
    expect(results[0].matchedTerms).toEqual(["professeur", "mathematiques"]);
  });

  it("does not emit weak lexical matches", () => {
    expect(
      matchRadarSources(
        { ...radar, query: "professeur mathématiques sciences" },
        [flash({ title: "Professeur", body: "" })],
        [],
        now,
      ),
    ).toEqual([]);
  });
});
