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
      profile: {
        display_name: "Ada",
        handle: "ada",
        locale: "fr",
        bio: "",
        public_profile_id: "public-1",
        public_profile_enabled: false,
      },
      identity: { level: "identified" as const, verified_at: null },
    };
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(result),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.loadCurrentProfile()).resolves.toEqual({
      ...result,
      identification: {
        currentLevel: "identified",
        nextStep: "verified",
        systemManaged: false,
        verifiedAt: null,
      },
    });
    expect(repository.loadCurrentProfile).toHaveBeenCalledOnce();
  });

  it("keeps the trusted level under Vitalis control after verification", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue({
        ...emptyLoadResult,
        identity: { level: "verified" as const, verified_at: 1_800_000_000_000 },
      }),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.loadCurrentProfile()).resolves.toMatchObject({
      identification: {
        currentLevel: "verified",
        nextStep: null,
        systemManaged: true,
      },
    });
  });

  it("keeps profile access available when the read-only UDI projection is unavailable", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue({
        ...emptyLoadResult,
        profile: {
          display_name: "",
          handle: null,
          locale: "fr",
          bio: "",
          public_profile_id: "public-1",
          public_profile_enabled: false,
        },
        identityError: new Error("UDI temporarily unavailable"),
      }),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.loadCurrentProfile()).resolves.toMatchObject({
      profile: { display_name: "", handle: null, locale: "fr" },
      identification: null,
      identityError: expect.any(Error),
      error: null,
    });
  });

  it("normalizes editable values before calling the repository", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(emptyLoadResult),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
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
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.updateProfileField("display_name", "   ")).resolves.toEqual({
      error: null,
    });
    expect(repository.updateProfileField).toHaveBeenCalledWith("display_name", "");
  });

  it("rejects profile values longer than the supported field limits", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(emptyLoadResult),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(
      service.updateProfileField("display_name", "A".repeat(41)),
    ).resolves.toMatchObject({ error: expect.any(Error) });
    await expect(
      service.updateProfileField("handle", "a".repeat(81)),
    ).resolves.toMatchObject({ error: expect.any(Error) });
    expect(repository.updateProfileField).not.toHaveBeenCalled();
  });

  it("allows only supported application locales", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(emptyLoadResult),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.updateProfileField("locale", "fr")).resolves.toEqual({ error: null });
    await expect(service.updateProfileField("locale", "de")).resolves.toMatchObject({
      error: expect.any(Error),
    });
    expect(repository.updateProfileField).toHaveBeenCalledOnce();
    expect(repository.updateProfileField).toHaveBeenCalledWith("locale", "fr");
  });

  it("creates assistant profile proposals without writing before explicit confirmation", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(emptyLoadResult),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);
    const proposal = service.proposeProfileUpdate(
      "display_name",
      "  Awa  ",
      "The member explicitly offered this preferred name.",
      "user-1",
    );

    expect(proposal).toEqual({
      field: "display_name",
      value: "Awa",
      source: "assistant",
      ownerId: "user-1",
      explanation: "The member explicitly offered this preferred name.",
    });
    expect(repository.updateProfileField).not.toHaveBeenCalled();

    await expect(service.confirmProfileUpdate(proposal, false)).resolves.toEqual({
      applied: false,
      error: null,
    });
    expect(repository.updateProfileField).not.toHaveBeenCalled();

    await expect(service.confirmProfileUpdate(proposal, true)).resolves.toEqual({
      applied: true,
      error: null,
    });
    expect(repository.updateProfileField).toHaveBeenCalledWith("display_name", "Awa", "user-1");
  });

  it("does not apply a proposal after the authenticated account changes", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(emptyLoadResult),
      updateProfileField: vi.fn().mockImplementation(
        (_field, _value, expectedUserId) =>
          Promise.resolve({
            error: expectedUserId === "user-2" ? null : new Error("profile.sessionChanged"),
          }),
      ),
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);
    const proposal = service.proposeProfileUpdate(
      "display_name",
      "Awa",
      "Explicitly provided",
      "user-1",
    );

    await expect(service.confirmProfileUpdate(proposal, true)).resolves.toMatchObject({
      applied: false,
      error: expect.any(Error),
    });
    expect(repository.updateProfileField).toHaveBeenCalledWith(
      "display_name",
      "Awa",
      "user-1",
    );
  });

  it("supports proposals from trusted services as well as Vita", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(emptyLoadResult),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    expect(
      service.proposeProfileUpdate("handle", "awa", "Explicitly provided", "user-1", "service"),
    ).toEqual({
      field: "handle",
      value: "awa",
      source: "service",
      ownerId: "user-1",
      explanation: "Explicitly provided",
    });
  });

  it("forwards field updates without depending on a persistence implementation", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(emptyLoadResult),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.updateProfileField("handle", null)).resolves.toEqual({
      error: null,
    });
    expect(repository.updateProfileField).toHaveBeenCalledWith("handle", null);
  });
  it("validates biography length before persistence", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue(emptyLoadResult),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.updateProfileField("bio", "  Awa  ")).resolves.toEqual({ error: null });
    await expect(service.updateProfileField("bio", "x".repeat(501))).resolves.toMatchObject({
      error: expect.any(Error),
    });
    expect(repository.updateProfileField).toHaveBeenCalledOnce();
    expect(repository.updateProfileField).toHaveBeenCalledWith("bio", "Awa", undefined);
  });

  it("requires an explicit display name only when enabling public visibility", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue({
        ...emptyLoadResult,
        profile: {
          display_name: "",
          handle: null,
          locale: "fr",
          bio: "",
          public_profile_id: "public-1",
          public_profile_enabled: false,
        },
      }),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.updateProfileVisibility(true, "user-1")).resolves.toMatchObject({
      error: expect.any(Error),
    });
    expect(repository.updateProfileVisibility).not.toHaveBeenCalled();
  });

  it("persists public visibility after validating the current profile owner", async () => {
    const repository: ProfileRepository = {
      loadCurrentProfile: vi.fn().mockResolvedValue({
        ...emptyLoadResult,
        profile: {
          display_name: "Awa",
          handle: null,
          locale: "fr",
          bio: "",
          public_profile_id: "public-1",
          public_profile_enabled: false,
        },
      }),
      updateProfileField: vi.fn().mockResolvedValue({ error: null }),
      loadPublicProfilePreview: vi.fn().mockResolvedValue({ profile: null, error: null }),
      updateProfileVisibility: vi.fn().mockResolvedValue({ error: null }),
    };
    const service = createProfileService(repository);

    await expect(service.updateProfileVisibility(true, "user-1")).resolves.toEqual({ error: null });
    expect(repository.updateProfileVisibility).toHaveBeenCalledWith(true, "user-1");
  });

});
