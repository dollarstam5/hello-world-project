import { z } from "zod";
import type { RadarDraftInput } from "@eco/core-contracts";
import {
  FLASH_CATEGORIES,
  RADAR_MAX_DURATION_DAYS,
  RADAR_MIN_DURATION_DAYS,
  RADAR_RADII_KM,
} from "@eco/core-contracts";

const DAY_MS = 24 * 60 * 60 * 1000;

export const radarDraftSchema = z
  .object({
    title: z.string().trim().min(3).max(160),
    query: z.string().trim().min(3).max(2_000),
    category: z.enum(FLASH_CATEGORIES).nullable(),
    areaLabel: z.string().trim().min(2).max(80).nullable(),
    radiusKm: z.union([
      z.literal(1),
      z.literal(3),
      z.literal(5),
      z.literal(10),
      z.literal(25),
      z.literal(50),
    ]),
    startsAt: z.number().int().nonnegative(),
    expiresAt: z.number().int().positive(),
  })
  .strict()
  .superRefine((value, context) => {
    const duration = value.expiresAt - value.startsAt;
    if (duration < RADAR_MIN_DURATION_DAYS * DAY_MS) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["expiresAt"],
        message: "Radar must last at least 3 days.",
      });
    }
    if (duration > RADAR_MAX_DURATION_DAYS * DAY_MS) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["expiresAt"],
        message: "Radar cannot exceed 90 days.",
      });
    }
  });

/**
 * Revalidates the complete draft after applying an edit. Partial patches alone
 * cannot enforce cross-field invariants such as the allowed lifetime.
 */
export function validateRadarDraftPatch(
  current: RadarDraftInput,
  patch: Partial<RadarDraftInput>,
): RadarDraftInput {
  const safePatch = z.object({
    title: radarDraftSchema.shape.title.optional(),
    query: radarDraftSchema.shape.query.optional(),
    category: radarDraftSchema.shape.category.optional(),
    areaLabel: radarDraftSchema.shape.areaLabel.optional(),
    radiusKm: radarDraftSchema.shape.radiusKm.optional(),
    startsAt: radarDraftSchema.shape.startsAt.optional(),
    expiresAt: radarDraftSchema.shape.expiresAt.optional(),
  }).strict().parse(patch);

  return radarDraftSchema.parse({ ...current, ...safePatch });
}
export const radarCommandSchema = z
  .object({
    radarId: z.string().uuid(),
    action: z.enum(["activate", "pause", "resume", "revalidate", "cancel"]),
  })
  .strict();
