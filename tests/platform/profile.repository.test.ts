import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  from: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: { getUser: mocks.getUser },
    from: mocks.from,
  },
}));

vi.mock("@/platform/backend/adapters/supabase/public-profile.client", () => ({
  publicProfileSupabase: { from: mocks.from },
}));

import { supabaseProfileRepository } from "@/platform/backend/adapters/supabase/profile.repository";

describe("Supabase profile repository session and identity handling", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns a normal signed-out result when Supabase reports a missing session", async () => {
    mocks.getUser.mockResolvedValue({
      data: { user: null },
      error: { name: "AuthSessionMissingError" },
    });

    await expect(supabaseProfileRepository.loadCurrentProfile()).resolves.toEqual({
      userId: null,
      profile: null,
      identity: null,
      identityError: null,
      error: null,
    });
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it("preserves unexpected authentication errors instead of treating them as signed out", async () => {
    const authError = { name: "AuthRetryableFetchError", message: "Network unavailable" };
    mocks.getUser.mockResolvedValue({
      data: { user: null },
      error: authError,
    });

    await expect(supabaseProfileRepository.loadCurrentProfile()).resolves.toEqual({
      userId: null,
      profile: null,
      identity: null,
      identityError: null,
      error: authError,
    });
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it("refuses a mutation when the active session differs from the expected member", async () => {
    mocks.getUser.mockResolvedValue({
      data: { user: { id: "member-2" } },
      error: null,
    });

    await expect(
      supabaseProfileRepository.updateProfileField("display_name", "Awa", "member-1"),
    ).resolves.toMatchObject({
      error: expect.any(Error),
    });

    expect(mocks.from).not.toHaveBeenCalled();
  });

  it("writes the locale only to the authenticated member profile", async () => {
    const update = vi.fn().mockReturnThis();
    const eq = vi.fn().mockReturnThis();
    const select = vi.fn().mockReturnThis();
    const maybeSingle = vi.fn().mockResolvedValue({ data: { id: "member-1" }, error: null });
    mocks.getUser.mockResolvedValue({
      data: { user: { id: "member-1" } },
      error: null,
    });
    mocks.from.mockReturnValue({ update, eq, select, maybeSingle });

    await expect(
      supabaseProfileRepository.updateProfileField("locale", "en", "member-1"),
    ).resolves.toEqual({
      error: null,
    });

    expect(mocks.from).toHaveBeenCalledWith("profiles");
    expect(update).toHaveBeenCalledWith({ locale: "en" });
    expect(eq).toHaveBeenCalledWith("id", "member-1");
    expect(select).toHaveBeenCalledWith("id");
    expect(maybeSingle).toHaveBeenCalledOnce();
  });

  it("persists an intentionally empty display name without changing protected fields", async () => {
    const update = vi.fn().mockReturnThis();
    const eq = vi.fn().mockReturnThis();
    const select = vi.fn().mockReturnThis();
    const maybeSingle = vi.fn().mockResolvedValue({ data: { id: "member-1" }, error: null });
    mocks.getUser.mockResolvedValue({
      data: { user: { id: "member-1" } },
      error: null,
    });
    mocks.from.mockReturnValue({ update, eq, select, maybeSingle });

    await expect(
      supabaseProfileRepository.updateProfileField("display_name", "", "member-1"),
    ).resolves.toEqual({ error: null });

    expect(mocks.from).toHaveBeenCalledWith("profiles");
    expect(update).toHaveBeenCalledWith({ display_name: "" });
    expect(eq).toHaveBeenCalledWith("id", "member-1");
    expect(select).toHaveBeenCalledWith("id");
  });

  it("reads only the signed-in member profile and read-only UDI projection", async () => {
    const profile = {
      display_name: "",
      handle: null,
      locale: "fr",
      bio: "",
      public_profile_id: "public-1",
      public_profile_enabled: false,
    };
    const identity = { level: "guest", verified_at: null };
    const profileQuery = {
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({ data: profile, error: null }),
    };
    const identityQuery = {
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({ data: identity, error: null }),
    };
    mocks.getUser.mockResolvedValue({
      data: { user: { id: "member-1" } },
      error: null,
    });
    mocks.from.mockImplementation((table: string) =>
      table === "profiles" ? profileQuery : identityQuery,
    );

    await expect(supabaseProfileRepository.loadCurrentProfile()).resolves.toEqual({
      userId: "member-1",
      profile,
      identity,
      identityError: null,
      error: null,
    });

    expect(mocks.from).toHaveBeenCalledWith("profiles");
    expect(mocks.from).toHaveBeenCalledWith("udi");
    expect(profileQuery.eq).toHaveBeenCalledWith("id", "member-1");
    expect(identityQuery.eq).toHaveBeenCalledWith("user_id", "member-1");
  });
  it("updates public visibility only for the authenticated owner", async () => {
    const update = vi.fn().mockReturnThis();
    const eq = vi.fn().mockReturnThis();
    const select = vi.fn().mockReturnThis();
    const maybeSingle = vi.fn().mockResolvedValue({ data: { id: "member-1" }, error: null });
    mocks.getUser.mockResolvedValue({ data: { user: { id: "member-1" } }, error: null });
    mocks.from.mockReturnValue({ update, eq, select, maybeSingle });

    await expect(
      supabaseProfileRepository.updateProfileVisibility(true, "member-1"),
    ).resolves.toEqual({
      error: null,
    });
    expect(update).toHaveBeenCalledWith({ public_profile_enabled: true });
    expect(eq).toHaveBeenCalledWith("id", "member-1");
    expect(select).toHaveBeenCalledWith("id");
  });

  it("loads only the public profile preview allowlist by opaque public ID", async () => {
    const profile = { public_profile_id: "public-1", display_name: "Awa", bio: "Hello" };
    const query = {
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({ data: profile, error: null }),
    };
    mocks.from.mockReturnValue(query);

    await expect(supabaseProfileRepository.loadPublicProfilePreview("public-1")).resolves.toEqual({
      profile,
      error: null,
    });
    expect(mocks.from).toHaveBeenCalledWith("profiles");
    expect(query.select).toHaveBeenCalledWith("public_profile_id,display_name,bio");
    expect(query.eq).toHaveBeenCalledWith("public_profile_id", "public-1");
    expect(mocks.getUser).not.toHaveBeenCalled();
  });

});
