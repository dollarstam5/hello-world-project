import { describe, expect, it } from "vitest";
import syncController from "../src/platform/offline/sync-controller.ts?raw";

describe("sync session isolation", () => {
  it("resolves the next owner and stops the previous worker before activating the new local scope", () => {
    const resolveScope = syncController.indexOf("const nextScope = resolveLocalDataScope(userId)");
    const stopPreviousWorker = syncController.indexOf(
      "if (worker && activeOwnerId !== nextScope.ownerId)",
    );
    const activateScope = syncController.indexOf("const scope = activateLocalDataScope(userId)");

    expect(resolveScope).toBeGreaterThanOrEqual(0);
    expect(stopPreviousWorker).toBeGreaterThan(resolveScope);
    expect(activateScope).toBeGreaterThan(stopPreviousWorker);
  });

  it("ignores queued state messages from a worker that has already been replaced", () => {
    expect(syncController).toContain("if (worker !== created) return;");
  });

  it("uses worker termination as the lifecycle boundary instead of relying on a stop message immediately before termination", () => {
    expect(syncController).toContain("worker.terminate();");
    expect(syncController).not.toContain('type: "stop"');
  });
});
