import type {
  ProfileAccessEngine,
  ProfileAccessRepository,
} from "@/shared/types/profile-access";

const engines = new Set<ProfileAccessEngine>(["flash", "scan", "radar"]);

export function createProfileAccessService(repository: ProfileAccessRepository) {
  return {
    requestAccess(profileRef: string, engine: ProfileAccessEngine) {
      if (!profileRef.trim()) {
        return Promise.resolve({
          request: null,
          error: new Error("profile.access.referenceRequired"),
        });
      }
      if (!engines.has(engine)) {
        return Promise.resolve({
          request: null,
          error: new Error("profile.access.engineInvalid"),
        });
      }
      return repository.requestAccess(profileRef.trim(), engine);
    },

    listIncoming: repository.listIncoming,
    listOutgoing: repository.listOutgoing,

    respond(requestId: string, decision: "approved" | "denied") {
      if (!requestId.trim()) {
        return Promise.resolve({
          error: new Error("profile.access.requestRequired"),
        });
      }
      return repository.respond(requestId, decision);
    },

    revoke(requestId: string) {
      if (!requestId.trim()) {
        return Promise.resolve({
          error: new Error("profile.access.requestRequired"),
        });
      }
      return repository.revoke(requestId);
    },

    loadFullProfile(profileRef: string, engine: ProfileAccessEngine) {
      if (!profileRef.trim() || !engines.has(engine)) {
        return Promise.resolve({ profile: null, error: null });
      }
      return repository.loadFullProfile(profileRef.trim(), engine);
    },
  };
}

export type ProfileAccessService = ReturnType<typeof createProfileAccessService>;
