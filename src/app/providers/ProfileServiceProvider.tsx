import type { ReactNode } from "react";
import { ProfileServiceProvider as ProfileServiceContextProvider } from "@/modules/profile/application/ProfileServiceContext";
import { createProfileService } from "@/modules/profile/services/profile.service";
import { supabaseProfileRepository } from "@/platform/backend/adapters/supabase/profile.repository";

const profileService = createProfileService(supabaseProfileRepository);

export function ProfileServiceProvider({ children }: { children: ReactNode }) {
  return (
    <ProfileServiceContextProvider service={profileService}>
      {children}
    </ProfileServiceContextProvider>
  );
}
