import { describe, expect, it } from "vitest";
import mediaClientSource from "../../src/domains/media/api/media.client.ts?raw";
import avatarClientSource from "../../src/domains/profile/api/profile-avatar.client.ts?raw";

describe("Media API storage boundary", () => {
  it("requires an authenticated owner before uploading", () => {
    expect(mediaClientSource).toContain("supabase.auth.getUser()");
    expect(mediaClientSource).toContain("const ownerId = await requireUserId()");
    expect(mediaClientSource).toContain("upsert: false");
  });

  it("validates MIME types and enforces the bucket-specific size limits", () => {
    expect(mediaClientSource).toContain("MAX_MEDIA_BYTES = 50 * 1024 * 1024");
    expect(mediaClientSource).toContain("MAX_AVATAR_BYTES = 5 * 1024 * 1024");
    expect(mediaClientSource).toContain("MIME_BY_KIND[kind]?.includes(file.type)");
  });

  it("persists the exact private bucket alongside the object path", () => {
    expect(mediaClientSource).toContain("storage_bucket: bucket");
    expect(mediaClientSource).toContain(".from(bucket).upload(remotePath");
    expect(mediaClientSource).toContain(".from(bucket).remove([remotePath])");
  });

  it("limits signed URLs and destructive operations to the authenticated owner", () => {
    expect(mediaClientSource).toContain('.eq("owner_id", ownerId)');
    expect(mediaClientSource).toContain("SIGNED_URL_SECONDS = 15 * 60");
    expect(mediaClientSource).toContain("createSignedUrl(media.remote_path");
    expect(mediaClientSource).toContain(".update({ deleted_at: deletedAt");
  });

  it("keeps avatar resolution restricted to the avatars bucket", () => {
    expect(avatarClientSource).toContain('.eq("storage_bucket", "avatars")');
    expect(avatarClientSource).toContain('.from("avatars")');
    expect(avatarClientSource).toContain("path.startsWith(`${memberId}/`)");
  });
});
