import { supabase } from "@/integrations/supabase/client";

export type MediaKind = "image" | "video" | "document" | "audio";
export type MediaBucket = "media" | "avatars";

const MAX_MEDIA_BYTES = 50 * 1024 * 1024;
const MAX_AVATAR_BYTES = 5 * 1024 * 1024;
const SIGNED_URL_SECONDS = 15 * 60;

const MIME_BY_KIND: Record<MediaKind, readonly string[]> = {
  image: ["image/jpeg", "image/png", "image/webp", "image/avif"],
  video: ["video/mp4", "video/webm"],
  document: ["application/pdf"],
  audio: ["audio/mpeg", "audio/mp4", "audio/ogg", "audio/wav", "audio/webm"],
};

const EXTENSION_BY_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "video/mp4": "mp4",
  "video/webm": "webm",
  "application/pdf": "pdf",
  "audio/mpeg": "mp3",
  "audio/mp4": "m4a",
  "audio/ogg": "ogg",
  "audio/wav": "wav",
  "audio/webm": "webm",
};

export interface UploadedMedia {
  id: string;
  ownerId: string;
  kind: MediaKind;
  mimeType: string;
  byteSize: number;
  remotePath: string;
}

function assertSafePath(path: string, ownerId: string): void {
  const parts = path.split("/");
  if (
    !path.startsWith(`${ownerId}/`) ||
    parts.length !== 2 ||
    parts.some((part) => !part || part === "." || part === "..") ||
    path.includes("\\")
  ) {
    throw new Error("Chemin média invalide.");
  }
}

async function requireUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user?.id) throw new Error("Authentification requise.");
  return data.user.id;
}

function validateFile(file: File, kind: MediaKind, bucket: MediaBucket): void {
  const maxBytes = bucket === "avatars" ? MAX_AVATAR_BYTES : MAX_MEDIA_BYTES;
  if (!file.size || file.size > maxBytes) {
    throw new Error(`Fichier vide ou trop volumineux (maximum ${Math.floor(maxBytes / 1024 / 1024)} Mio).`);
  }
  if (!MIME_BY_KIND[kind].includes(file.type)) {
    throw new Error("Format de fichier non autorisé.");
  }
  if (bucket === "avatars" && kind !== "image") {
    throw new Error("Un avatar doit être une image.");
  }
}

/**
 * Uploads to a private bucket, then records the canonical media metadata.
 * If the database insert fails, the just-uploaded object is removed.
 */
export async function uploadMedia(file: File, kind: MediaKind): Promise<UploadedMedia> {
  return uploadToBucket(file, kind, "media");
}

export async function uploadAvatar(file: File): Promise<UploadedMedia> {
  return uploadToBucket(file, "image", "avatars");
}

async function uploadToBucket(
  file: File,
  kind: MediaKind,
  bucket: MediaBucket,
): Promise<UploadedMedia> {
  validateFile(file, kind, bucket);
  const ownerId = await requireUserId();
  const id = crypto.randomUUID();
  const extension = EXTENSION_BY_MIME[file.type];
  const remotePath = `${ownerId}/${id}.${extension}`;
  assertSafePath(remotePath, ownerId);

  const { error: uploadError } = await supabase.storage.from(bucket).upload(remotePath, file, {
    contentType: file.type,
    cacheControl: "3600",
    upsert: false,
  });
  if (uploadError) throw new Error(uploadError.message);

  const { error: insertError } = await supabase.from("media").insert({
    id,
    owner_id: ownerId,
    kind,
    state: "remote",
    remote_path: remotePath,
    mime_type: file.type,
    byte_size: file.size,
  });

  if (insertError) {
    await supabase.storage.from(bucket).remove([remotePath]);
    throw new Error(insertError.message);
  }

  return { id, ownerId, kind, mimeType: file.type, byteSize: file.size, remotePath };
}

/** Returns a short-lived URL only for a live asset owned by the current user. */
export async function getMediaSignedUrl(mediaId: string): Promise<string> {
  if (!mediaId) throw new Error("Identifiant média requis.");
  const ownerId = await requireUserId();
  const { data: media, error } = await supabase
    .from("media")
    .select("id,owner_id,kind,state,remote_path,deleted_at")
    .eq("id", mediaId)
    .eq("owner_id", ownerId)
    .eq("state", "remote")
    .is("deleted_at", null)
    .maybeSingle();

  if (error || !media?.remote_path) throw new Error("Média introuvable ou inaccessible.");

  const bucket: MediaBucket = media.kind === "image" && media.remote_path.startsWith(`${ownerId}/`)
    ? "media"
    : "media";
  assertSafePath(media.remote_path, ownerId);
  const { data, error: signedError } = await supabase.storage
    .from(bucket)
    .createSignedUrl(media.remote_path, SIGNED_URL_SECONDS);
  if (signedError || !data?.signedUrl) throw new Error(signedError?.message ?? "URL temporaire indisponible.");
  return data.signedUrl;
}

/** Soft-deletes metadata first, then removes the private object. */
export async function deleteMedia(mediaId: string): Promise<void> {
  if (!mediaId) throw new Error("Identifiant média requis.");
  const ownerId = await requireUserId();
  const { data: media, error: readError } = await supabase
    .from("media")
    .select("id,owner_id,remote_path,deleted_at")
    .eq("id", mediaId)
    .eq("owner_id", ownerId)
    .is("deleted_at", null)
    .maybeSingle();

  if (readError || !media) throw new Error("Média introuvable ou inaccessible.");

  const deletedAt = Date.now();
  const { error: updateError } = await supabase
    .from("media")
    .update({ deleted_at: deletedAt, updated_at: deletedAt })
    .eq("id", mediaId)
    .eq("owner_id", ownerId);
  if (updateError) throw new Error(updateError.message);

  if (media.remote_path) {
    assertSafePath(media.remote_path, ownerId);
    const { error: storageError } = await supabase.storage.from("media").remove([media.remote_path]);
    if (storageError) {
      await supabase.from("media").update({ deleted_at: null, updated_at: Date.now() }).eq("id", mediaId).eq("owner_id", ownerId);
      throw new Error(storageError.message);
    }
  }
}

/** Attaches an uploaded image to the authenticated member's profile. */
export async function setMyAvatar(mediaId: string): Promise<void> {
  if (!mediaId) throw new Error("Identifiant média requis.");
  const ownerId = await requireUserId();
  const { data: media, error: mediaError } = await supabase
    .from("media")
    .select("id,owner_id,kind,state,remote_path,deleted_at")
    .eq("id", mediaId)
    .eq("owner_id", ownerId)
    .eq("kind", "image")
    .eq("state", "remote")
    .is("deleted_at", null)
    .maybeSingle();

  if (mediaError || !media?.remote_path) throw new Error("Image introuvable ou inaccessible.");
  assertSafePath(media.remote_path, ownerId);

  // Avatars are stored in their dedicated bucket; do not silently attach an image
  // uploaded to the general media bucket.
  const { data: avatarObject } = await supabase.storage.from("avatars").list(ownerId, {
    search: media.remote_path.slice(ownerId.length + 1),
    limit: 1,
  });
  if (!avatarObject?.length) throw new Error("Cette image n'est pas stockée dans le bucket avatars.");

  const { error } = await supabase
    .from("profiles")
    .update({ avatar_media_id: mediaId })
    .eq("id", ownerId);
  if (error) throw new Error(error.message);
}
