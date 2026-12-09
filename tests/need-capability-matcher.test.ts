import { describe, expect, it } from "vitest";
import type {
  Capability,
  Need,
  QuantityCapabilityAttribute,
  QuantityNeedAttribute,
} from "@eco/core-contracts";
import { assessNeedCapability } from "@eco/core-logic";

const quantityNeed = (overrides: Partial<QuantityNeedAttribute> = {}): Need => ({
  id: "need-1",
  description: "Fournitures scolaires",
  attributes: [
    {
      key: "quantity",
      kind: "quantity",
      priority: "required",
      confidence: "explicit",
      source: "searcher",
      dimension: "count",
      unit: "item",
      subject: "school_kit",
      amount: 10,
      ...overrides,
    },
  ],
});

const quantityCapability = (overrides: Partial<QuantityCapabilityAttribute> = {}): Capability => ({
  id: "capability-1",
  flashId: "flash-1",
  description: "Fournitures disponibles",
  attributes: [
    {
      key: "quantity",
      kind: "quantity",
      priority: "required",
      confidence: "explicit",
      source: "flash_author",
      dimension: "count",
      unit: "item",
      subject: "school_kit",
      capacity: 12,
      ...overrides,
    },
  ],
});

describe("Need / Capability deterministic matcher", () => {
  it("satisfies quantities only when dimension, canonical unit and subject agree", () => {
    expect(assessNeedCapability(quantityNeed(), quantityCapability()).attributes[0]?.status).toBe(
      "satisfied",
    );
    expect(
      assessNeedCapability(quantityNeed(), quantityCapability({ unit: "box" })).attributes[0]
        ?.status,
    ).toBe("unknown");
    expect(
      assessNeedCapability(quantityNeed(), quantityCapability({ subject: "school_bag" }))
        .attributes[0]?.status,
    ).toBe("unknown");
  });

  it("distinguishes partial, zero and unknown capacity", () => {
    const partial = assessNeedCapability(quantityNeed(), quantityCapability({ capacity: 5 }));
    expect(partial.attributes[0]?.status).toBe("partial");
    expect(partial.level).toBe("partially_compatible");

    const zero = assessNeedCapability(quantityNeed(), quantityCapability({ capacity: 0 }));
    expect(zero.attributes[0]?.status).toBe("refuted");
    expect(zero.level).toBe("incompatible");

    const unknown = assessNeedCapability(quantityNeed(), {
      id: "capability-2",
      flashId: "flash-2",
      description: "Sans capacité déclarée",
      attributes: [],
    });
    expect(unknown.attributes[0]?.status).toBe("unknown");
    expect(unknown.level).toBe("needs_confirmation");
  });

  it("checks whether a requested point and reach fit within a declared radius", () => {
    const need: Need = {
      id: "need-spatial",
      description: "Service dans le quartier",
      attributes: [
        {
          key: "service_area",
          kind: "spatial",
          relation: "within",
          point: { latitude: 0, longitude: 0 },
          maxDistanceMeters: 500,
          priority: "required",
          confidence: "explicit",
          source: "searcher",
        },
      ],
    };
    const capability: Capability = {
      id: "cap-spatial",
      flashId: "flash-spatial",
      description: "Zone de service",
      attributes: [
        {
          key: "service_area",
          kind: "spatial",
          coverage: "radius",
          center: { latitude: 0, longitude: 0 },
          radiusMeters: 1_000,
          priority: "required",
          confidence: "explicit",
          source: "flash_author",
        },
      ],
    };

    expect(assessNeedCapability(need, capability).attributes[0]?.status).toBe("satisfied");
    const outsideCenter: Need = {
      id: "need-spatial-outside",
      description: "Service en bordure de zone",
      attributes: [
        {
          key: "service_area",
          kind: "spatial",
          relation: "within",
          point: { latitude: 0, longitude: 0.012 },
          maxDistanceMeters: 500,
          priority: "required",
          confidence: "explicit",
          source: "searcher",
        },
      ],
    };
    expect(assessNeedCapability(outsideCenter, capability).attributes[0]?.status).toBe("partial");
  });

  it("matches named areas and preserves route direction", () => {
    const areaNeed: Need = {
      id: "need-area",
      description: "Intervention à Akwa",
      attributes: [
        {
          key: "service_area",
          kind: "spatial",
          relation: "in_area",
          areaId: "akwa",
          priority: "required",
          confidence: "explicit",
          source: "searcher",
        },
      ],
    };
    const areaCapability: Capability = {
      id: "cap-area",
      flashId: "flash-area",
      description: "Zone desservie",
      attributes: [
        {
          key: "service_area",
          kind: "spatial",
          coverage: "areas",
          areaIds: ["akwa", "bonapriso"],
          priority: "required",
          confidence: "explicit",
          source: "flash_author",
        },
      ],
    };
    expect(assessNeedCapability(areaNeed, areaCapability).level).toBe("compatible");

    const routeNeed: Need = {
      id: "need-route",
      description: "Trajet Akwa vers Bonaberi",
      attributes: [
        {
          key: "delivery_route",
          kind: "spatial",
          relation: "route",
          originAreaId: "akwa",
          destinationAreaId: "bonaberi",
          priority: "required",
          confidence: "explicit",
          source: "searcher",
        },
      ],
    };
    const reversedRoute: Capability = {
      id: "cap-route",
      flashId: "flash-route",
      description: "Trajet inverse",
      attributes: [
        {
          key: "delivery_route",
          kind: "spatial",
          coverage: "route",
          originAreaId: "bonaberi",
          destinationAreaId: "akwa",
          priority: "required",
          confidence: "explicit",
          source: "flash_author",
        },
      ],
    };
    expect(assessNeedCapability(routeNeed, reversedRoute).level).toBe("incompatible");
  });

  it("uses half-open availability windows and does not exclude on unknown preferences", () => {
    const need: Need = {
      id: "need-time",
      description: "Disponible le matin",
      attributes: [
        {
          key: "availability",
          kind: "availability",
          from: 1_700_000_000_000,
          until: 1_700_003_600_000,
          priority: "required",
          confidence: "explicit",
          source: "searcher",
        },
      ],
    };
    const capability: Capability = {
      id: "cap-time",
      flashId: "flash-time",
      description: "Disponibilité partielle",
      attributes: [
        {
          key: "availability",
          kind: "availability",
          from: 1_700_001_800_000,
          until: 1_700_005_000_000,
          priority: "required",
          confidence: "explicit",
          source: "flash_author",
        },
      ],
    };
    expect(assessNeedCapability(need, capability).attributes[0]?.status).toBe("partial");

    const preferenceNeed: Need = {
      id: "need-preference",
      description: "Préférence non bloquante",
      attributes: [
        {
          key: "service_area",
          kind: "spatial",
          relation: "in_area",
          areaId: "akwa",
          priority: "preferred",
          confidence: "explicit",
          source: "searcher",
        },
      ],
    };
    const withoutCoverage: Capability = {
      id: "cap-no-area",
      flashId: "flash-no-area",
      description: "Zone inconnue",
      attributes: [],
    };
    const assessment = assessNeedCapability(preferenceNeed, withoutCoverage);
    expect(assessment.attributes[0]?.status).toBe("unknown");
    expect(assessment.level).toBe("compatible");
  });
});
