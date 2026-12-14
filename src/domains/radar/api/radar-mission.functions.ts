import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const missionIdSchema = z.string().uuid();

const discoverSchema = z
  .object({
    query: z.string().trim().max(120).nullable().optional(),
    limit: z.number().int().min(1).max(50).optional(),
  })
  .strict();

/** Explicit public Mission discovery. The database RPC authorizes before title matching. */
export const discoverRadarPublicMissions = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(discoverSchema)
  .handler(async ({ data, context }) => {
    const { discoverPublicMissions } = await import(
      "@/services/public-mission-discovery.server"
    );
    return discoverPublicMissions(context.supabase as never, data);
  });

/** Revalidates that a result is still public, open, unassigned and unexpired. */
export const getRadarPublicMission = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(missionIdSchema)
  .handler(async ({ data, context }) => {
    const { getPublicMission } = await import(
      "@/services/public-mission-discovery.server"
    );
    return getPublicMission(context.supabase as never, data);
  });

/** Publication is a distinct author action; creating/opening a Mission does not publish it. */
export const publishMissionToRadar = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(missionIdSchema)
  .handler(async ({ data, context }) => {
    const { publishMissionForRadar } = await import(
      "@/services/public-mission-discovery.server"
    );
    await publishMissionForRadar(context.supabase as never, data);
    return { published: true };
  });

export const revokeMissionFromRadar = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(missionIdSchema)
  .handler(async ({ data, context }) => {
    const { revokeMissionRadarPublication } = await import(
      "@/services/public-mission-discovery.server"
    );
    await revokeMissionRadarPublication(context.supabase as never, data);
    return { published: false };
  });
