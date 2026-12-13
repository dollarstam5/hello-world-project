import type {
  FlashCategory,
  FlashKind,
  FlashRecord,
  FlashScope,
  FlashTimeSlot,
  FlashUrgency,
  UserId,
} from "@eco/core-contracts";
import { newId } from "@eco/core-contracts";
import { commandFlash, publishFlash as publishFlashCommand } from "./api/flash.functions";
import { isFlashVisible } from "@eco/core-logic";
import {
  flashesRepository,
  flashesLifecycleRepository,
  useLocalQuery,
  waitForAcceptedMutation,
  requestSyncNow,
} from "@/platform/offline";

/**
 * Flash data access. Draft editing is local-first. Lifecycle transitions that
 * affect community visibility are confirmed by the server before local state changes.
 */

export function useLiveFlashes(now = Date.now()) {
  return useLocalQuery<FlashRecord[]>(async () => {
    const flashes = await flashesRepository.list();
    return flashes.filter((flash) => isFlashVisible(flash, now));
  }, []);
}

export function useFlash(id: string) {
  return useLocalQuery<FlashRecord | undefined>(() => flashesRepository.get(id), [id]);
}

export interface NewFlashInput {
  authorId: UserId;
  title: string;
  body: string;
  kind: FlashKind;
  category: FlashCategory;
  timeSlot: FlashTimeSlot;
  scope?: FlashScope;
  urgency?: FlashUrgency;
  areaLabel?: string;
  expiresAt: number | null;
}

export function createFlash(input: NewFlashInput) {
  return flashesRepository.create({
    id: newId<"FlashId">(),
    authorId: input.authorId,
    title: input.title,
    body: input.body,
    status: "draft",
    kind: input.kind,
    category: input.category,
    timeSlot: input.timeSlot,
    scope: input.scope,
    urgency: input.urgency,
    areaLabel: input.areaLabel,
    expiresAt: input.expiresAt,
  } as never);
}

/** Requests Sync and waits for the server to accept this Flash draft create. */
export async function waitForFlashDraftSync(id: string) {
  requestSyncNow();
  return waitForAcceptedMutation({ table: "flashes", recordId: id, kind: "create" });
}

/** Publish only after the local draft create has a durable server-acceptance receipt. */
export async function publishFlash(
  id: string,
  location: { latitude: number; longitude: number; accuracyMeters: number },
) {
  await waitForFlashDraftSync(id);
  const confirmed = await publishFlashCommand({
    data: { id, ...location },
  });
  if (!confirmed) throw new Error("Flash publication was not confirmed by the server.");
  return flashesLifecycleRepository.applyConfirmedPublish(id);
}

export function updateFlash(id: string, body: string) {
  const value = body.trim();
  if (!value) throw new Error("Flash content cannot be empty.");
  return flashesRepository.update(id, {
    title: value.length > 80 ? `${value.slice(0, 77)}…` : value,
    body: value,
  } as never);
}

export async function archiveFlash(id: string) {
  const confirmed = await commandFlash({ data: { id, status: "archived" } });
  if (!confirmed) throw new Error("Flash archive was not confirmed by the server.");
  return flashesLifecycleRepository.applyConfirmedArchive(id);
}

export function deleteFlash(id: string) {
  return flashesRepository.remove(id);
}
