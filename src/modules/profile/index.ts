export const PROFILE_DOMAIN = "profile" as const;
export * from "./model/identity";\nexport { loadCurrentProfile, updateProfileField } from "./services/profile.service";\nexport type { ProfileRecord, EditableProfileField } from "./services/profile.service";

export { ProfileManagementPage } from "./ui/pages/ProfileManagementPage";
export { ProfileVisibilitySettingsPage } from "./ui/pages/ProfileVisibilitySettingsPage";
export { PublicProfilePreviewPage } from "./ui/pages/PublicProfilePreviewPage";
