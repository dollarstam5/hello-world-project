import { describe, expect, it } from "vitest";
import { asId, type FlashRecord, type MissionRecord, type RadarRecord } from "@eco/core-contracts";
import { runRadarMatchingPass } from "@/domains/radar/model/radar-matching-engine";

const now = 1_800_000_000_000;
const base = { createdAt: now - 100, updatedAt: now - 100, revision: 1, deletedAt: null };
const radar = (id: string, status: RadarRecord["status"] = "active"): RadarRecord => ({
  ...base,
  id,
  ownerId: "u1",
  title: "Recherche professeur",
  query: "professeur mathématiques",
  category: "education",
  areaLabel: null,
  radiusKm: 5,
  startsAt: now - 1,
  expiresAt: now + 10000,
  status,
  nextReviewAt: null,
  lastReviewedAt: null,
});
const mission: MissionRecord = {
  ...base,
  id: asId<"MissionId">("m1"),
  authorId: asId<"UserId">("u2"),
  assigneeId: null,
  title: "Professeur mathématiques",
  brief: "Cours et accompagnement",
  status: "open",
  rewardAmount: 0,
  rewardCurrency: "XAF",
  dueAt: undefined,
};
const flash: FlashRecord = {
  ...base,
  id: asId<"FlashId">("f1"),
  authorId: asId<"UserId">("u3"),
  title: "Professeur mathématiques",
  body: "Cours",
  status: "live",
  kind: "offer",
  category: "education",
  timeSlot: "today",
  scope: "whole_city",
  urgency: "anytime",
  areaLabel: null,
  expiresAt: undefined,
};

describe("Radar matching pass orchestration", () => {
  it("runs only current active/watch radars and returns deterministic radar ordering", () => {
    const result = runRadarMatchingPass({
      radars: [
        radar("z"),
        radar("draft", "draft"),
        radar("a", "watching"),
        { ...radar("expired"), expiresAt: now },
      ],
      flashes: [flash],
      missions: [mission],
      now,
    });
    expect(result.map((item) => item.radarId)).toEqual(["a", "z"]);
    expect(result.every((item) => item.opportunities.length === 2)).toBe(true);
  });

  it("returns an empty batch when no Radar is eligible without implying source exhaustion", () => {
    expect(
      runRadarMatchingPass({
        radars: [radar("draft", "draft")],
        flashes: [flash],
        missions: [mission],
        now,
      }),
    ).toEqual([]);
  });
});
