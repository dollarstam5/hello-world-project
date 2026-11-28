import { nextIdentityStep } from "@eco/core-logic";
import type {
  EditableProfileField,
  ProfileRepository,
  ProfileLoadResult,
  UdiLevel,
  PublicProfilePreviewRecord,
} from "../model/profile";

export type IdentificationGuidance = {
  currentLevel: UdiLevel;
  nextStep: UdiLevel | null;
  systemManaged: boolean;
  verifiedAt: number | null;
};

export type ProfileServiceLoadResult = ProfileLoadResult & {
  identification: IdentificationGuidance | null;
};

export type PublicProfilePreviewResult = {
  profile: PublicProfilePreviewRecord | null;
  error: unknown | null;
};

/**
 * A value Vita or another trusted application service may suggest.
 * Creating a proposal never writes to storage; confirmation is a separate call.
 */
export type ProfileUpdateProposal = {
  field: EditableProfileField;
  value: string | null;
  source: "assistant" | "service";
  ownerId: string;
  explanation: string;
};

export type ProfileProposalResult = {
  applied: boolean;
  error: unknown | null;
};

/**
 * Application service factory. Persistence is supplied through a repository port.
 * Identity progression is read-only here: only the trusted identity workflow may
 * advance a UDI level.
 */
export function createProfileService(repository: ProfileRepository) {
  const updateProfileField = (
    field: EditableProfileField,
    value: string | null,
    expectedUserId?: string,
  ) => {
    const normalizedValue = typeof value === "string" ? value.trim() : null;

    // An empty display name is a valid, incomplete profile state.
    if (field === "display_name") {
      if ((normalizedValue ?? "").length > 40) {
        return Promise.resolve({ error: new Error("profile.nameTooLong") });
      }
      return repository.updateProfileField(field, normalizedValue ?? "", expectedUserId);
    }

    if (field === "handle" && normalizedValue && normalizedValue.length > 80) {
      return Promise.resolve({ error: new Error("profile.handleTooLong") });
    }

    if (field === "bio" && normalizedValue && normalizedValue.length > 500) {
      return Promise.resolve({ error: new Error("profile.bioTooLong") });
    }

    if (field === "locale" && normalizedValue && !["fr", "en"].includes(normalizedValue)) {
      return Promise.resolve({ error: new Error("profile.localeInvalid") });
    }

    return repository.updateProfileField(field, normalizedValue, expectedUserId);
  };

  return {
    async loadCurrentProfile(): Promise<ProfileServiceLoadResult> {
      const result = await repository.loadCurrentProfile();
      const nextStep = result.identity ? nextIdentityStep(result.identity) : null;
      const identification: IdentificationGuidance | null = result.identity
        ? {
            currentLevel: result.identity.level,
            nextStep: nextStep === "trusted" ? null : nextStep,
            systemManaged: nextStep === "trusted",
            verifiedAt: result.identity.verified_at,
          }
        : null;

      return { ...result, identification };
    },

    updateProfileField,

    async loadPublicProfilePreview(
      publicProfileId: string,
    ): Promise<PublicProfilePreviewResult> {
      if (!publicProfileId.trim()) return { profile: null, error: null };
      return repository.loadPublicProfilePreview(publicProfileId);
    },

    async updateProfileVisibility(enabled: boolean, expectedUserId: string) {
      if (!expectedUserId) {
        return { error: new Error("An authenticated session is required.") };
      }

      if (enabled) {
        const current = await repository.loadCurrentProfile();
        if (current.error) return { error: current.error };
        if (!current.profile?.display_name.trim()) {
          return { error: new Error("profile.visibility.nameRequired") };
        }
      }

      return repository.updateProfileVisibility(enabled, expectedUserId);
    },

    proposeProfileUpdate(
      field: EditableProfileField,
      value: string | null,
      explanation: string,
      ownerId: string,
      source: "assistant" | "service" = "assistant",
    ): ProfileUpdateProposal {
      return {
        field,
        value: typeof value === "string" ? value.trim() : null,
        source,
        ownerId,
        explanation: explanation.trim(),
      };
    },

    async confirmProfileUpdate(
      proposal: ProfileUpdateProposal,
      confirmed: boolean,
    ): Promise<ProfileProposalResult> {
      if (!confirmed) return { applied: false, error: null };
      const result = await updateProfileField(
        proposal.field,
        proposal.value,
        proposal.ownerId,
      );
      return { applied: !result.error, error: result.error };
    },
  };
}

export type ProfileService = ReturnType<typeof createProfileService>;
