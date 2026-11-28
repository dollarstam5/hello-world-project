import { createContext, useContext, type ReactNode } from "react";
import type { ProfileService } from "../services/profile.service";

const ProfileServiceContext = createContext<ProfileService | null>(null);

export function ProfileServiceProvider({
  service,
  children,
}: {
  service: ProfileService;
  children: ReactNode;
}) {
  return (
    <ProfileServiceContext.Provider value={service}>
      {children}
    </ProfileServiceContext.Provider>
  );
}

export function useProfileService(): ProfileService {
  const service = useContext(ProfileServiceContext);
  if (!service) {
    throw new Error("ProfileServiceProvider is missing from the application tree.");
  }
  return service;
}
