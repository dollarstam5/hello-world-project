import { describe, expect, it } from "vitest";
import { validatePushRequest, SYNC_PROTOCOL_VERSION } from "@eco/core-contracts";
import { toRecord, toRow } from "@/lib/sync/mapping";

const uuid = "00000000-0000-4000-8000-000000000301";
const capabilities = [
  {
    key: "quantity",
    kind: "quantity",
    priority: "required",
    confidence: "explicit",
    source: "flash_author",
    dimension: "count",
    unit: "item",
    subject: "school_kit",
    capacity: 20,
  },
  {
    key: "service_area",
    kind: "spatial",
    priority: "preferred",
    confidence: "confirmed",
    source: "flash_author",
    coverage: "radius",
    center: { latitude: 4.05, longitude: 9.7 },
    radiusMeters: 4_000,
  },
];

describe("Flash capability transport mapping", () => {
  it("preserves capability JSON through camelCase and snake_case mapping", () => {
    const row = toRow("flashes", { capabilities });
    expect(row).toEqual({ capabilities });
    expect(toRecord({ id: uuid, capabilities: row.capabilities })).toEqual({
      id: uuid,
      capabilities,
    });
  });

  it("keeps capability fields in a validated Push payload", () => {
    const request = validatePushRequest({
      protocolVersion: SYNC_PROTOCOL_VERSION,
      entries: [
        {
          id: "00000000-0000-4000-8000-000000000302",
          ownerId: "00000000-0000-4000-8000-000000000303",
          table: "flashes",
          recordId: uuid,
          kind: "create",
          patch: {
            title: "Fournitures disponibles",
            body: "Je peux fournir des fournitures",
            kind: "offer",
            category: "education",
            timeSlot: "today",
            expiresAt: 1_900_000_000_000,
            capabilities,
          },
          mutatedAt: 1_700_000_000_000,
          attempts: 0,
          lastAttemptAt: null,
          lastError: null,
        },
      ],
    });

    expect(request.entries[0]?.patch.capabilities).toEqual(capabilities);
  });
});
