import type {
  AvailabilityCapabilityAttribute,
  AvailabilityNeedAttribute,
  Capability,
  CapabilityAttribute,
  Need,
  NeedAttribute,
  NeedCapabilityAssessment,
  NeedCapabilityAttributeAssessment,
  QuantityCapabilityAttribute,
  QuantityNeedAttribute,
  SpatialCoverageCapabilityAttribute,
  SpatialNeedAttribute,
} from "@eco/core-contracts";

/** Mean Earth radius in meters, used only for coarse service-area compatibility. */
const EARTH_RADIUS_METERS = 6_371_000;

function isValidCoordinate(point: { latitude: number; longitude: number }): boolean {
  return (
    Number.isFinite(point.latitude) &&
    Number.isFinite(point.longitude) &&
    point.latitude >= -90 &&
    point.latitude <= 90 &&
    point.longitude >= -180 &&
    point.longitude <= 180
  );
}

function distanceMeters(
  a: { latitude: number; longitude: number },
  b: { latitude: number; longitude: number },
): number {
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const latitudeDelta = radians(b.latitude - a.latitude);
  const longitudeDelta = radians(b.longitude - a.longitude);
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(radians(a.latitude)) *
      Math.cos(radians(b.latitude)) *
      Math.sin(longitudeDelta / 2) ** 2;
  return 2 * EARTH_RADIUS_METERS * Math.asin(Math.sqrt(Math.min(1, haversine)));
}

function sameQuantityConcept(
  need: QuantityNeedAttribute,
  capability: QuantityCapabilityAttribute,
): boolean {
  return (
    need.dimension === capability.dimension &&
    need.unit === capability.unit &&
    need.subject.trim().toLocaleLowerCase() === capability.subject.trim().toLocaleLowerCase()
  );
}

function assessQuantity(
  need: QuantityNeedAttribute,
  capability: QuantityCapabilityAttribute | undefined,
): NeedCapabilityAttributeAssessment {
  if (
    !capability ||
    !sameQuantityConcept(need, capability) ||
    !Number.isFinite(need.amount) ||
    need.amount <= 0 ||
    !Number.isFinite(capability.capacity) ||
    capability.capacity < 0
  ) {
    return {
      key: need.key,
      kind: need.kind,
      priority: need.priority,
      status: "unknown",
      explanationCode: "quantity_not_comparable",
    };
  }
  if (capability.capacity >= need.amount) {
    return {
      key: need.key,
      kind: need.kind,
      priority: need.priority,
      status: "satisfied",
      explanationCode: "quantity_capacity_sufficient",
    };
  }
  if (capability.capacity > 0) {
    return {
      key: need.key,
      kind: need.kind,
      priority: need.priority,
      status: "partial",
      explanationCode: "quantity_capacity_partial",
    };
  }
  return {
    key: need.key,
    kind: need.kind,
    priority: need.priority,
    status: "refuted",
    explanationCode: "quantity_capacity_zero",
  };
}

