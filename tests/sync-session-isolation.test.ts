import { describe, expect, it } from "vitest";
import syncController from "../src/platform/offline/sync-controller.ts?raw";

describe("sync session isolation", () => {
  it("terminates the prior owner worker before activating the next local scope", () => {
    const resolveScope = syncController.indexOf("resolveLocalDataScope(userId)");
    const stopPriorWorker = syncController.indexOf(
      "if (worker && activeOwnerId !== nextScope.ownerId)",
    );
    const activateScope = syncController.indexOf("const scope = activateLocalDataScope(userId)");

    expect(resolveScope).toBeGreaterThanOrEqual(0);
    expect(stopPriorWorker).toBeGreaterThan(resolveScope);
    expect(activateScope).toBeGreaterThan(stopPriorWorker);
  });

  it("ignores queued state events emitted by replaced workers", () => {
    expect(syncController).toContain("if (worker !== created) return;");
  });

  it("uses termination as the worker shutdown boundary", () => {
    expect(syncController).toContain("worker.terminate();");
    expect(syncController).not.toContain('type: "stop"');
  });
});
