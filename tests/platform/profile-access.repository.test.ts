import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  rpc: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: { getUser: mocks.getUser },
    rpc: mocks.rpc,
  },
}));

import { supabaseProfileAccessRepository } from "@/platform/backend/adapters/supabase/profile-access.repository";

describe("Supabase profile access repository", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getUser.mockResolvedValue({
      data: { user: { id: "signed-in-member" } },
      error: null,
    });
  });

  it("creates a request by opaque profile reference and returns only safe request fields", async () => {
    const request = {
      id: "request-1",
      engine: "flash",
      status: "pending",
      created_at: "2026-11-28T10:00:00Z",
      updated_at: "2026-11-28T10:00:00Z",
      responded_at: null,
    };
    mocks.rpc.mockResolvedValue({ data: [request], error: null });

    await expect(
      supabaseProfileAccessRepository.requestAccess("opaque-profile-ref", "flash"),
    ).resolves.toEqual({ request, error: null });

    expect(mocks.rpc).toHaveBeenCalledWith("request_engine_profile_access", {
      p_profile_ref: "opaque-profile-ref",
      p_engine: "flash",
    });
  });

  it("loads incoming requests with a limited requester display name", async () => {
    const requests = [
      {
        id: "request-1",
        requester_display_name: "Awa",
        engine: "scan",
        status: "pending",
        created_at: "2026-11-28T10:00:00Z",
        updated_at: "2026-11-28T10:00:00Z",
        responded_at: null,
      },
    ];
    mocks.rpc.mockResolvedValue({ data: requests, error: null });

    await expect(supabaseProfileAccessRepository.listIncoming()).resolves.toEqual({
      requests,
      error: null,
    });
    expect(mocks.rpc).toHaveBeenCalledWith("list_incoming_profile_access_requests");
  });

  it("uses the owner-only response and revocation RPCs", async () => {
    mocks.rpc.mockResolvedValue({ data: true, error: null });

    await expect(
      supabaseProfileAccessRepository.respond("request-1", "approved"),
    ).resolves.toEqual({ error: null });
    await expect(supabaseProfileAccessRepository.revoke("request-1")).resolves.toEqual({
      error: null,
    });

    expect(mocks.rpc).toHaveBeenNthCalledWith(1, "respond_engine_profile_access", {
      p_request_id: "request-1",
      p_decision: "approved",
    });
    expect(mocks.rpc).toHaveBeenNthCalledWith(2, "revoke_engine_profile_access", {
      p_request_id: "request-1",
    });
  });

  it("loads the full profile only through the engine-specific consent RPC", async () => {
    const profile = {
      display_name: "Awa",
      handle: "awa",
      bio: "A short biography",
      locale: "fr",
    };
    mocks.rpc.mockResolvedValue({ data: [profile], error: null });

    await expect(
      supabaseProfileAccessRepository.loadFullProfile("opaque-profile-ref", "radar"),
    ).resolves.toEqual({ profile, error: null });

    expect(mocks.rpc).toHaveBeenCalledWith("get_engine_profile_full", {
      p_profile_ref: "opaque-profile-ref",
      p_engine: "radar",
    });
  });

  it("fails closed when no authenticated session exists", async () => {
    mocks.getUser.mockResolvedValue({
      data: { user: null },
      error: null,
    });

    await expect(
      supabaseProfileAccessRepository.loadFullProfile("opaque-profile-ref", "flash"),
    ).resolves.toMatchObject({ profile: null, error: expect.any(Error) });
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
});
