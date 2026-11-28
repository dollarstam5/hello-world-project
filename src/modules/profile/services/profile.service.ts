import type {
  EditableProfileField,
  ProfileRepository,
} from "../model/profile";

/** Application service factory. Persistence is supplied through a repository port. */
export function createProfileService(repository: ProfileRepository) {
  return {
    loadCurrentProfile: () => repository.loadCurrentProfile(),
    updateProfileField: (field: EditableProfileField, value: string | null) => {
      const normalizedValue = typeof value === "string" ? value.trim() : null;

      if (field === "display_name" && !normalizedValue) {
        return Promise.resolve({ error: new Error("profile.nameRequired") });
      }

      return repository.updateProfileField(field, normalizedValue);
    },
  };
}

export type ProfileService = ReturnType<typeof createProfileService>;
