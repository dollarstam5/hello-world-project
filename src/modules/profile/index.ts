export const PROFILE_DOMAIN = "profile" as const;
export * from "./model/identity";
export { createProfileService } from "./services/profile.service";
export type {
  ProfileService,
  IdentificationGuidance,
  ProfileServiceLoadResult,
  ProfileUpdateProposal,
  ProfileProposalResult,
  PublicProfilePreviewResult,
} from "./services/profile.service";
export type {
  ProfileRecord,
  PublicProfilePreviewRecord,
  PublicProfilePreviewLoadResult,
  EditableProfileField,
  ProfileLoadResult,
  ProfileMutationResult,
  ProfileRepository,
  IdentityProgressRecord,
  UdiLevel,
} from "./model/profile";
export { useProfileService } from "./application/ProfileServiceContext";

export { ProfileManagementPage } from "./ui/pages/ProfileManagementPage";
export { ProfileUpdateProposalCard } from "./ui/components/ProfileUpdateProposalCard";
export { ProfileVisibilitySettingsPage } from "./ui/pages/ProfileVisibilitySettingsPage";
export { PublicProfilePreviewPage } from "./ui/pages/PublicProfilePreviewPage";
export { PublicProfilePage } from "./ui/pages/PublicProfilePage";
