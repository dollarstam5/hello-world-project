import { beforeEach, describe, expect, it, vi } from "vitest";

const { waitForAcceptedMutation, requestSyncNow, applyConfirmedPublish, publishFlashCommand } = vi.hoisted(() => ({
  waitForAcceptedMutation: vi.fn(),
  requestSyncNow: vi.fn(),
  applyConfirmedPublish: vi.fn(),
  publishFlashCommand: vi.fn(),
}));

vi.mock("@/platform/offline", () => ({
  flashesRepository: { create: vi.fn(), update: vi.fn(), remove: vi.fn() },
  flashesLifecycleRepository: { applyConfirmedArchive: vi.fn(), applyConfirmedPublish },
  useLocalQuery: vi.fn(), waitForAcceptedMutation, requestSyncNow,
}));
vi.mock("@/domains/flash/api/flash.functions", () => ({ commandFlash: vi.fn(), publishFlash: publishFlashCommand }));

import { publishFlash } from "@/domains/flash/data";

describe("Flash publication action", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    waitForAcceptedMutation.mockResolvedValue({ id: "receipt-1" });
    publishFlashCommand.mockResolvedValue(true);
    applyConfirmedPublish.mockResolvedValue({ id: "flash-1", status: "live" });
  });

  it("waits for accepted draft Sync before calling the atomic server command", async () => {
    const location = { latitude: 4.05, longitude: 9.7, accuracyMeters: 12 };
    await expect(publishFlash("flash-1", location)).resolves.toMatchObject({ status: "live" });
    expect(requestSyncNow).toHaveBeenCalledOnce();
    expect(waitForAcceptedMutation).toHaveBeenCalledWith({ table: "flashes", recordId: "flash-1", kind: "create" });
    expect(publishFlashCommand).toHaveBeenCalledWith({ data: { id: "flash-1", ...location } });
    expect(applyConfirmedPublish).toHaveBeenCalledWith("flash-1");
    expect(waitForAcceptedMutation.mock.invocationCallOrder[0]).toBeLessThan(publishFlashCommand.mock.invocationCallOrder[0]);
    expect(publishFlashCommand.mock.invocationCallOrder[0]).toBeLessThan(applyConfirmedPublish.mock.invocationCallOrder[0]);
  });

  it("does not call publication when draft Sync has not been accepted", async () => {
    waitForAcceptedMutation.mockRejectedValue(new Error("sync rejected"));
    await expect(publishFlash("flash-1", { latitude: 4.05, longitude: 9.7, accuracyMeters: 12 })).rejects.toThrow("sync rejected");
    expect(publishFlashCommand).not.toHaveBeenCalled();
    expect(applyConfirmedPublish).not.toHaveBeenCalled();
  });

  it("does not change local visibility when the server refuses publication", async () => {
    publishFlashCommand.mockResolvedValue(false);
    await expect(publishFlash("flash-1", { latitude: 4.05, longitude: 9.7, accuracyMeters: 12 })).rejects.toThrow("not confirmed");
    expect(applyConfirmedPublish).not.toHaveBeenCalled();
  });

  it("does not change local visibility when the publication RPC fails", async () => {
    publishFlashCommand.mockRejectedValue(new Error("network unavailable"));
    await expect(publishFlash("flash-1", { latitude: 4.05, longitude: 9.7, accuracyMeters: 12 })).rejects.toThrow("network unavailable");
    expect(applyConfirmedPublish).not.toHaveBeenCalled();
  });
});