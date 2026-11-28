import type { FlashCategory } from "./flash";

/**
 * A deliberately small author projection attached to content the viewer may access.
 * It is independent of En direct presence and never exposes an internal account ID.
 */
export interface PublicProfilePreview {
  /** Opaque stable reference used only to request engine-scoped profile access. */
  profileRef: string;
  displayName: string;
  /** Only a first-party, public avatar asset; null falls back to initials. */
  avatarUrl: string | null;
  /** City or voluntarily shared broad area, never a street or coordinates. */
  areaLabel: string;
  /** Short, user-written public introduction. */
  summary: string;
  category: FlashCategory;
}
