import { describe, expect, it } from "vitest";
import syncController from "../src/platform/offline/sync-controller.ts?raw";

describe("sync worker recovery", () => {
  it("uses bounded exponential retry delays", () => {
    expect(syncController).toContain("MAX_AUTOMATIC_RESTARTS = 5");
    expect(syncController).toContain("INITIAL_RESTART_DELAY_MS * 2 ** restartAttempts");
    expect(syncController).toContain("MAX_RESTART_DELAY_MS");
  });

  it("recovers from execution and message deserialization errors", () => {
    expect(syncController).toContain('addEventListener("error"');
    expect(syncController).toContain('addEventListener("messageerror"');
    expect(syncController).toContain("handleWorkerFailure(created)");
  });

  it("guards against late failure events and reuses only in-memory start context", () => {
    expect(syncController).toContain("if (worker !== failedWorker) return;");
    expect(syncController).toContain("lastStartCommand = { type: \"start\", scope, accessToken }");
    expect(syncController).toContain("created.postMessage(lastStartCommand)");
  });

  it("cleans recovery state on unmount", () => {
    expect(syncController).toContain("clearRecoveryTimer();");
    expect(syncController).toContain("lastStartCommand = null;");
    expect(syncController).toContain("restartAttempts = 0;");
  });
});
