import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const searchPlacesInput = z
  .object({
    query: z.string().trim().min(3).max(100),
    locale: z.enum(["fr", "en"]),
  })
  .strict();

/** Public, bounded text search for named points of interest. */
export const searchScanPlaces = createServerFn({ method: "POST" })
  .validator(searchPlacesInput)
  .handler(async ({ data }) => {
    const { searchScanPublicPlaces } = await import("./scan-places.server");
    return searchScanPublicPlaces(data.query, data.locale);
  });
