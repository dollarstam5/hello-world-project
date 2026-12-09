import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { ScanResult } from "@eco/core-contracts";
import { FLASH_CATEGORIES } from "@eco/core-contracts";

const scanQuerySchema = z
  .object({
    text: z.string().trim().min(0).max(120),
    category: z.enum(FLASH_CATEGORIES).nullable(),
    latitude: z.number().finite().min(-90).max(90),
    longitude: z.number().finite().min(-180).max(180),
    radiusKm: z.number().finite().min(1).max(50),
    maxDistanceKm: z.number().finite().positive().max(50).nullable().optional(),
    limit: z.number().int().min(1).max(50),
    filters: z
      .array(
        z
          .object({
            id: z
              .string()
              .regex(
                /^(?:location|time|distance|quantity|task|object|work_type|help_task|repair_target|required-[1-9]\d*)$/,
              ),
            value: z.string().trim().min(1).max(120),
            mode: z.enum(["strict", "preference"]),
            confirmedByUser: z.literal(true),
          })
          .strict(),
      )
      .max(12)
      .default([]),
  })
  .strict()
  .superRefine((query, context) => {
    const ids = new Set<string>();
    for (const filter of query.filters) {
      if (ids.has(filter.id)) {
        context.addIssue({
          code: "custom",
          message: "Duplicate Scan filter id.",
          path: ["filters"],
        });
      }
      ids.add(filter.id);
      const isRequired = filter.id.startsWith("required-");
      if (
        (isRequired && filter.mode !== "strict") ||
        (!isRequired && filter.mode !== "preference")
      ) {
        context.addIssue({
          code: "custom",
          message: "Scan filter mode does not match its source.",
          path: ["filters"],
        });
      }
    }
  });

/** Public proximity search; no account required, no private data returned. */
export const scanNearby = createServerFn({ method: "POST" })
  .validator(scanQuerySchema)
  .handler(async ({ data }): Promise<ScanResult[]> =>
    (await import("./scan.server")).scanPublicFlashes(data),
  );
