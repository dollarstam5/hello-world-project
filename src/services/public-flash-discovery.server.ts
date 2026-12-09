import { createClient } from "@supabase/supabase-js";
import type { PublicProfilePreview, ScanQuery, ScanResult } from "@eco/core-contracts";
import type { Database } from "@/integrations/supabase/types";
import { getPublicServerEnvironment } from "@/config/env.server";
import { callAppRpc } from "@/lib/api/rpc.server";

interface ScanRow {
  id: string;
  kind: string;
  category: string;
  title: string;
  time_slot: string;
  area_label: string;
  distance_km: number;
  created_at: number;
  expires_at: number;
  matched_strict_filters?: string[] | null;
  matched_preference_filters?: string[] | null;
  author_preview?: {
    public_profile_id: string;
    display_name: string;
    area_label: string;
    summary: string;
    category: string;
  } | null;
}

/** Neutral shared service for public Flash discovery; owned by neither engine. */
export async function discoverPublicFlashes(query: ScanQuery): Promise<ScanResult[]> {
  const { supabaseUrl, supabasePublishableKey } = getPublicServerEnvironment();
  const client = createClient<Database>(supabaseUrl, supabasePublishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const rows = await callAppRpc<ScanRow[]>(client, "scan_public_flashes", {
    p_text: query.text,
    p_category: query.category,
    p_latitude: query.latitude,
    p_longitude: query.longitude,
    p_radius_km: query.radiusKm,
    p_max_distance_km: query.maxDistanceKm ?? null,
    p_limit: query.limit,
    p_strict_filters: (query.filters ?? [])
      .filter((filter) => filter.mode === "strict")
      .map((filter) => filter.value),
    p_preference_filters: (query.filters ?? [])
      .filter((filter) => filter.mode === "preference")
      .map((filter) => filter.value),
  });

  return (rows ?? []).map((row) => ({
    id: row.id,
    kind: row.kind as ScanResult["kind"],
    category: row.category as ScanResult["category"],
    title: row.title,
    timeSlot: row.time_slot as ScanResult["timeSlot"],
    areaLabel: row.area_label,
    distanceKm: row.distance_km,
    createdAt: row.created_at,
    expiresAt: row.expires_at,
    evidence: {
      needMatch: "unknown" as const,
      confirmedRequiredCriteria: row.matched_strict_filters ?? [],
      refutedRequiredCriteria: [],
      unknownRequiredCriteria: [],
      matchedPreferences: row.matched_preference_filters ?? [],
    },
    ...(row.author_preview
      ? {
          authorPreview: {
            publicProfileId: row.author_preview.public_profile_id,
            displayName: row.author_preview.display_name,
            avatarUrl: null,
            areaLabel: row.author_preview.area_label,
            summary: row.author_preview.summary,
            category: row.author_preview.category as PublicProfilePreview["category"],
          },
        }
      : {}),
  }));
}
