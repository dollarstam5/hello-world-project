import { describe, expect, it, vi } from "vitest";
import type {
  ProfileAccessEngine,
  ProfileAccessRepository,
} from "@/shared/types/profile-access";
import { createProfileAccessService } from "@/modules/profile/services/profile-access.service";

function makeRepository(): ProfileAccessRepository {
  return {
    requestAccess: vi.fn().mockResolvedValue({ request: null, error: null }),
    listIncoming: vi.fn().mockResolvedValue({ requests: [], error: null }),
    listOutgoing: vi.fn().mockResolvedValue({ requests: [], error: null }),
    respond: vi.fn().mockResolvedValue({ error: null }),
    revoke: vi.fn().mockResolvedValue({ error: null }),
    hasApprovedAccess: vi.fn().mockResolvedValue({ allowed: false, error: null }),
    loadFullProfile: vi.fn().mockResolvedValue({ profile: null, error: null }),
  };
}

describe("engine-scoped profile access service", () => {
  it("accepts only the three engines that use profile access requests", async () => {
    const repository = makeRepository();
    const service = createProfileAccessService(repository);

    await service.requestAccess("owner-1", "flash");
    await service.requestAccess("owner-1", "scan");
    await service.requestAccess("owner-1", "radar");

    expect(repository.requestAccess).toHaveBeenNthCalledWith(1, "owner-1", "flash");
    expect(repository.requestAccess).toHaveBeenNthCalledWith(2, "owner-1", "scan");
    expect(repository.requestAccess).toHaveBeenNthCalledWith(3, "owner-1", "radar");
  });

  it("rejects an empty owner before persistence", async () => {
    const repository = makeRepository();
    const service = createProfileAccessService(repository);

    await expect(service.requestAccess("  ", "flash")).resolves.toMatchObject({
      request: null,
      error: expect.any(Error),
    });
    expect(repository.requestAccess).not.toHaveBeenCalled();
  });

  it("keeps approve and deny as explicit owner decisions", async () => {
    const repository = makeRepository();
    const service = createProfileAccessService(repository);

    await service.respond("request-1", "approved");
    await service.respond("request-2", "denied");

    expect(repository.respond).toHaveBeenNthCalledWith(1, "request-1", "approved");
    expect(repository.respond).toHaveBeenNthCalledWith(2, "request-2", "denied");
  });

  it("delegates full-profile reads to the engine-specific consent gate", async () => {
    const repository = makeRepository();
    vi.mocked(repository.loadFullProfile).mockResolvedValue({
      profile: {
        display_name: "Awa",
        handle: "awa",
        bio: "A short biography",
        locale: "fr",
      },
      error: null,
    });
    const service = createProfileAccessService(repository);

    await expect(service.loadFullProfile("owner-1", "scan")).resolves.toMatchObject({
      profile: { display_name: "Awa" },
      error: null,
    });
    expect(repository.loadFullProfile).toHaveBeenCalledWith("owner-1", "scan");
  });

  it("fails closed for unsupported engines", async () => {
    const repository = makeRepository();
    const service = createProfileAccessService(repository);

    await expect(
      service.loadFullProfile("owner-1", "reel" as ProfileAccessEngine),
    ).resolves.toEqual({ profile: null, error: null });
    expect(repository.loadFullProfile).not.toHaveBeenCalled();
  });

  it("allows the owner to revoke an existing approval", async () => {
    const repository = makeRepository();
    const service = createProfileAccessService(repository);

    await service.revoke("request-1");
    expect(repository.revoke).toHaveBeenCalledWith("request-1");
  });
});
