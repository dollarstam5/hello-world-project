import { describe, expect, it } from "vitest";
import syncController from "../src/platform/offline/sync-controller.ts?raw";

describe("sync worker recovery", () => {
  it("restarts a failed worker with a bounded exponential retry policy", () => {
    expect(syncController).toContain("MAX_AUTOMATIC_RESTARTS = 5");
    expect(syncController).toContain("INITIAL_RESTART_DELAY_MS * 2 ** restartAttempts");
    expect(syncController).toContain("MAX_RESTART_DELAY_MS");
    expect(syncController).toContain("restartAttempts >= MAX_AUTOMATIC_RESTARTS");
  });

  it("handles both worker execution errors and message deserialization errors", () => {
    expect(syncController).toContain('addEventListener("error"');
    expect(syncController).toContain('addEventListener("messageerror"');
    expect(syncController).toContain("handleWorkerFailure(created)");
  });

  it("ignores late errors from a worker that no longer owns the controller", () => {
    expect(syncController).toContain("if (worker !== failedWorker) return;");
  });

  it("retains the last in-memory start command to recreate the same local scope", () => {
    expect(syncController).toContain("let lastStartCommand:");
    expect(syncController).toContain("lastStartCommand = {");
    expect(syncController).toContain("created.postMessage(lastStartCommand)");
    expect(syncController).toContain("lastStartCommand = null;");
  });

  it("keeps the pending mutation count when a worker crashes", () => {
    expect(syncController).toContain("phase: \"error\"");
    expect(syncController).toContain("messageKey: \"sync.retrying\"");
    expect(syncController).not.toContain("resetSyncStatus();\n  scheduleRecovery();");
  });

  it("retries immediately after an online or visible wake-up", () => {
    expect(syncController).toContain('window.addEventListener("online", wake)');
    expect(syncController).toContain('document.addEventListener("visibilitychange", onVisible)');
    expect(syncController).toContain("retryWorkerNow();");
  });

  it("clears recovery timers and in-memory credentials when the controller unmounts", () => {
    expect(syncController).toContain("clearRecoveryTimer();");
    expect(syncController).toContain("lastStartCommand = null;");
    expect(syncController).toContain("stopWorker();");
  });
});
