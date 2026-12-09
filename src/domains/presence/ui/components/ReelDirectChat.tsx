import { useState, type FormEvent } from "react";
import { Send, X } from "lucide-react";
import { haptic } from "@/platform/device/haptics";
import { useI18n } from "@/lib/i18n/useI18n";
import { useReelEphemeralChat } from "@/domains/presence/model/reel-chat/useReelEphemeralChat";
import { REEL_CHAT_MAX_LENGTH } from "@/domains/presence/model/reel-chat/reel-chat";

type Props = {
  connectionId: string;
  selfId: string;
  partnerName: string;
  onClose: () => void;
};

export function ReelDirectChat({ connectionId, selfId, partnerName, onClose }: Props) {
  const { t } = useI18n();
  const { messages, status, send } = useReelEphemeralChat(connectionId, selfId);
  const [draft, setDraft] = useState("");
  const [failed, setFailed] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const delivered = await send(draft);
    setFailed(!delivered);
    if (delivered) {
      haptic.tap();
      setDraft("");
    }
  };

  return (
    <section className="reel-chat" aria-label={t("reel.chat.title")}>
      <header className="reel-chat__header">
        <span className="min-w-0">
          <strong className="truncate">{partnerName}</strong>
          <small>{t("reel.chat.ephemeral")}</small>
        </span>
        <button type="button" onClick={onClose} aria-label={t("reel.chat.close")}>
          <X aria-hidden="true" />
        </button>
      </header>
      <ol className="reel-chat__messages" aria-live="polite">
        {messages.length === 0 && <li className="reel-chat__empty">{t("reel.chat.empty")}</li>}
        {messages.map((message) => (
          <li
            key={message.id}
            className={
              message.senderId === selfId ? "reel-chat__bubble is-self" : "reel-chat__bubble"
            }
          >
            {message.text}
          </li>
        ))}
      </ol>
      {status !== "open" && (
        <p className="reel-panel__note" role="status">
          {status === "error" ? t("reel.chat.unavailable") : t("reel.chat.connecting")}
        </p>
      )}
      {failed && (
        <p className="reel-panel__note" role="status">
          {t("reel.chat.sendFailed")}
        </p>
      )}
      <form className="reel-chat__composer" onSubmit={(event) => void handleSubmit(event)}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={REEL_CHAT_MAX_LENGTH}
          placeholder={t("reel.chat.placeholder")}
          aria-label={t("reel.chat.placeholder")}
          disabled={status !== "open"}
        />
        <button
          type="submit"
          aria-label={t("reel.chat.send")}
          disabled={status !== "open" || !draft.trim()}
        >
          <Send aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}
