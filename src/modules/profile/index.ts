export const PROFILE_DOMAIN = "profile" as const;
export * from "./model/identity";
export { createProfileService } from "./services/profile.service";
export type { ProfileService } from "./services/profile.service";
export type {
  ProfileRecord,
  EditableProfileField,
  ProfileLoadResult,
  ProfileMutationResult,
  ProfileRepository,
} from "./model/profile";
export { useProfileService } from "./application/ProfileServiceContext";

export { ProfileManagementPage } from "./ui/pages/ProfileManagementPage";
export { ProfileVisibilitySettingsPage } from "./ui/pages/ProfileVisibilitySettingsPage";
export { PublicProfilePreviewPage } from "./ui/pages/PublicProfilePreviewPage";
