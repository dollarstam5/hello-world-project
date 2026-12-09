import type { FlashCategory } from "./flash";
import type { ScanNeedIntent } from "./scan-interpretation";

export type ScanSearchFilterMode = "strict" | "preference";

export interface ScanSearchFilter {
  id: string;
  value: string;
  mode: ScanSearchFilterMode;
  confirmedByUser: boolean;
}

export type ScanSearchLocation =
  | { mode: "none" }
  | { mode: "manual"; label: string }
  | { mode: "consented_device"; latitude: number; longitude: number };

export interface ScanSearchPlan {
  version: 1;
  conversationId: string;
  text: string;
  intent: ScanNeedIntent;
  category: FlashCategory | null;
  filters: ScanSearchFilter[];
  location: ScanSearchLocation;
  radiusKm: number;
  /** Parsed only from a confirmed distance slot; server enforces it in meters. */
  maxDistanceKm?: number | null;
  limit: number;
}

/** Server-authored execution metadata; never accepted as authority from the client. */
export interface ScanSearchSourceOutcome {
  sourceId: string;
  status: "queried" | "unavailable" | "skipped";
  examinedCount: number;
}

export type ScanSearchOutcomeStatus =
  | "complete"
  | "partial"
  | "empty"
  | "source_unavailable"
  | "recoverable_error";

export interface ScanSearchOutcome {
  status: ScanSearchOutcomeStatus;
  resultsCount: number;
  sources: ScanSearchSourceOutcome[];
  appliedFilters: string[];
  unappliedFilters: string[];
  explanationCodes: string[];
}
