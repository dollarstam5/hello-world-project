import { getGeoapifyApiKey } from "@/config/env.server";
import { createRateLimiter } from "@/lib/api/rate-limit.server";
import type { ScanPublicPlaceSuggestion } from "../model/scan-public-place";

type GeoapifySearchResponse = {
  features?: Array<{
    properties?: {
      place_id?: string;
      name?: string;
      formatted?: string;
      address_line1?: string;
      address_line2?: string;
      city?: string;
      state?: string;
      country?: string;
      lat?: number;
      lon?: number;
      result_type?: string;
    };
  }>;
};

const cache = new Map<string, { expiresAt: number; results: ScanPublicPlaceSuggestion[] }>();
const CACHE_TTL_MS = 5 * 60 * 1_000;
const CACHE_MAX_ENTRIES = 100;
// Only calls that reach Geoapify count; cached answers are free.
const allowRequester = createRateLimiter(10, 60_000);
const allowProviderCall = createRateLimiter(60, 60_000);

function clean(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return normalized.length ? normalized : null;
}

function normalize(payload: GeoapifySearchResponse): ScanPublicPlaceSuggestion[] {
  const seen = new Set<string>();
  return (payload.features ?? [])
    .flatMap((feature) => {
      const properties = feature.properties;
      if (!properties || properties.result_type !== "amenity") return [];
      const latitude = properties.lat;
      const longitude = properties.lon;
      if (
        typeof latitude !== "number" ||
        !Number.isFinite(latitude) ||
        latitude < -90 ||
        latitude > 90 ||
        typeof longitude !== "number" ||
        !Number.isFinite(longitude) ||
        longitude < -180 ||
        longitude > 180
      ) {
        return [];
      }
      const id = clean(properties.place_id);
      const address = clean(properties.formatted);
      const name = clean(properties.name) ?? clean(properties.address_line1);
      if (!id || !address || !name || seen.has(id)) return [];
      seen.add(id);
      return [{ id, name, address, latitude, longitude }];
    })
    .slice(0, 5);
}

/** Search named POIs; provider credentials and raw provider payload stay server-side. */
export async function searchScanPublicPlaces(
  query: string,
  locale: "fr" | "en",
  requesterAddress?: string | null,
): Promise<ScanPublicPlaceSuggestion[]> {
  const normalizedQuery = query.trim().replace(/\s+/g, " ");
  if (normalizedQuery.length < 3 || normalizedQuery.length > 100) {
    throw new Error("Saisissez au moins 3 caractères pour rechercher un lieu.");
  }

  const cacheKey = `${locale}:${normalizedQuery.toLocaleLowerCase(locale)}`;
  const cached = cache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.results;
  if (cached) cache.delete(cacheKey);

  const apiKey = getGeoapifyApiKey();
  if (!apiKey) throw new Error("La recherche de lieux est momentanément indisponible.");

  // Without a trusted address, a per-requester bucket would block everyone at once.
  if (
    (requesterAddress && !allowRequester(requesterAddress)) ||
    !allowProviderCall("geoapify")
  ) {
    throw new Error("Trop de recherches. Patientez une minute avant de réessayer.");
  }

  const url = new URL("https://api.geoapify.com/v1/geocode/search");
  url.searchParams.set("text", normalizedQuery);
  url.searchParams.set("type", "amenity");
  url.searchParams.set("limit", "5");
  url.searchParams.set("lang", locale);
  url.searchParams.set("format", "geojson");
  url.searchParams.set("apiKey", apiKey);

  let response: Response;
  try {
    response = await fetch(url, { method: "GET", signal: AbortSignal.timeout(5_000) });
  } catch {
    throw new Error("Le service de recherche de lieux est momentanément indisponible.");
  }
  if (!response.ok) {
    throw new Error("Impossible de rechercher des lieux pour le moment.");
  }

  let payload: GeoapifySearchResponse;
  try {
    payload = (await response.json()) as GeoapifySearchResponse;
  } catch {
    throw new Error("La réponse du service de recherche de lieux est invalide.");
  }

  const results = normalize(payload);
  if (cache.size >= CACHE_MAX_ENTRIES) {
    const oldestKey = cache.keys().next().value;
    if (oldestKey) cache.delete(oldestKey);
  }
  cache.set(cacheKey, { results, expiresAt: Date.now() + CACHE_TTL_MS });
  return results;
}
