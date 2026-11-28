import type {
  ProfileAccessEngine,
  ProfileAccessRepository,
} from "@/shared/types/profile-access";

const engines = new Set<ProfileAccessEngine>(["flash", "scan", "radar"]);

export function createProfileAccessService(repository: ProfileAccessRepository) {
  return {
    requestAccess(profileOwnerId: string, engine: ProfileAccessEngine) {
      if (!profileOwnerId.trim()) {
        return Promise.resolve({ request: null, error: new Error("profile.access.ownerRequired") });
      }
      if (!engines.has(engine)) {
        return Promise.resolve({ request: null, error: new Error("profile.access.engineInvalid") });
      }
      return repository.requestAccess(profileOwnerId, engine);
    },

    listIncoming: repository.listIncoming,
    listOutgoing: repository.listOutgoing,

    respond(requestId: string, decision: "approved" | "denied") {
      if (!requestId.trim()) {
        return Promise.resolve({ error: new Error("profile.access.requestRequired") });
      }
      return repository.respond(requestId, decision);
    },

    revoke(requestId: string) {
      if (!requestId.trim()) {
        return Promise.resolve({ error: new Error("profile.access.requestRequired") });
      }
      return repository.revoke(requestId);
    },

    loadFullProfile(profileOwnerId: string, engine: ProfileAccessEngine) {
      if (!profileOwnerId.trim() || !engines.has(engine)) {
        return Promise.resolve({ profile: null, error: null });
      }
      return repository.loadFullProfile(profileOwnerId, engine);
    },

    hasApprovedAccess(profileOwnerId: string, engine: ProfileAccessEngine) {
      if (!profileOwnerId.trim() || !engines.has(engine)) {
        return Promise.resolve({ allowed: false, error: null });
      }
      return repository.hasApprovedAccess(profileOwnerId, engine);
    },
  };
}

export type ProfileAccessService = ReturnType<typeof createProfileAccessService>;
