import type { CapabilityAttribute, QuantityDimension } from "@eco/core-contracts";

export const FLASH_QUANTITY_UNITS: Readonly<Record<QuantityDimension, readonly string[]>> = {
  count: ["item", "unit", "person", "piece", "box", "carton"],
  mass: ["g", "kg"],
  volume: ["ml", "l"],
  length: ["mm", "cm", "m", "km"],
  duration: ["second", "minute", "hour", "day"],
};

export interface FlashQuantityCapabilityInput {
  dimension: QuantityDimension;
  unit: string;
  subject: string;
  capacity: number;
}

export function isValidFlashQuantityCapability(input: FlashQuantityCapabilityInput): boolean {
  return (
    input.subject.trim().length > 0 &&
    Number.isFinite(input.capacity) &&
    input.capacity > 0 &&
    FLASH_QUANTITY_UNITS[input.dimension].includes(input.unit)
  );
}

export function buildFlashQuantityCapability(
  input: FlashQuantityCapabilityInput,
): CapabilityAttribute | null {
  if (!isValidFlashQuantityCapability(input)) return null;

  return {
    kind: "quantity",
    key: "quantity",
    dimension: input.dimension,
    unit: input.unit,
    subject: input.subject.trim(),
    capacity: input.capacity,
    priority: "required",
    confidence: "explicit",
    source: "flash_author",
  };
}
