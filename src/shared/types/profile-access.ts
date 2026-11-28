export type ProfileAccessEngine = "flash" | "scan" | "radar";
export type ProfileAccessStatus = "pending" | "approved" | "denied" | "revoked";

export type ProfileAccessRequest = {
  id: string;
  requester_id: string;
  profile_owner_id: string;
  engine: ProfileAccessEngine;
  status: ProfileAccessStatus;
  created_at: string;
  updated_at: string;
  responded_at: string | null;
};

export interface ProfileAccessRepository {
  requestAccess(
    profileOwnerId: string,
    engine: ProfileAccessEngine,
  ): Promise<{ request: ProfileAccessRequest | null; error: unknown | null }>;
  listIncoming(): Promise<{ requests: ProfileAccessRequest[]; error: unknown | null }>;
  listOutgoing(): Promise<{ requests: ProfileAccessRequest[]; error: unknown | null }>;
  respond(
    requestId: string,
    decision: "approved" | "denied",
  ): Promise<{ error: unknown | null }>;
  revoke(requestId: string): Promise<{ error: unknown | null }>;
  hasApprovedAccess(
    profileOwnerId: string,
    engine: ProfileAccessEngine,
  ): Promise<{ allowed: boolean; error: unknown | null }>;
}
