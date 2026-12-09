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
  it("keeps a locally-created Flash and its outbox entry across a database restart, then syncs after reconnect", async () => {
    const flashId = "00000000-0000-4000-8000-000000000101";
    const capabilities = [
      {
        key: "quantity",
        kind: "quantity" as const,
        priority: "required" as const,
        confidence: "explicit" as const,
        source: "flash_author" as const,
        dimension: "count" as const,
        unit: "carton",
        subject: "school_kit",
        capacity: 12,
      },
    ];
    const flash = await flashesRepository.create({
      id: flashId,
      authorId: asId<"UserId">(scope.ownerId),
      title: "Fournitures scolaires disponibles",
      body: "Je peux fournir des fournitures scolaires",
      status: "draft",
      kind: "offer",
      category: "education",
      timeSlot: "today",
      expiresAt: Date.now() + 60 * 60 * 1000,
      capabilities,
    });

    expect(flash.id).toBe(flashId);
    expect(await getDb().flashes.get(flashId)).toMatchObject({
      id: flashId,
      title: "Fournitures scolaires disponibles",
      status: "draft",
      capabilities,
    });
    const queuedBeforeRestart = await readPending();
    expect(queuedBeforeRestart).toHaveLength(1);
    expect(queuedBeforeRestart[0]).toMatchObject({
      ownerId: scope.ownerId,
      table: "flashes",
      recordId: flashId,
      kind: "create",
      patch: { capabilities },
    });

    // Simulate the page/worker being closed and the application opened again.
    closeLocalDatabase();
    configureLocalDatabase(scope);

    expect(await getDb().flashes.get(flashId)).toMatchObject({
      id: flashId,
      title: "Fournitures scolaires disponibles",
      status: "draft",
      capabilities,
    });
    expect((await readPending())[0]?.patch).toMatchObject({ capabilities });
    expect(await readPending()).toEqual(queuedBeforeRestart);

    let online = false;
    const pushed: Array<Array<{ id: string; patch: Record<string, unknown> }>> = [];
    const transport = {
      push: async (request: { entries: Array<{ id: string; patch: Record<string, unknown> }> }): Promise<PushResult> => {
        pushed.push(request.entries.map((entry) => ({ id: entry.id, patch: entry.patch })));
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

    expect(pushed).toHaveLength(1);
    expect(pushed[0]).toEqual([
      { id: queuedBeforeRestart[0].id, patch: expect.objectContaining({ capabilities }) },
    ]);
    expect(await countPending()).toBe(0);
    expect(await getDb().flashes.get(flashId)).toMatchObject({
      id: flashId,
      title: "Fournitures scolaires disponibles",
      capabilities,
    });
    expect(engine.getState().phase).toBe("idle");
  });
  it("allows an offer author to clear a previously declared capability", async () => {
    const flashId = "00000000-0000-4000-8000-000000000112";
    const capabilities = [
      {
        key: "quantity",
        kind: "quantity" as const,
        priority: "required" as const,
        confidence: "explicit" as const,
        source: "flash_author" as const,
        dimension: "count" as const,
        unit: "item",
        subject: "school_kit",
        capacity: 20,
      },
    ];

    await flashesRepository.create({
      id: flashId,
      authorId: asId<"UserId">(scope.ownerId),
      title: "Fournitures disponibles",
      body: "Je peux fournir des fournitures",
      status: "draft",
      kind: "offer",
      category: "education",
      timeSlot: "today",
      expiresAt: Date.now() + 60 * 60 * 1000,
      capabilities,
    });

    await expect(flashesRepository.update(flashId, { capabilities: null })).resolves.toMatchObject({
      id: flashId,
      capabilities: null,
    });
    expect(await getDb().flashes.get(flashId)).toMatchObject({ capabilities: null });
    expect((await readPending()).some((entry) => entry.patch.capabilities === null)).toBe(true);
  });

  it("persists Flash capabilities locally and keeps them in the durable outbox", async () => {
    const flashId = "00000000-0000-4000-8000-000000000111";
    const capabilities = [
      {
        key: "quantity",
        kind: "quantity" as const,
        priority: "required" as const,
        confidence: "explicit" as const,
        source: "flash_author" as const,
        dimension: "count" as const,
        unit: "item",
        subject: "school_kit",
        capacity: 20,
      },
    ];

    await flashesRepository.create({
      id: flashId,
      authorId: asId<"UserId">(scope.ownerId),
      title: "Fournitures disponibles",
      body: "Je peux fournir des fournitures",
      status: "draft",
      kind: "offer",
      category: "education",
      timeSlot: "today",
      expiresAt: Date.now() + 60 * 60 * 1000,
      capabilities,
    });

    expect(await getDb().flashes.get(flashId)).toMatchObject({ capabilities });
    const pending = await readPending();
    expect(pending).toHaveLength(1);
    expect(pending[0]?.patch).toMatchObject({ capabilities });

    closeLocalDatabase();
    configureLocalDatabase(scope);
    expect(await getDb().flashes.get(flashId)).toMatchObject({ capabilities });
    expect((await readPending())[0]?.patch).toMatchObject({ capabilities });
  });
});
