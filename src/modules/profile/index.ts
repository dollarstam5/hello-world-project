export const PROFILE_DOMAIN = "profile" as const;
export * from "./model/identity";
export { createProfileService } from "./services/profile.service";
export type {
  ProfileService,
  IdentificationGuidance,
  ProfileServiceLoadResult,
  ProfileUpdateProposal,
  ProfileProposalResult,
} from "./services/profile.service";
export type {
  ProfileRecord,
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

export { createProfileAccessService } from "./services/profile-access.service";
export type { ProfileAccessService } from "./services/profile-access.service";
export { useProfileAccessService } from "./application/ProfileAccessServiceContext";
export type {
  ProfileAccessEngine,
  ProfileAccessStatus,
  ProfileAccessRequest,
  ProfileAccessRepository,
  EngineFullProfile,
} from "@/shared/types/profile-access";
