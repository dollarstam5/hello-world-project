export type ProfileRecord = {
  display_name: string;
  handle: string | null;
};

export type EditableProfileField = "display_name" | "handle";

export type ProfileLoadResult = {
  userId: string | null;
  profile: ProfileRecord | null;
  error: unknown | null;
};

export type ProfileMutationResult = {
  error: unknown | null;
};

/**
 * Persistence contract shared by the profile module and infrastructure adapters.
 * It intentionally contains no framework or database-specific types.
 */
export interface ProfileRepository {
  loadCurrentProfile(): Promise<ProfileLoadResult>;
  updateProfileField(
    userId: string,
    field: EditableProfileField,
    value: string | null,
  ): Promise<ProfileMutationResult>;
}
