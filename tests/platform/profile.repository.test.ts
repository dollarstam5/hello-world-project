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

import { supabaseProfileRepository } from "@/platform/backend/adapters/supabase/profile.repository";

describe("Supabase profile repository session handling", () => {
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
      error: authError,
    });
    expect(mocks.from).not.toHaveBeenCalled();
  });
});
