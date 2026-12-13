import type { FlashRecord, UserId } from "@eco/core-contracts";
import { asId } from "@eco/core-contracts";
import { stampUpdate } from "@eco/core-logic";
import { createRepository } from "./repository";
import { getDb, requireLocalDataOwnerId } from "./schema";

const base = createRepository<FlashRecord>("flashes");

function actorId(): UserId {
  const owner = requireLocalDataOwnerId();
  if (owner.startsWith("guest:"))
    throw new Error("Authentication is required for Flash lifecycle actions.");
  return asId<"UserId">(owner);
}

async function applyConfirmedArchive(id: string): Promise<FlashRecord> {
  const db = getDb();
  const current = await db.flashes.get(id);
  if (!current || current.deletedAt !== null) throw new Error("Flash not found.");
  if (current.authorId !== actorId()) throw new Error("Only the owner can archive this Flash.");
  if (current.status === "archived") return current;

  // The server command is authoritative. The local row may lag behind Sync,
  // so do not require its status to already be live after server confirmation.
  const next = stampUpdate({ ...current, status: "archived" as const });
  // Supabase has already confirmed the domain transition. Update the local
  // projection without creating a generic Sync status mutation.
  await db.flashes.put(next);
  return next;
}

export const flashesLifecycleRepository = {
  get: base.get,
  list: base.list,
  applyConfirmedArchive,
};
