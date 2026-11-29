import type { RadarDraftInput, RadarRecord } from "@eco/core-contracts";
import { radarDraftSchema, validateRadarDraftPatch } from "./model/radar.schema";
import { radarsRepository, useLocalQuery } from "@/platform/offline";

export function useMyRadars(ownerId: string | null | undefined) {
  return useLocalQuery<RadarRecord[] | null>(async () => {
    if (!ownerId) return null;
    const records = await radarsRepository.list();
    return records.filter((record) => record.ownerId === ownerId && record.deletedAt === null);
  }, [ownerId]);
}

export function createRadarDraft(input: RadarDraftInput) {
  const valid = radarDraftSchema.parse(input);
  return radarsRepository.create(valid);
}

export async function editRadarDraft(id: string, patch: Partial<RadarDraftInput>) {
  const current = await radarsRepository.get(id);
  if (!current) {
    throw new Error("Radar draft not found.");
  }

  const currentDraft: RadarDraftInput = {
    title: current.title,
    query: current.query,
    category: current.category,
    areaLabel: current.areaLabel,
    radiusKm: current.radiusKm,
    startsAt: current.startsAt,
    expiresAt: current.expiresAt,
  };
  const validated = validateRadarDraftPatch(currentDraft, patch);
  return radarsRepository.editDraft(id, validated);
}

export function activateRadar(id: string) {
  return radarsRepository.activate(id);
}

export function pauseRadar(id: string) {
  return radarsRepository.pause(id);
}

export function resumeRadar(id: string) {
  return radarsRepository.resume(id);
}

export function cancelRadar(id: string) {
  return radarsRepository.cancel(id);
}
