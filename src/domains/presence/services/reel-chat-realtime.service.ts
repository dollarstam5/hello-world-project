import { supabase } from "@/integrations/supabase/client";
import {
  parseReelChatPayload,
  reelChatTopic,
  type ReelChatMessage,
} from "@/domains/presence/model/reel-chat/reel-chat";

export type ReelChatStatus = "connecting" | "open" | "error";

export interface ReelChatChannel {
  send: (message: ReelChatMessage) => Promise<boolean>;
  close: () => void;
}

/**
 * Joins the private broadcast room of one active connection. Messages are
 * never stored: the room only relays them between the two participants,
 * which the backend authorizes while the connection stays active.
 */
export function joinReelChat(
  connectionId: string,
  onMessage: (message: ReelChatMessage) => void,
  onStatus: (status: ReelChatStatus) => void,
): ReelChatChannel {
  const channel = supabase.channel(reelChatTopic(connectionId), {
    config: { private: true, broadcast: { self: false } },
  });
  channel.on("broadcast", { event: "message" }, ({ payload }) => {
    const message = parseReelChatPayload(payload);
    if (message) onMessage(message);
  });
  channel.subscribe((status) => {
    if (status === "SUBSCRIBED") onStatus("open");
    else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") onStatus("error");
  });
  return {
    send: async (message) => {
      const result = await channel.send({ type: "broadcast", event: "message", payload: message });
      return result === "ok";
    },
    close: () => {
      void supabase.removeChannel(channel);
    },
  };
}
