import "fake-indexeddb/auto";
import Dexie from "dexie";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  applyPullPage,
  applyRemoteRecords,
  closeLocalDatabase,
  configureLocalDatabase,
  countPending,
  dropAccepted,
  flashesRepository,
  getDb,
  markAttemptFailed,
  quarantineExhausted,
  quarantineRejected,
  readCursors,
  readPending,
  writeCursor,
  waitForAcceptedMutation,
} from "@eco/core-db";
import { asId, SYNCED_TABLES } from "@eco/core-contracts";
import type { PullResult, PushResult } from "@eco/core-contracts";
import { createSyncEngine } from "@eco/core-sync";

const scope = {
  ownerId: "offline-e2e-user",
  databaseName: "vitala:test:offline-persistence-reconnect",
};

beforeEach(() => {
  configureLocalDatabase(scope);
});

afterEach(async () => {
  closeLocalDatabase();
  await Dexie.delete(scope.databaseName);
});

describe("offline persistence and reconnect", () => {
  it("does not treat a quarantined Flash draft create as server-confirmed", async () => {
    const flashId = "00000000-0000-4000-8000-000000000102";
    await flashesRepository.create({
      id: flashId,
      authorId: asId<"UserId">(scope.ownerId),
      title: "Brouillon refusé",
      body: "Contenu de test",
      status: "draft",
      kind: "need",
      category: "education",
      timeSlot: "today",
      expiresAt: Date.now() + 60 * 60 * 1000,
    });
    const [pending] = await readPending();
    await quarantineRejected([{ id: pending.id, code: "permission_denied", retryable: false }]);

    await expect(
      waitForAcceptedMutation({ table: "flashes", recordId: flashId, kind: "create", timeoutMs: 50 }),
    ).rejects.toThrow("Sync mutation rejected: permission_denied");
  });

  it("keeps a locally-created Flash and its outbox entry across a database restart, then syncs after reconnect", async () => {
    const flashId = "00000000-0000-4000-8000-000000000101";
    const flash = await flashesRepository.create({
      id: flashId,
      authorId: asId<"UserId">(scope.ownerId),
      title: "Besoin de fournitures scolaires",
      body: "Besoin de fournitures scolaires",
      status: "draft",
      kind: "need",
      category: "education",
      timeSlot: "today",
      expiresAt: Date.now() + 60 * 60 * 1000,
    });

    expect(flash.id).toBe(flashId);
    expect(await getDb().flashes.get(flashId)).toMatchObject({
      id: flashId,
      title: "Besoin de fournitures scolaires",
      status: "draft",
    });
    const queuedBeforeRestart = await readPending();
    expect(queuedBeforeRestart).toHaveLength(1);
    expect(queuedBeforeRestart[0]).toMatchObject({
      ownerId: scope.ownerId,
      table: "flashes",
      recordId: flashId,
      kind: "create",
    });

    // Simulate the page/worker being closed and the application opened again.
    closeLocalDatabase();
    configureLocalDatabase(scope);

    expect(await getDb().flashes.get(flashId)).toMatchObject({
      id: flashId,
      title: "Besoin de fournitures scolaires",
      status: "draft",
    });
    expect(await readPending()).toEqual(queuedBeforeRestart);

    let online = false;
    const pushed: string[][] = [];
    const transport = {
      push: async (request: { entries: Array<{ id: string }> }): Promise<PushResult> => {
        pushed.push(request.entries.map((entry) => entry.id));
        return {
          accepted: request.entries.map((entry) => entry.id),
          rejected: [],
          records: [],
        };
      },
      pull: async (): Promise<PullResult> => ({
        records: [],
        cursors: SYNCED_TABLES.map((table) => ({ table, revision: 0 })),
        hasMore: false,
      }),
    };

    const engine = createSyncEngine({
      store: {
        readCursors,
        writeCursor,
        applyRemoteRecords,
        applyPullPage,
        readPending,
        dropAccepted,
        markAttemptFailed,
        quarantineRejected,
        quarantineExhausted,
        countPending,
      },
      transport,
      onState: () => undefined,
      isOnline: () => online,
    });

    await engine.syncNow();
    expect(pushed).toHaveLength(0);
    expect(await countPending()).toBe(1);

    // The same durable outbox is sent once the connection is restored.
    online = true;
    await engine.syncNow();

    expect(pushed).toEqual([[queuedBeforeRestart[0].id]]);
    expect(await countPending()).toBe(0);
    await expect(waitForAcceptedMutation({ table: "flashes", recordId: flashId, kind: "create" }))
      .resolves.toMatchObject({ table: "flashes", recordId: flashId, kind: "create" });
    expect(await getDb().flashes.get(flashId)).toMatchObject({
      id: flashId,
      title: "Besoin de fournitures scolaires",
    });
    expect(engine.getState().phase).toBe("idle");
  });
});
