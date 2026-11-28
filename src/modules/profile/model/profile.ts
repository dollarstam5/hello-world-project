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

/** Persistence port: profile application logic depends on this contract, not Supabase. */
export interface ProfileRepository {
  loadCurrentProfile(): Promise<ProfileLoadResult>;
  updateProfileField(
    userId: string,
    field: EditableProfileField,
    value: string | null,
  ): Promise<ProfileMutationResult>;
}
