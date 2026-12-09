import { describe, expect, it } from "vitest";
import {
  FLASH_SCOPE_RADIUS_METERS,
  FLASH_SCOPES,
  SYNC_PROTOCOL_VERSION,
  SyncValidationError,
  validatePullRequest,
  validatePullResult,
  validatePushRequest,
  validateSyncEnvelope,
  validateCapabilityAttributes,
  filterClientWritablePatch,
} from "@eco/core-contracts";

const uuid = (n: number) => `00000000-0000-4000-8000-${n.toString().padStart(12, "0")}`;

const mutation = {
  id: uuid(1),
  ownerId: uuid(2),
  table: "flashes",
  recordId: uuid(3),
  kind: "update",
  patch: { title: "updated" },
  mutatedAt: 1,
  attempts: 0,
  lastAttemptAt: null,
  lastError: null,
};

const cursors = [
  "users",
  "udi",
  "flashes",
  "missions",
  "radars",
  "posts",
  "media",
  "notifications",
  "audit",
].map((table) => ({ table, revision: 0 }));

describe("sync protocol validation", () => {
  it("keeps the stable Flash scope identifiers mapped to the approved meter radii", () => {
    expect(FLASH_SCOPES).toEqual(["current_area", "expanded_area", "half_city", "whole_city"]);
    expect(FLASH_SCOPE_RADIUS_METERS).toEqual({
      current_area: 500,
      expanded_area: 2_000,
      half_city: 5_000,
      whole_city: 15_000,
    });
  });

  it("accepts the current strict push contract", () => {
    const result = validatePushRequest({
      protocolVersion: SYNC_PROTOCOL_VERSION,
      entries: [mutation],
    });

    expect(result.entries[0].table).toBe("flashes");
  });

  it("accepts the Flash time, scope and urgency values selected by the composer", () => {
    const result = validatePushRequest({
      protocolVersion: SYNC_PROTOCOL_VERSION,
      entries: [
        {
          ...mutation,
          patch: {
            timeSlot: "tomorrow",
            scope: "half_city",
            urgency: "very_urgent",
          },
        },
      ],
    });

    expect(result.entries[0].patch).toEqual({
      timeSlot: "tomorrow",
      scope: "half_city",
      urgency: "very_urgent",
    });
  });

  it("omits undefined optional fields from Flash create patches while retaining null values", () => {
    const patch = filterClientWritablePatch("flashes", {
      title: "Besoin local",
      body: "Un trajet",
      kind: "need",
      category: "transport",
      timeSlot: "today",
      expiresAt: null,
      scope: undefined,
      urgency: undefined,
      areaLabel: undefined,
    });

    expect(patch).toEqual({
      title: "Besoin local",
      body: "Un trajet",
      kind: "need",
      category: "transport",
      timeSlot: "today",
      expiresAt: null,
    });
    expect(() =>
      validatePushRequest({
        protocolVersion: SYNC_PROTOCOL_VERSION,
        entries: [{ ...mutation, kind: "create", patch }],
      }),
    ).not.toThrow();
  });

  it("creates Flash records without accepting a client-supplied status", () => {
    const created = validatePushRequest({
      protocolVersion: SYNC_PROTOCOL_VERSION,
      entries: [
        {
          ...mutation,
          kind: "create",
          patch: {
            title: "Besoin de transport",
            body: "Un trajet local",
            expiresAt: 1_900_000_000_000,
            kind: "need",
            category: "transport",
            timeSlot: "today",
            scope: "current_area",
            urgency: "today",
            areaLabel: "Akwa",
          },
        },
      ],
    });
    expect(created.entries[0].patch).not.toHaveProperty("status");

    expect(() =>
      validatePushRequest({
        protocolVersion: SYNC_PROTOCOL_VERSION,
        entries: [
          {
            ...mutation,
            kind: "create",
            patch: {
              title: "Publication directe",
              body: "Ne doit pas être visible",
              expiresAt: 1_900_000_000_000,
              kind: "need",
              category: "transport",
              timeSlot: "today",
              scope: "current_area",
              urgency: "today",
              areaLabel: "Akwa",
              status: "live",
            },
          },
        ],
      }),
    ).toThrow(SyncValidationError);

    expect(() =>
      validatePushRequest({
        protocolVersion: SYNC_PROTOCOL_VERSION,
        entries: [{ ...mutation, kind: "update", patch: { status: "archived" } }],
      }),
    ).not.toThrow();
  });

  it("accepts Flash draft creation without optional scope and urgency", () => {
    const created = validatePushRequest({
      protocolVersion: SYNC_PROTOCOL_VERSION,
      entries: [
        {
          ...mutation,
          kind: "create",
          patch: {
            title: "Besoin de transport",
            body: "Un trajet local",
            expiresAt: 1_900_000_000_000,
            kind: "need",
            category: "transport",
            timeSlot: "today",
          },
        },
      ],
    });
    expect(created.entries[0].patch).not.toHaveProperty("scope");
    expect(created.entries[0].patch).not.toHaveProperty("urgency");
  });

  it("accepts Radar draft creation without an area label", () => {
    const created = validatePushRequest({
      protocolVersion: SYNC_PROTOCOL_VERSION,
      entries: [
        {
          ...mutation,
          table: "radars",
          kind: "create",
          patch: {
            title: "Trouver un répétiteur",
            query: "Je cherche un répétiteur de mathématiques",
            category: "education",
            areaLabel: null,
            radiusKm: 10,
            startsAt: 1_700_000_000_000,
            expiresAt: 1_700_000_000_000 + 10 * 24 * 60 * 60 * 1000,
            status: "draft",
          },
        },
      ],
    });
    expect(created.entries[0].patch.areaLabel).toBeNull();
  });

  it("rejects obsolete time-slot values and unknown Flash scope or urgency values", () => {
    for (const patch of [
      { timeSlot: "morning" },
      { scope: "nearby_radius" },
      { urgency: "critical" },
    ]) {
      expect(() =>
        validatePushRequest({
          protocolVersion: SYNC_PROTOCOL_VERSION,
          entries: [{ ...mutation, patch }],
        }),
      ).toThrow(SyncValidationError);
    }
  });

  it("validates semantic capability keys and allows multiple spatial declarations", () => {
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
      {
        key: "delivery_route",
        kind: "spatial",
        priority: "required",
        confidence: "explicit",
        source: "flash_author",
        coverage: "route",
        originAreaId: "akwa",
        destinationAreaId: "bonaberi",
      },
      {
        key: "availability",
        kind: "availability",
        priority: "preferred",
        confidence: "confirmed",
        source: "flash_author",
        from: 1_700_000_000_000,
        until: 1_700_003_600_000,
      },
    ];

    expect(validateCapabilityAttributes(capabilities)).toEqual(capabilities);
  });

  it("rejects duplicate capability keys, incompatible units, invalid coordinates and empty intervals", () => {
    const quantity = {
      key: "quantity",
      kind: "quantity",
      priority: "required",
      confidence: "explicit",
      source: "flash_author",
      dimension: "mass",
      unit: "item",
      subject: "rice",
      capacity: 10,
    };
    expect(() => validateCapabilityAttributes([quantity])).toThrow(SyncValidationError);
    expect(() =>
      validateCapabilityAttributes([
        { ...quantity, unit: "kg" },
        { ...quantity, unit: "kg" },
      ]),
    ).toThrow(SyncValidationError);
    expect(() =>
      validateCapabilityAttributes([
        {
          key: "service_area",
          kind: "spatial",
          priority: "required",
          confidence: "explicit",
          source: "flash_author",
          coverage: "radius",
          center: { latitude: 91, longitude: 9.7 },
          radiusMeters: 500,
        },
      ]),
    ).toThrow(SyncValidationError);
    expect(() =>
      validateCapabilityAttributes([
        {
          key: "availability",
          kind: "availability",
          priority: "required",
          confidence: "explicit",
          source: "flash_author",
          from: 100,
          until: 100,
        },
      ]),
    ).toThrow(SyncValidationError);
  });

  it("requires normalized lowercase identifiers for both ends of a declared route", () => {
    expect(() =>
      validateCapabilityAttributes([
        {
          key: "delivery_route",
          kind: "spatial",
          priority: "required",
          confidence: "explicit",
          source: "flash_author",
          coverage: "route",
          originAreaId: "akwa",
          destinationAreaId: "Bonaberi",
        },
      ]),
    ).toThrow(SyncValidationError);
  });

  it("transports capability JSON in Flash create patches and rejects it for need Flash records", () => {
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
    ];
    const created = validatePushRequest({
      protocolVersion: SYNC_PROTOCOL_VERSION,
      entries: [
        {
          ...mutation,
          kind: "create",
          patch: {
            title: "Fournitures disponibles",
            body: "Je peux fournir des fournitures",
            expiresAt: 1_900_000_000_000,
            kind: "offer",
            category: "education",
            timeSlot: "today",
            capabilities,
          },
        },
      ],
    });
    expect(created.entries[0].patch.capabilities).toEqual(capabilities);

    expect(() =>
      validatePushRequest({
        protocolVersion: SYNC_PROTOCOL_VERSION,
        entries: [
          {
            ...mutation,
            kind: "create",
            patch: {
              title: "Besoin de fournitures",
              body: "Je cherche des fournitures",
              expiresAt: 1_900_000_000_000,
              kind: "need",
              category: "education",
              timeSlot: "today",
              capabilities,
            },
          },
        ],
      }),
    ).toThrow(SyncValidationError);
  });

  it("accepts capability-only updates and explicit clearing on offer Flash records", () => {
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
    ];

    const updated = validatePushRequest({
      protocolVersion: SYNC_PROTOCOL_VERSION,
      entries: [{ ...mutation, patch: { capabilities } }],
    });
    expect(updated.entries[0]?.patch.capabilities).toEqual(capabilities);

    const cleared = validatePushRequest({
      protocolVersion: SYNC_PROTOCOL_VERSION,
      entries: [{ ...mutation, patch: { capabilities: null } }],
    });
    expect(cleared.entries[0]?.patch.capabilities).toBeNull();

    expect(() =>
      validatePushRequest({
        protocolVersion: SYNC_PROTOCOL_VERSION,
        entries: [{ ...mutation, patch: { kind: "need", capabilities } }],
      }),
    ).toThrow(SyncValidationError);
  });

  it("validates capabilities on pulled Flash envelopes while preserving legacy records", () => {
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
    ];
    expect(
      validateSyncEnvelope({
        table: "flashes",
        revision: 1,
        deleted: false,
        data: { id: uuid(3), kind: "offer", capabilities },
      }).data.capabilities,
    ).toEqual(capabilities);

    expect(
      validateSyncEnvelope({
        table: "flashes",
        revision: 2,
        deleted: false,
        data: { id: uuid(4), kind: "offer" },
      }).data,
    ).not.toHaveProperty("capabilities");

    expect(() =>
      validateSyncEnvelope({
        table: "flashes",
        revision: 3,
        deleted: false,
        data: { id: uuid(5), kind: "need", capabilities },
      }),
    ).toThrow(SyncValidationError);
  });

  it("preserves validated capabilities through a complete Pull result", () => {
    const request = validatePullRequest({
      protocolVersion: SYNC_PROTOCOL_VERSION,
      cursors,
      limit: 10,
    });
    const capabilities = [
      {
        key: "service_area",
        kind: "spatial",
        priority: "required",
        confidence: "explicit",
        source: "flash_author",
        coverage: "areas",
        areaIds: ["akwa", "bonapriso"],
      },
    ];
    const result = validatePullResult(
      {
        records: [
          {
            table: "flashes",
            revision: 1,
            deleted: false,
            data: { id: uuid(30), kind: "offer", capabilities },
          },
        ],
        cursors: cursors.map((cursor) =>
          cursor.table === "flashes" ? { ...cursor, revision: 1 } : cursor,
        ),
        hasMore: false,
      },
      request,
    );

    expect(result.records[0]?.data.capabilities).toEqual(capabilities);
  });

  it("rejects an unsupported protocol version", () => {
    expect(() => validatePushRequest({ protocolVersion: 1, entries: [mutation] })).toThrow(
      SyncValidationError,
    );
  });

  it("rejects unknown mutation fields", () => {
    expect(() =>
      validatePushRequest({
        protocolVersion: SYNC_PROTOCOL_VERSION,
        entries: [{ ...mutation, unexpected: true }],
      }),
    ).toThrow(SyncValidationError);
  });

  it("rejects duplicate mutation ids", () => {
    expect(() =>
      validatePushRequest({
        protocolVersion: SYNC_PROTOCOL_VERSION,
        entries: [mutation, { ...mutation }],
      }),
    ).toThrow(SyncValidationError);
  });

  it("rejects a mutation that tries to write a protected field", () => {
    expect(() =>
      validatePushRequest({
        protocolVersion: SYNC_PROTOCOL_VERSION,
        entries: [{ ...mutation, patch: { revision: 999 } }],
      }),
    ).toThrow(SyncValidationError);
  });

  it("rejects an incomplete create mutation", () => {
    expect(() =>
      validatePushRequest({
        protocolVersion: SYNC_PROTOCOL_VERSION,
        entries: [
          {
            ...mutation,
            id: uuid(4),
            kind: "create",
            patch: { title: "only a title" },
          },
        ],
      }),
    ).toThrow(SyncValidationError);
  });

  it("rejects duplicate pull cursors", () => {
    expect(() =>
      validatePullRequest({
        protocolVersion: SYNC_PROTOCOL_VERSION,
        cursors: [...cursors.slice(0, -1), cursors[0]],
        limit: 10,
      }),
    ).toThrow(SyncValidationError);
  });

  it("rejects a pull result that moves a cursor backwards", () => {
    const request = validatePullRequest({
      protocolVersion: SYNC_PROTOCOL_VERSION,
      cursors: cursors.map((cursor) =>
        cursor.table === "flashes" ? { ...cursor, revision: 10 } : cursor,
      ),
      limit: 10,
    });

    expect(() =>
      validatePullResult(
        {
          records: [],
          cursors: cursors.map((cursor) =>
            cursor.table === "flashes" ? { ...cursor, revision: 9 } : cursor,
          ),
          hasMore: false,
        },
        request,
      ),
    ).toThrow(SyncValidationError);
  });

  it("rejects a pull result containing a record outside its cursor window", () => {
    const request = validatePullRequest({
      protocolVersion: SYNC_PROTOCOL_VERSION,
      cursors,
      limit: 10,
    });

    expect(() =>
      validatePullResult(
        {
          records: [
            {
              table: "flashes",
              revision: 11,
              deleted: false,
              data: { id: uuid(3), title: "updated" },
            },
          ],
          cursors: cursors.map((cursor) =>
            cursor.table === "flashes" ? { ...cursor, revision: 10 } : cursor,
          ),
          hasMore: false,
        },
        request,
      ),
    ).toThrow(SyncValidationError);
  });

  it("rejects a push result that resolves an unknown mutation id", async () => {
    const { validatePushResult } = await import("@eco/core-contracts");
    const request = validatePushRequest({
      protocolVersion: SYNC_PROTOCOL_VERSION,
      entries: [mutation],
    });

    expect(() =>
      validatePushResult(
        {
          accepted: [uuid(99)],
          rejected: [],
          records: [],
        },
        request,
      ),
    ).toThrow(SyncValidationError);
  });
});
