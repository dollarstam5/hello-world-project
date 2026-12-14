// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import { searchScanPublicPlaces } from "@/domains/scan/api/scan-places.server";

describe("Geoapify public place search", () => {
  beforeEach(() => {
    vi.stubEnv("GEOAPIFY_API_KEY", "geoapify_test_key_123456789");
  });

  it("does not contact Geoapify when the server key is missing", async () => {
    vi.stubEnv("GEOAPIFY_API_KEY", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(searchScanPublicPlaces("bibliothèque", "fr")).rejects.toThrow(
      "La recherche de lieux est momentanément indisponible.",
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns normalized named amenities without exposing the provider payload", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          features: [
            {
              properties: {
                place_id: "place-1",
                result_type: "amenity",
                name: "Bibliothèque municipale",
                formatted: "Bibliothèque municipale, Bonanjo, Douala, Cameroon",
                lat: 4.0511,
                lon: 9.7679,
              },
            },
            {
              properties: {
                place_id: "street-1",
                result_type: "street",
                name: "Rue Example",
                formatted: "Rue Example, Douala, Cameroon",
                lat: 4.05,
                lon: 9.76,
              },
            },
          ],
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await searchScanPublicPlaces("bibliothèque", "fr");

    expect(result).toEqual([
      {
        id: "place-1",
        name: "Bibliothèque municipale",
        address: "Bibliothèque municipale, Bonanjo, Douala, Cameroon",
        latitude: 4.0511,
        longitude: 9.7679,
      },
    ]);
    const requestedUrl = new URL(fetchMock.mock.calls[0][0] as string);
    expect(requestedUrl.origin).toBe("https://api.geoapify.com");
    expect(requestedUrl.pathname).toBe("/v1/geocode/search");
    expect(requestedUrl.searchParams.get("type")).toBe("amenity");
    expect(requestedUrl.searchParams.get("limit")).toBe("5");
    expect(requestedUrl.searchParams.get("lang")).toBe("fr");
    expect(requestedUrl.searchParams.get("apiKey")).toBe("geoapify_test_key_123456789");
    expect(result[0]).not.toHaveProperty("place_id");
    expect(result[0]).not.toHaveProperty("result_type");
  });

  it("rejects too-short queries before contacting the provider", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(searchScanPublicPlaces("ab", "fr")).rejects.toThrow(
      "Saisissez au moins 3 caractères pour rechercher un lieu.",
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns a safe error when the provider is unavailable", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("provider error", { status: 503 })),
    );

    await expect(searchScanPublicPlaces("mairie", "fr")).rejects.toThrow(
      "Impossible de rechercher des lieux pour le moment.",
    );
  });
});
