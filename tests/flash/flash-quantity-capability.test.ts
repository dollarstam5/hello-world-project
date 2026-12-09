import { describe, expect, it } from "vitest";
import {
  buildFlashQuantityCapability,
  FLASH_QUANTITY_UNITS,
  isValidFlashQuantityCapability,
} from "@/domains/flash/model/flash-quantity-capability";

describe("Flash author quantity capability", () => {
  it("offers only the canonical units for each dimension", () => {
    expect(FLASH_QUANTITY_UNITS).toEqual({
      count: ["item", "unit", "person", "piece", "box", "carton"],
      mass: ["g", "kg"],
      volume: ["ml", "l"],
      length: ["mm", "cm", "m", "km"],
      duration: ["second", "minute", "hour", "day"],
    });
  });

  it("builds an explicit author-declared quantity with a trimmed subject", () => {
    expect(
      buildFlashQuantityCapability({
        dimension: "count",
        unit: "carton",
        subject: "  kits scolaires  ",
        capacity: 12,
      }),
    ).toEqual({
      kind: "quantity",
      key: "quantity",
      dimension: "count",
      unit: "carton",
      subject: "kits scolaires",
      capacity: 12,
      priority: "required",
      confidence: "explicit",
      source: "flash_author",
    });
  });

  it("accepts valid mass, volume, length and duration units", () => {
    expect(
      isValidFlashQuantityCapability({ dimension: "mass", unit: "kg", subject: "riz", capacity: 5 }),
    ).toBe(true);
    expect(
      isValidFlashQuantityCapability({ dimension: "volume", unit: "l", subject: "eau", capacity: 20 }),
    ).toBe(true);
    expect(
      isValidFlashQuantityCapability({ dimension: "length", unit: "m", subject: "câble", capacity: 3 }),
    ).toBe(true);
    expect(
      isValidFlashQuantityCapability({ dimension: "duration", unit: "hour", subject: "cours", capacity: 2 }),
    ).toBe(true);
  });

  it("rejects a missing subject", () => {
    expect(
      buildFlashQuantityCapability({
        dimension: "count",
        unit: "item",
        subject: "   ",
        capacity: 1,
      }),
    ).toBeNull();
  });

  it("rejects zero, negative and non-finite capacities", () => {
    for (const capacity of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(
        isValidFlashQuantityCapability({
          dimension: "count",
          unit: "item",
          subject: "articles",
          capacity,
        }),
      ).toBe(false);
    }
  });

  it("rejects units that do not belong to the selected dimension", () => {
    expect(
      isValidFlashQuantityCapability({
        dimension: "mass",
        unit: "item",
        subject: "riz",
        capacity: 2,
      }),
    ).toBe(false);
  });

  it("does not invent a capability for invalid input", () => {
    expect(
      buildFlashQuantityCapability({
        dimension: "count",
        unit: "unit",
        subject: "personnes",
        capacity: 0,
      }),
    ).toBeNull();
  });
});
