import "fake-indexeddb/auto";
import Dexie from "dexie";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { closeLocalDatabase, configureLocalDatabase } from "@eco/core-db";
import {
  addScanHistory,
  clearLegacyScanHistory,
  clearScanHistory,
  readScanHistory,
  deleteScanHistoryEntry,
} from "@/domains/scan/services/scan-history.service";

const scope = {
  ownerId: "scan-history-test-user",
  databaseName: "vitala:test:scan-history",
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  configureLocalDatabase(scope);
  localStorage.clear();
});

afterEach(async () => {
  vi.useRealTimers();
  closeLocalDatabase();
  await Dexie.delete(scope.databaseName);
});

const sample = (queryText = "pharmacie") => ({
  resultCount: 3,
  queryText,
  category: "health",
  radiusKm: 1,
  locationMode: "gps" as const,
});

describe("local Dexie Scan history", () => {
  it("persists full replayable criteria locally without precise GPS coordinates", async () => {
    vi.setSystemTime(new Date("2026-12-13T10:00:00.000Z"));
    const entry = await addScanHistory(sample());
    const persisted = await readScanHistory();

    expect(persisted).toHaveLength(1);
    expect(persisted[0]).toMatchObject({
      id: entry.id,
      queryText: "pharmacie",
      resultCount: 3,
      radiusKm: 1,
      expiresAt: entry.searchedAt + 3 * 24 * 60 * 60 * 1000,
    });
    expect(JSON.stringify(persisted)).not.toMatch(/latitude|longitude|coordinates/i);
  });

  it("retains at most fifty newest entries", async () => {
    for (let i = 0; i < 55; i += 1) {
      vi.setSystemTime(new Date(1_800_000_000_000 + i));
      await addScanHistory(sample(`query-${i}`));
    }
    const entries = await readScanHistory();
    expect(entries).toHaveLength(50);
    expect(entries[0].queryText).toBe("query-54");
    expect(entries.at(-1)?.queryText).toBe("query-5");
  });

  it("automatically purges entries after three days", async () => {
    vi.setSystemTime(new Date("2026-12-01T10:00:00.000Z"));
    await addScanHistory(sample());
    vi.setSystemTime(new Date("2026-12-04T10:00:01.000Z"));
    expect(await readScanHistory()).toEqual([]);
  });

  it("supports deleting one record and clearing all local history", async () => {
    const first = await addScanHistory(sample("first"));
    await addScanHistory(sample("second"));
    await deleteScanHistoryEntry(first.id);
    expect((await readScanHistory()).map((entry) => entry.queryText)).toEqual(["second"]);
    await clearScanHistory();
    expect(await readScanHistory()).toEqual([]);
  });

  it("clears the legacy localStorage key during migration cleanup", () => {
    localStorage.setItem("vitalis.scan.history.v1", "legacy");
    clearLegacyScanHistory();
    expect(localStorage.getItem("vitalis.scan.history.v1")).toBeNull();
  });
});
