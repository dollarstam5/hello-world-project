import { describe, expect, it, vi } from "vitest";
import { createProfileService } from "@/modules/profile/services/profile.service";
import type { ProfileRepository } from "@/modules/profile/model/profile";

describe("profile application service", () => {
  it("loads the current profile through its repository port", async () => {
    const result = {
      userId: "user-1",
      profile: { display_name: "Ada", handle: "ada" },
      error: null,
    };
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(result),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.loadCurrentProfile()).resolves.toEqual(result);
    expect(repository.loadCurrentProfile).toHaveBeenCalledOnce();
  });

  it("forwards field updates without depending on a persistence implementation", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue({
        userId: "user-1",
        profile: null,
        error: null,
      }),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.updateProfileField("user-1", "handle", null)).resolves.toEqual({
      error: null,
    });
    expect(repository.updateProfileField).toHaveBeenCalledWith("user-1", "handle", null);
  });
});
