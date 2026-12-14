import { describe, expect, it } from "vitest";
import {
  SCAN_RADIUS_EXPANSION_THRESHOLD,
  shouldExpandScanRadius,
} from "@/domains/scan/model/scan-radius";

describe("adaptive Scan radius", () => {
  it("expands a sparse 1 km result set to the bounded 2 km pass", () => {
    expect(shouldExpandScanRadius(1, 0)).toBe(true);
    expect(shouldExpandScanRadius(1, SCAN_RADIUS_EXPANSION_THRESHOLD - 1)).toBe(true);
  });

  it("keeps 1 km when there are enough results", () => {
    expect(shouldExpandScanRadius(1, SCAN_RADIUS_EXPANSION_THRESHOLD)).toBe(false);
    expect(shouldExpandScanRadius(1, 20)).toBe(false);
  });

  it("never expands an already 2 km or larger query", () => {
    expect(shouldExpandScanRadius(2, 0)).toBe(false);
    expect(shouldExpandScanRadius(5, 1)).toBe(false);
  });

  it("rejects negative result counts as non-expansion", () => {
    expect(shouldExpandScanRadius(1, -1)).toBe(false);
  });
});
