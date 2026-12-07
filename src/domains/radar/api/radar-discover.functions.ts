import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { FLASH_CATEGORIES } from "@eco/core-contracts";
import type { ScanResult } from "@eco/core-contracts";
import { discoverPublicFlashes } from "@/services/public-flash-discovery.server";

const publicRadarScanSchema = z
  .object({
    text: z.string().trim().min(1).max(160),
    category: z.enum(FLASH_CATEGORIES).nullable(),
    latitude: z.number().finite().min(-90).max(90),
    longitude: z.number().finite().min(-180).max(180),
    radiusKm: z.number().finite().min(1).max(50),
  })
  .strict();

/** Explicit user-triggered Radar read over Scan's already-authorized public Flash projection. */
export const discoverRadarPublicFlashes = createServerFn({ method: "POST" })
  .validator(publicRadarScanSchema)
  .handler(async ({ data }): Promise<ScanResult[]> => {
    // Delegate to Scan's public RPC boundary; never query private Flash/Mission tables.
    return discoverPublicFlashes({ ...data, limit: 30 });
  });
