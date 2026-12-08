/** Ephemeral post-bip chat rules: nothing is persisted, everything is bounded. */
export const REEL_CHAT_MAX_LENGTH = 280;
export const REEL_CHAT_MAX_MESSAGES = 50;

export interface ReelChatMessage {
  id: string;
  senderId: string;
  text: string;
  sentAt: number;
}

export function reelChatTopic(connectionId: string): string {
  return `reel-chat:${connectionId}`;
}

/** Trims and validates a draft; returns null when it must not be sent. */
export function normalizeReelChatText(raw: string): string | null {
  const text = raw.replace(/\s+/g, " ").trim();
  if (!text || text.length > REEL_CHAT_MAX_LENGTH) return null;
  return text;
}

/** Rebuilds a minimal message from an untrusted broadcast payload. */
export function parseReelChatPayload(payload: unknown): ReelChatMessage | null {
  if (!payload || typeof payload !== "object") return null;
  const value = payload as Record<string, unknown>;
  const { id, senderId, text, sentAt } = value;
  if (typeof id !== "string" || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  if (typeof senderId !== "string" || !/^[0-9a-f-]{36}$/i.test(senderId)) return null;
  if (typeof sentAt !== "number" || !Number.isFinite(sentAt)) return null;
  const normalized = typeof text === "string" ? normalizeReelChatText(text) : null;
  if (!normalized) return null;
  return { id, senderId, text: normalized, sentAt };
}

/** Appends without duplicates and keeps only the most recent messages. */
export function appendReelChatMessage(
  messages: readonly ReelChatMessage[],
  message: ReelChatMessage,
): ReelChatMessage[] {
  if (messages.some((existing) => existing.id === message.id)) return [...messages];
  return [...messages, message].slice(-REEL_CHAT_MAX_MESSAGES);
}
