import { describe, expect, it } from "vitest";
import {
  buildScanSearchPlan,
  confirmScanConversation,
  startScanConversation,
} from "@eco/core-logic";

describe("Scan search-plan engine", () => {
  it("turns confirmed mandatory criteria into strict filters and keeps distance as a spatial bound", () => {
    const started = startScanConversation({
      id: "planner-strict",
      text: "Je veux impérativement un mécanicien disponible maintenant pour ma moto dans un rayon de 2 km",
    });
    const confirmed = confirmScanConversation(started);
    const plan = buildScanSearchPlan({
      conversation: confirmed,
      radiusKm: 5,
      limit: 20,
      location: { mode: "consented_device", latitude: 4.0511, longitude: 9.7679 },
    });

    expect(
      plan.filters.some(
        (filter) => filter.mode === "strict" && /disponible maintenant/.test(filter.value),
      ),
    ).toBe(true);
    expect(plan.maxDistanceKm).toBe(2);
    expect(plan.location).toEqual({
      mode: "consented_device",
      latitude: 4.0511,
      longitude: 9.7679,
    });
    expect(plan.filters.some((filter) => /rayon|2 km/i.test(filter.value))).toBe(false);
  });

  it("keeps preferences non-excluding and does not turn quantity into an unsupported text filter", () => {
    const started = startScanConversation({
      id: "planner-preferences",
      text: "Je cherche quelqu'un pour transporter 3 cartons, de préférence près de Bonapriso",
    });
    const confirmed = confirmScanConversation(started);
    const plan = buildScanSearchPlan({
      conversation: confirmed,
      radiusKm: 2,
      limit: 20,
      location: { mode: "none" },
    });

    expect(plan.filters.every((filter) => filter.mode === "preference")).toBe(true);
    expect(plan.filters.some((filter) => /3 cartons/.test(filter.value))).toBe(false);
    expect(plan.maxDistanceKm).toBeNull();
  });

  it("refuses to create a search plan before the user confirms the interpretation", () => {
    const conversation = startScanConversation({
      id: "planner-unconfirmed",
      text: "Je cherche un mécanicien",
    });

    expect(() =>
      buildScanSearchPlan({
        conversation,
        radiusKm: 2,
        limit: 20,
        location: { mode: "none" },
      }),
    ).toThrow("Scan conversation must be confirmed before planning a search.");
  });
});
