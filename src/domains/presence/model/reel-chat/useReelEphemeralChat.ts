import { useCallback, useEffect, useRef, useState } from "react";
import {
  joinReelChat,
  type ReelChatChannel,
  type ReelChatStatus,
} from "@/domains/presence/services/reel-chat-realtime.service";
import {
  appendReelChatMessage,
  normalizeReelChatText,
  type ReelChatMessage,
} from "./reel-chat";

/** Live-only chat for one active connection; state is dropped on close. */
export function useReelEphemeralChat(connectionId: string | null, selfId: string | null) {
  const [messages, setMessages] = useState<ReelChatMessage[]>([]);
  const [status, setStatus] = useState<ReelChatStatus>("connecting");
  const channelRef = useRef<ReelChatChannel | null>(null);

  useEffect(() => {
    setMessages([]);
    if (!connectionId || !selfId) return;
    setStatus("connecting");
    const channel = joinReelChat(
      connectionId,
      (message) => setMessages((current) => appendReelChatMessage(current, message)),
      setStatus,
    );
    channelRef.current = channel;
    return () => {
      channel.close();
      channelRef.current = null;
      setMessages([]);
    };
  }, [connectionId, selfId]);

  const send = useCallback(
    async (draft: string) => {
      const text = normalizeReelChatText(draft);
      const channel = channelRef.current;
      if (!text || !channel || !selfId) return false;
      const message: ReelChatMessage = {
        id: crypto.randomUUID(),
        senderId: selfId,
        text,
        sentAt: Date.now(),
      };
      const delivered = await channel.send(message);
      if (delivered) setMessages((current) => appendReelChatMessage(current, message));
      return delivered;
    },
    [selfId],
  );

  return { messages, status, send };
}
