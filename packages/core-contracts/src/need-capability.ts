/**
 * Shared domain language for what a seeker needs and what a Flash author can provide.
 *
 * This model is intentionally independent from UI, persistence, geolocation providers
 * and AI vendors. Values are normalized before matching; unknown data is never treated
 * as proof of compatibility.
 */

export type NeedCapabilityPriority = "required" | "preferred";
export type NeedCapabilityConfidence = "explicit" | "confirmed" | "inferred" | "unknown";
export type NeedCapabilitySource = "searcher" | "flash_author" | "system";

interface NeedCapabilityAttributeBase {
  /** Stable vocabulary key shared by both sides, e.g. "quantity" or "service_area". */
  key: string;
  priority: NeedCapabilityPriority;
  confidence: NeedCapabilityConfidence;
  source: NeedCapabilitySource;
}

/**
 * Quantities are compared only when dimension, canonical unit and subject all match.
 * Use canonical units consistently (e.g. g, ml, item, minute); no implicit conversion.
 */
export type QuantityDimension = "count" | "mass" | "volume" | "length" | "duration";

export interface QuantityNeedAttribute extends NeedCapabilityAttributeBase {
  kind: "quantity";
  dimension: QuantityDimension;
  unit: string;
  /** What is being counted/measured: "carton", "person", "rice", etc. */
  subject: string;
  amount: number;
}

export interface QuantityCapabilityAttribute extends NeedCapabilityAttributeBase {
  kind: "quantity";
  dimension: QuantityDimension;
  unit: string;
  subject: string;
  /** Maximum amount the author can provide or handle. */
  capacity: number;
}

export interface Coordinate {
  latitude: number;
  longitude: number;
}

/** A point where the seeker needs the service or delivery. */
export interface SpatialPointNeedAttribute extends NeedCapabilityAttributeBase {
  kind: "spatial";
  relation: "at" | "within";
  point: Coordinate;
  /** Optional maximum distance from the requested point, in meters. */
  maxDistanceMeters?: number;
}

/** A need expressed against a stable identifier in the shared place vocabulary. */
export interface SpatialAreaNeedAttribute extends NeedCapabilityAttributeBase {
  kind: "spatial";
  relation: "in_area";
  areaId: string;
}

/** Route needs are directional: origin and destination are not interchangeable. */
export interface SpatialRouteNeedAttribute extends NeedCapabilityAttributeBase {
  kind: "spatial";
  relation: "route";
  originAreaId: string;
  destinationAreaId: string;
}

export type SpatialNeedAttribute =
  | SpatialPointNeedAttribute
  | SpatialAreaNeedAttribute
  | SpatialRouteNeedAttribute;

/** An author's declared service coverage, centered on a point. */
export interface SpatialCoverageCapabilityAttribute extends NeedCapabilityAttributeBase {
  kind: "spatial";
  coverage: "radius";
  center: Coordinate;
  radiusMeters: number;
}

/** A declared named area; identifiers must come from a shared place vocabulary. */
export interface SpatialAreaCapabilityAttribute extends NeedCapabilityAttributeBase {
  kind: "spatial";
  coverage: "areas";
  areaIds: string[];
}

/** Route capability is directional: origin and destination are not interchangeable. */
export interface SpatialRouteCapabilityAttribute extends NeedCapabilityAttributeBase {
  kind: "spatial";
  coverage: "route";
  originAreaId: string;
  destinationAreaId: string;
}

export interface AvailabilityNeedAttribute extends NeedCapabilityAttributeBase {
  kind: "availability";
  /** Half-open UTC interval [from, until), expressed as epoch milliseconds. */
  from: number;
  until: number;
}

export interface AvailabilityCapabilityAttribute extends NeedCapabilityAttributeBase {
  kind: "availability";
  /** Half-open UTC interval [from, until), expressed as epoch milliseconds. */
  from: number;
  until: number;
}

export type NeedAttribute = QuantityNeedAttribute | SpatialNeedAttribute | AvailabilityNeedAttribute;
export type CapabilityAttribute =
  | QuantityCapabilityAttribute
  | SpatialCoverageCapabilityAttribute
  | SpatialAreaCapabilityAttribute
  | SpatialRouteCapabilityAttribute
  | AvailabilityCapabilityAttribute;

/** What the seeker is asking for, after deterministic normalization. */
export interface Need {
  id: string;
  description: string;
  attributes: NeedAttribute[];
}

/** What the Flash author says they can provide, after deterministic normalization. */
export interface Capability {
  id: string;
  flashId: string;
  description: string;
  attributes: CapabilityAttribute[];
}

export type AttributeCompatibility = "satisfied" | "partial" | "refuted" | "unknown";
export type NeedCapabilityMatchLevel =
  | "compatible"
  | "partially_compatible"
  | "needs_confirmation"
  | "incompatible";

export interface NeedCapabilityAttributeAssessment {
  key: string;
  kind: NeedAttribute["kind"];
  priority: NeedCapabilityPriority;
  status: AttributeCompatibility;
  explanationCode: string;
}

export interface NeedCapabilityAssessment {
  needId: string;
  capabilityId: string;
  level: NeedCapabilityMatchLevel;
  attributes: NeedCapabilityAttributeAssessment[];
}
