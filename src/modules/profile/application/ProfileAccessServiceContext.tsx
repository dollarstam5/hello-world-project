import type { ReactNode } from "react";
import { createContext, useContext } from "react";
import type { ProfileAccessService } from "../services/profile-access.service";

const ProfileAccessServiceContext = createContext<ProfileAccessService | null>(null);

export function ProfileAccessServiceProvider({
  service,
  children,
}: {
  service: ProfileAccessService;
  children: ReactNode;
}) {
  return (
    <ProfileAccessServiceContext.Provider value={service}>
      {children}
    </ProfileAccessServiceContext.Provider>
  );
}

export function useProfileAccessService() {
  const service = useContext(ProfileAccessServiceContext);
  if (!service) {
    throw new Error("ProfileAccessServiceProvider is missing from the application tree.");
  }
  return service;
}
