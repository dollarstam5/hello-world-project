import { describe, expect, it, vi } from "vitest";
import { createProfileService } from "@/modules/profile/services/profile.service";
import type { ProfileRepository } from "@/modules/profile/model/profile";

const emptyLoadResult = {
  userId: "user-1",
  profile: null,
  identity: null,
  identityError: null,
  error: null,
};

describe("profile application service", () => {
  it("loads the current profile and derives the next UDI step through its repository port", async () => {
    const result = {
      ...emptyLoadResult,
      profile: { display_name: "Ada", handle: "ada", locale: "fr" },
      identity: { level: "identified" as const, verified_at: null },
    };
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(result),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.loadCurrentProfile()).resolves.toEqual({
      ...result,
      identification: {
        currentLevel: "identified",
        nextStep: "verified",
        verifiedAt: null,
      },
    });
    expect(repository.loadCurrentProfile).toHaveBeenCalledOnce();
  });

  it("normalizes editable values before calling the repository", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(emptyLoadResult),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.updateProfileField("display_name", "  Ada Lovelace  ")).resolves.toEqual({
      error: null,
    });
    await expect(service.updateProfileField("handle", "  ada  ")).resolves.toEqual({
      error: null,
    });
    expect(repository.updateProfileField).toHaveBeenNthCalledWith(
      1,
      "display_name",
      "Ada Lovelace",
    );
    expect(repository.updateProfileField).toHaveBeenNthCalledWith(2, "handle", "ada");
  });

  it("allows an empty display name so profile completion remains optional", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(emptyLoadResult),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.updateProfileField("display_name", "   ")).resolves.toEqual({
      error: null,
    });
    expect(repository.updateProfileField).toHaveBeenCalledWith("display_name", "");
  });

  it("allows only supported application locales", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(emptyLoadResult),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.updateProfileField("locale", "fr")).resolves.toEqual({ error: null });
    await expect(service.updateProfileField("locale", "de")).resolves.toMatchObject({
      error: expect.any(Error),
    });
    expect(repository.updateProfileField).toHaveBeenCalledOnce();
    expect(repository.updateProfileField).toHaveBeenCalledWith("locale", "fr");
  });

  it("forwards field updates without depending on a persistence implementation", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(emptyLoadResult),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.updateProfileField("handle", null)).resolves.toEqual({
      error: null,
    });
    expect(repository.updateProfileField).toHaveBeenCalledWith("handle", null);
  });
});
