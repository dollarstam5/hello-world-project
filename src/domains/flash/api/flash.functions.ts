import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { ScanResult } from "@eco/core-contracts";
import { FLASH_CATEGORIES } from "@eco/core-contracts";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const publishFlashSchema = z
  .object({
    id: z.string().uuid(),
    latitude: z.number().finite().min(-90).max(90),
    longitude: z.number().finite().min(-180).max(180),
    accuracyMeters: z.number().finite().min(0).max(5000),
  })
  .strict();

const nearbyFeedSchema = z
  .object({
    text: z.string().trim().min(0).max(120),
    category: z.enum(FLASH_CATEGORIES).nullable(),
    latitude: z.number().finite().min(-90).max(90),
    longitude: z.number().finite().min(-180).max(180),
    radiusKm: z.number().finite().min(1).max(50),
    limit: z.number().int().min(1).max(50),
  })
  .strict();

/** Flash-owned endpoint for its own feed; no Scan API dependency. */
export const nearbyFlashFeed = createServerFn({ method: "POST" })
  .validator(nearbyFeedSchema)
  .handler(async ({ data }): Promise<ScanResult[]> =>
    (await import("./flash.server")).fetchNearbyFlashFeed(data),
  );

export const commandFlash = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(
    z
      .object({
        id: z.string().uuid(),
        // Publication is deliberately unavailable; only the archive command is supported.
        status: z.literal("archived"),
      })
      .strict(),
  )
  .handler(async ({ data, context }) =>
    (await import("./flash.server")).transitionFlash(context.supabase, data.id, data.status),
  );


/** Publishes only a server-accepted draft; SQL commits visibility and private GPS atomically. */
export const publishFlash = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(publishFlashSchema)
  .handler(async ({ data, context }) =>
    (await import("./flash.server")).publishFlashRecord(context.supabase, data),
  );
