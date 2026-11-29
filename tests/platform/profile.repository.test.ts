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

describe("Supabase profile repository", () => {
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

  it("persists the optional biography through the explicitly granted bio column", async () => {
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
      supabaseProfileRepository.updateProfileField(
        "bio",
        "Une biographie facultative",
        "member-1",
      ),
    ).resolves.toEqual({ error: null });

    expect(mocks.from).toHaveBeenCalledWith("profiles");
    expect(update).toHaveBeenCalledWith({ bio: "Une biographie facultative" });
    expect(eq).toHaveBeenCalledWith("id", "member-1");
    expect(select).toHaveBeenCalledWith("id");
    expect(maybeSingle).toHaveBeenCalledOnce();
  });

  it("reports a missing profile row instead of treating a no-op update as success", async () => {
    const update = vi.fn().mockReturnThis();
    const eq = vi.fn().mockReturnThis();
    const select = vi.fn().mockReturnThis();
    const maybeSingle = vi.fn().mockResolvedValue({ data: null, error: null });
    mocks.getUser.mockResolvedValue({
      data: { user: { id: "member-1" } },
      error: null,
    });
    mocks.from.mockReturnValue({ update, eq, select, maybeSingle });

    await expect(
      supabaseProfileRepository.updateProfileField("display_name", "Awa", "member-1"),
    ).resolves.toMatchObject({ error: expect.any(Error) });
  });

  it("reads only the signed-in member profile and read-only UDI projection", async () => {
    const profile = {
      display_name: "",
      handle: null,
      locale: "fr",
      bio: "",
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
});
