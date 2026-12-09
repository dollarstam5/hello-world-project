import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const read = (path: string) => readFileSync(path, "utf8");

describe("Scan user flow contract", () => {
  const flow = read("src/domains/scan/hooks/useScanFlow.ts");
  const panel = read("src/domains/scan/ui/ScanPanel.tsx");
  const location = read("src/domains/scan/hooks/useScanLocation.ts");

  it("keeps the user journey ordered from need to clarification, confirmation, criteria and launch", () => {
    expect(flow).toContain('"need" | "clarification" | "confirmation" | "criteria" | "final"');
    expect(flow).toContain('setStage(next.pendingQuestion ? "clarification" : "confirmation")');
    expect(flow).toContain('setStage("criteria")');
    expect(flow).toContain('const confirmCriteria = useCallback(() => setStage("final"), [])');
    expect(panel).toContain('stage === "clarification"');
    expect(panel).toContain('stage === "confirmation"');
    expect(panel).toContain('stage === "criteria"');
    expect(panel).toContain('stage === "final"');
  });

  it("does not request device location until the user launches the final confirmed search", () => {
    expect(flow).toContain('stage !== "final"');
    expect(flow).toContain('conversation.stage !== "confirmed"');
    expect(flow).toContain('void locate().then((coordinates) =>');
    expect(flow.indexOf('if (stage !== "final"')).toBeLessThan(flow.indexOf("void locate().then"));
    expect(location).toContain("navigator.geolocation.getCurrentPosition");
  });

  it("passes the confirmed search plan, including distance and explicit filters, to discovery", () => {
    expect(flow).toContain("buildScanSearchPlan({");
    expect(flow).toContain('location: { mode: "consented_device", ...coordinates }');
    expect(flow).toContain("maxDistanceKm: plan.maxDistanceKm");
    expect(flow).toContain("filters: plan.filters");
    expect(flow).toContain("limit: SCAN_LIMIT");
  });

  it("clears stale results and conversation when the user changes the need or starts a new search", () => {
    expect(flow).toContain("resetConversation();");
    expect(flow).toContain("clearResults();");
    expect(flow).toContain("const newSearch = useCallback");
    expect(flow).toContain("const refineSearch = useCallback");
  });

  it("prevents duplicate in-flight searches and avoids recording realtime refreshes as new history entries", () => {
    const scan = read("src/domains/scan/hooks/useScan.ts");
    expect(scan).toContain("if (inFlightRef.current) return");
    expect(scan).toContain("recordHistory: false");
    expect(scan).toContain("subscribeToFlashChanges");
  });
});
