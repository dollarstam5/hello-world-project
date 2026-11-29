export type UdiLevel = "guest" | "identified" | "verified" | "trusted";

export type IdentityProgressRecord = {
  level: UdiLevel;
  verified_at: number | null;
};

export type ProfileRecord = {
  display_name: string;
  handle: string | null;
  locale: string;
  bio: string;
};

export type EditableProfileField = "display_name" | "handle" | "locale" | "bio";

export type ProfileLoadResult = {
  userId: string | null;
  profile: ProfileRecord | null;
  identity: IdentityProgressRecord | null;
  identityError: unknown | null;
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
    field: EditableProfileField,
    value: string | null,
    expectedUserId?: string,
  ): Promise<ProfileMutationResult>;
}
