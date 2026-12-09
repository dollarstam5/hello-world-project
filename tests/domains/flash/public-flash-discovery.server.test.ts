// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

const callAppRpcMock = vi.hoisted(() => vi.fn());
const createClientMock = vi.hoisted(() => vi.fn(() => ({})));

vi.mock("@supabase/supabase-js", () => ({ createClient: createClientMock }));
vi.mock("@/config/env.server", () => ({
  getPublicServerEnvironment: () => ({
    nodeEnv: "test",
    supabaseUrl: "https://example.supabase.co",
    supabasePublishableKey: "test-publishable-key",
  }),
}));
vi.mock("@/lib/api/rpc.server", () => ({ callAppRpc: callAppRpcMock }));

import type { ScanQuery } from "@eco/core-contracts";
import { discoverPublicFlashes } from "@/services/public-flash-discovery.server";

describe("shared public Flash discovery service", () => {
  beforeEach(() => {
    callAppRpcMock.mockReset();
    createClientMock.mockClear();
  });

  const query: ScanQuery = {
    text: "aide au déménagement",
    category: null,
    latitude: 4.0511,
    longitude: 9.7679,
    radiusKm: 5,
    maxDistanceKm: 2,
    limit: 20,
    filters: [
      { id: "required-1", value: "disponible maintenant", mode: "strict", confirmedByUser: true },
      { id: "location", value: "Bonapriso", mode: "preference", confirmedByUser: true },
    ],
  };

  it("sends validated spatial and filter criteria to the public discovery RPC", async () => {
    callAppRpcMock.mockResolvedValue([]);
    await discoverPublicFlashes(query);

    expect(createClientMock).toHaveBeenCalledWith(
      "https://example.supabase.co",
      "test-publishable-key",
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
    expect(callAppRpcMock).toHaveBeenCalledWith(expect.anything(), "scan_public_flashes", {
      p_text: query.text,
      p_category: null,
      p_latitude: 4.0511,
      p_longitude: 9.7679,
      p_radius_km: 5,
      p_max_distance_km: 2,
      p_limit: 20,
      p_strict_filters: ["disponible maintenant"],
      p_preference_filters: ["Bonapriso"],
    });
  });

  it("maps public rows to the Scan result contract without exposing private location fields", async () => {
    callAppRpcMock.mockResolvedValue([
      {
        id: "flash-1",
        kind: "offer",
        category: "other",
        title: "Aide au déménagement",
        time_slot: "today",
        area_label: "Bonapriso",
        distance_km: 1.25,
        created_at: 1_700_000_000,
        expires_at: 1_700_086_400,
        matched_strict_filters: ["disponible maintenant"],
        matched_preference_filters: ["Bonapriso"],
        author_preview: {
          public_profile_id: "public-1",
          display_name: "Auteur public",
          area_label: "Bonapriso",
          summary: "Aide locale",
          category: "other",
        },
        latitude: 4.05,
        longitude: 9.76,
      },
    ]);

    const [result] = await discoverPublicFlashes(query);
    expect(result).toEqual({
      id: "flash-1",
      kind: "offer",
      category: "other",
      title: "Aide au déménagement",
      timeSlot: "today",
      areaLabel: "Bonapriso",
      distanceKm: 1.25,
      createdAt: 1_700_000_000,
      expiresAt: 1_700_086_400,
      evidence: {
        needMatch: "unknown",
        confirmedRequiredCriteria: ["disponible maintenant"],
        refutedRequiredCriteria: [],
        unknownRequiredCriteria: [],
        matchedPreferences: ["Bonapriso"],
      },
      authorPreview: {
        publicProfileId: "public-1",
        displayName: "Auteur public",
        avatarUrl: null,
        areaLabel: "Bonapriso",
        summary: "Aide locale",
        category: "other",
      },
    });
    expect(result).not.toHaveProperty("latitude");
    expect(result).not.toHaveProperty("longitude");
  });

  it("keeps semantic need matching unknown when the public Flash projection cannot prove it", async () => {
    callAppRpcMock.mockResolvedValue([
      {
        id: "flash-2",
        kind: "offer",
        category: "other",
        title: "Mécanicien",
        time_slot: "today",
        area_label: "Douala",
        distance_km: 0.8,
        created_at: 1_700_000_000,
        expires_at: 1_700_086_400,
      },
    ]);

    const [result] = await discoverPublicFlashes(query);
    expect(result.evidence).toMatchObject({
      needMatch: "unknown",
      confirmedRequiredCriteria: [],
      matchedPreferences: [],
    });
  });

  it("passes a missing maximum distance as null and returns an empty list for an empty source", async () => {
    callAppRpcMock.mockResolvedValue(null);
    const { maxDistanceKm: _ignored, ...withoutMaxDistance } = query;

    await expect(discoverPublicFlashes(withoutMaxDistance)).resolves.toEqual([]);
    expect(callAppRpcMock.mock.calls[0][2]).toMatchObject({ p_max_distance_km: null });
  });

  it("propagates discovery RPC errors instead of converting them into empty results", async () => {
    callAppRpcMock.mockRejectedValue(new Error("database unavailable"));
    await expect(discoverPublicFlashes(query)).rejects.toThrow("database unavailable");
  });
});
