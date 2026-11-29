import type { ReactNode } from "react";
import { ProfileAccessServiceProvider as ProfileAccessContextProvider } from "@/modules/profile/application/ProfileAccessServiceContext";
import { createProfileAccessService } from "@/modules/profile/services/profile-access.service";
import { supabaseProfileAccessRepository } from "@/platform/backend/adapters/supabase/profile-access.repository";

const profileAccessService = createProfileAccessService(supabaseProfileAccessRepository);

export function ProfileAccessServiceProvider({ children }: { children: ReactNode }) {
  return (
    <ProfileAccessContextProvider service={profileAccessService}>
      {children}
    </ProfileAccessContextProvider>
  );
}
