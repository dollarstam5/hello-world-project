import { nextIdentityStep } from "@eco/core-logic";
import type {
  EditableProfileField,
  IdentityProgressRecord,
  ProfileRepository,
  ProfileLoadResult,
  UdiLevel,
} from "../model/profile";

export type IdentificationGuidance = {
  currentLevel: UdiLevel;
  nextStep: UdiLevel | null;
  verifiedAt: number | null;
};

export type ProfileServiceLoadResult = ProfileLoadResult & {
  identification: IdentificationGuidance | null;
};

/**
 * Application service factory. Persistence is supplied through a repository port.
 * Identity progression is read-only here: only the trusted identity workflow may
 * advance a UDI level.
 */
export function createProfileService(repository: ProfileRepository) {
  return {
    async loadCurrentProfile(): Promise<ProfileServiceLoadResult> {
      const result = await repository.loadCurrentProfile();
      const identification: IdentificationGuidance | null = result.identity
        ? {
            currentLevel: result.identity.level,
            nextStep: nextIdentityStep(result.identity),
            verifiedAt: result.identity.verified_at,
          }
        : null;

      return { ...result, identification };
    },

    updateProfileField: (field: EditableProfileField, value: string | null) => {
      const normalizedValue = typeof value === "string" ? value.trim() : null;

      // An empty display name is a valid, incomplete profile state.
      if (field === "display_name") {
        return repository.updateProfileField(field, normalizedValue ?? "");
      }

      if (field === "locale" && normalizedValue && !["fr", "en"].includes(normalizedValue)) {
        return Promise.resolve({ error: new Error("profile.localeInvalid") });
      }

      return repository.updateProfileField(field, normalizedValue);
    },
  };
}

export type ProfileService = ReturnType<typeof createProfileService>;
