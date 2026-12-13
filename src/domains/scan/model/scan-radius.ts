/** Radius policy for adaptive public Scan discovery. */
export const SCAN_RADIUS_EXPANSION_THRESHOLD = 5;

/** Expand once from 1 km to 2 km when the first pass is sparse. */
export function shouldExpandScanRadius(radiusKm: number, resultCount: number): boolean {
  return radiusKm === 1 && resultCount >= 0 && resultCount < SCAN_RADIUS_EXPANSION_THRESHOLD;
}
