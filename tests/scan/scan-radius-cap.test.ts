import { describe, expect, it } from "vitest";
import { scanQuerySchema } from "../../src/domains/scan/api/scan.functions";

const baseQuery = {
  text: "aide locale",
  category: null,
  latitude: 4.0511,
  longitude: 9.7679,
  limit: 20,
};

describe("Scan server radius contract", () => {
  it("accepts the supported 1 km and 2 km radii", () => {
    expect(scanQuerySchema.safeParse({ ...baseQuery, radiusKm: 1 }).success).toBe(true);
    expect(scanQuerySchema.safeParse({ ...baseQuery, radiusKm: 2 }).success).toBe(true);
  });

  it("accepts text up to the shared RPC limit of 120 characters", () => {
    expect(
      scanQuerySchema.safeParse({ ...baseQuery, text: "x".repeat(120), radiusKm: 1 }).success,
    ).toBe(true);
    expect(
      scanQuerySchema.safeParse({ ...baseQuery, text: "x".repeat(121), radiusKm: 1 }).success,
    ).toBe(false);
  });

  it("rejects radii above the 2 km V1 product ceiling", () => {
    expect(scanQuerySchema.safeParse({ ...baseQuery, radiusKm: 2.01 }).success).toBe(false);
    expect(scanQuerySchema.safeParse({ ...baseQuery, radiusKm: 50 }).success).toBe(false);
  });
});
