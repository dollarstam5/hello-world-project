import type {
  EditableProfileField,
  ProfileRepository,
} from "../model/profile";

/** Application service factory. Persistence is supplied through a repository port. */
export function createProfileService(repository: ProfileRepository) {
  return {
    loadCurrentProfile: () => repository.loadCurrentProfile(),
    updateProfileField: (
      userId: string,
      field: EditableProfileField,
      value: string | null,
    ) => repository.updateProfileField(userId, field, value),
  };
}

export type ProfileService = ReturnType<typeof createProfileService>;
