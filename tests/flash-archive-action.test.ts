import { beforeEach, describe, expect, it, vi } from "vitest";
const { applyConfirmedArchive, commandFlash } = vi.hoisted(() => ({
  applyConfirmedArchive: vi.fn(),
  commandFlash: vi.fn(),
}));
vi.mock("@/platform/offline", () => ({
  flashesRepository: { create: vi.fn(), update: vi.fn(), remove: vi.fn() },
  flashesLifecycleRepository: { applyConfirmedArchive },
  useLocalQuery: vi.fn(),
}));
vi.mock("@/domains/flash/api/flash.functions", () => ({ commandFlash }));
import { archiveFlash } from "@/domains/flash/data";
describe("Flash archive action", () => {
  beforeEach(() => vi.clearAllMocks());

  it("applies the local archive only after server confirmation", async () => {
    commandFlash.mockResolvedValue(true);
    applyConfirmedArchive.mockResolvedValue({ id: "flash-1", status: "archived" });

    await expect(archiveFlash("flash-1")).resolves.toMatchObject({ status: "archived" });

    expect(commandFlash).toHaveBeenCalledWith({ data: { id: "flash-1", status: "archived" } });
    expect(applyConfirmedArchive).toHaveBeenCalledWith("flash-1");
    expect(commandFlash.mock.invocationCallOrder[0]).toBeLessThan(
      applyConfirmedArchive.mock.invocationCallOrder[0],
    );
  });

  it("does not change local state when the server rejects the archive", async () => {
    commandFlash.mockResolvedValue(false);
    await expect(archiveFlash("flash-1")).rejects.toThrow("not confirmed");
    expect(applyConfirmedArchive).not.toHaveBeenCalled();
  });

  it("does not change local state when the server command fails", async () => {
    commandFlash.mockRejectedValue(new Error("network unavailable"));
    await expect(archiveFlash("flash-1")).rejects.toThrow("network unavailable");
    expect(applyConfirmedArchive).not.toHaveBeenCalled();
  });
});