function assessSpatial(
  need: SpatialNeedAttribute,
  capability: CapabilityAttribute | undefined,
): NeedCapabilityAttributeAssessment {
  const unknown = (explanationCode: string): NeedCapabilityAttributeAssessment => ({
    key: need.key,
    kind: need.kind,
    priority: need.priority,
    status: "unknown",
    explanationCode,
  });
  if (!capability || capability.kind !== "spatial") return unknown("spatial_coverage_unknown");

  if (need.relation === "in_area") {
    if (capability.coverage !== "areas") return unknown("spatial_representation_not_comparable");
    const matched = capability.areaIds.includes(need.areaId);
    return {
      key: need.key,
      kind: need.kind,
      priority: need.priority,
      status: matched ? "satisfied" : "refuted",
      explanationCode: matched ? "spatial_area_covered" : "spatial_area_not_covered",
    };
  }

  if (need.relation === "route") {
    if (capability.coverage !== "route") return unknown("spatial_representation_not_comparable");
    const matched =
      capability.originAreaId === need.originAreaId &&
      capability.destinationAreaId === need.destinationAreaId;
    const reversed =
      capability.originAreaId === need.destinationAreaId &&
      capability.destinationAreaId === need.originAreaId;
    return {
      key: need.key,
      kind: need.kind,
      priority: need.priority,
      status: matched ? "satisfied" : reversed ? "refuted" : "unknown",
      explanationCode: matched
        ? "spatial_route_matches"
        : reversed
          ? "spatial_route_direction_mismatch"
          : "spatial_route_not_confirmed",
    };
  }

  if (!isValidCoordinate(need.point)) return unknown("spatial_need_invalid");
  if (capability.coverage !== "radius") return unknown("spatial_representation_not_comparable");
  const coverage = capability as SpatialCoverageCapabilityAttribute;
  if (
    !isValidCoordinate(coverage.center) ||
    !Number.isFinite(coverage.radiusMeters) ||
    coverage.radiusMeters < 0
  ) {
    return unknown("spatial_coverage_invalid");
  }
  if (
    need.relation === "within" &&
    (!Number.isFinite(need.maxDistanceMeters) || (need.maxDistanceMeters ?? -1) < 0)
  ) {
    return unknown("spatial_need_radius_invalid");
  }
  const distance = distanceMeters(need.point, coverage.center);
  const requiredReach = need.relation === "within" ? (need.maxDistanceMeters ?? 0) : 0;
  const status =
    distance + requiredReach <= coverage.radiusMeters
      ? "satisfied"
      : distance - requiredReach <= coverage.radiusMeters
        ? "partial"
        : "refuted";
  return {
    key: need.key,
    kind: need.kind,
    priority: need.priority,
    status,
    explanationCode:
      status === "satisfied"
        ? "spatial_coverage_sufficient"
        : status === "partial"
          ? "spatial_coverage_partial"
          : "spatial_outside_coverage",
  };
}

function assessAvailability(
  need: AvailabilityNeedAttribute,
  capability: AvailabilityCapabilityAttribute | undefined,
): NeedCapabilityAttributeAssessment {
  if (
    !capability ||
    !Number.isFinite(need.from) ||
    !Number.isFinite(need.until) ||
    need.until <= need.from ||
    !Number.isFinite(capability.from) ||
    !Number.isFinite(capability.until) ||
    capability.until <= capability.from
  ) {
    return {
      key: need.key,
      kind: need.kind,
      priority: need.priority,
      status: "unknown",
      explanationCode: "availability_unknown",
    };
  }
  if (capability.from <= need.from && capability.until >= need.until) {
    return {
      key: need.key,
      kind: need.kind,
      priority: need.priority,
      status: "satisfied",
      explanationCode: "availability_covers_requested_window",
    };
  }
  if (Math.max(need.from, capability.from) < Math.min(need.until, capability.until)) {
    return {
      key: need.key,
      kind: need.kind,
      priority: need.priority,
      status: "partial",
      explanationCode: "availability_partially_overlaps",
    };
  }
  return {
    key: need.key,
    kind: need.kind,
    priority: need.priority,
    status: "refuted",
    explanationCode: "availability_does_not_overlap",
  };
}

function findCapability(
  need: NeedAttribute,
  capabilities: CapabilityAttribute[],
): CapabilityAttribute | undefined {
  return capabilities.find(
    (candidate) => candidate.key === need.key && candidate.kind === need.kind,
  );
}

/**
 * Deterministic comparison of normalized Need and Capability.
 * Required unknowns never become positive matches; preferences never exclude.
 */
export function assessNeedCapability(need: Need, capability: Capability): NeedCapabilityAssessment {
  const attributes = need.attributes.map((attribute): NeedCapabilityAttributeAssessment => {
    const candidate = findCapability(attribute, capability.attributes);
    switch (attribute.kind) {
      case "quantity":
        return assessQuantity(
          attribute,
          candidate?.kind === "quantity" ? (candidate as QuantityCapabilityAttribute) : undefined,
        );
      case "spatial":
        return assessSpatial(attribute, candidate);
      case "availability":
        return assessAvailability(
          attribute,
          candidate?.kind === "availability"
            ? (candidate as AvailabilityCapabilityAttribute)
            : undefined,
        );
    }
  });

  const required = attributes.filter((attribute) => attribute.priority === "required");
  const level = required.some((attribute) => attribute.status === "refuted")
    ? "incompatible"
    : required.some((attribute) => attribute.status === "partial")
      ? "partially_compatible"
      : required.some((attribute) => attribute.status === "unknown")
        ? "needs_confirmation"
        : "compatible";

  return { needId: need.id, capabilityId: capability.id, level, attributes };
}
