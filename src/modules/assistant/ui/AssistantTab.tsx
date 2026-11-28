import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Send, Trash2 } from "lucide-react";
import { AIBubble } from "@/components/app/AIBubble";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Surface } from "@/shared/components/Surface";
import { useAuth } from "@/modules/auth";
import { useIdentity } from "@/modules/profile/model/identity";
import { useProfileService } from "@/modules/profile/application/ProfileServiceContext";
import type { IdentificationGuidance } from "@/modules/profile/services/profile.service";
import type { UdiLevel } from "@/modules/profile/model/profile";
import type { MessageKey } from "@/platform/internationalization/messages";
import { useI18n } from "@/platform/internationalization/useI18n";
import { useHybridAssistant } from "../model/useHybridAssistant";

const messageToolbarClassName = [
  "mb-2 flex items-center justify-between gap-3",
  "rounded-xl bg-muted/60 px-3 py-2",
  "text-xs text-muted-foreground",
].join(" ");

const identityLabels: Record<UdiLevel, MessageKey> = {
  guest: "identity.guest",
  identified: "identity.identified",
  verified: "identity.verified",
  trusted: "identity.trusted",
};

export function AssistantTab() {
  const { t, setLocale } = useI18n();
  const { user } = useAuth();
  const setIdentityName = useIdentity((state) => state.setDisplayName);
  const [question, setQuestion] = useState("");
  const {
    signedIn,
    authLoading,
    messages,
    pending,
    streaming,
    failure,
    send,
    reset,
    resolveProfileProposal,
  } = useHybridAssistant();
  const {
    loadCurrentProfile,
    proposeProfileUpdate,
    confirmProfileUpdate,
  } = useProfileService();
  const [identification, setIdentification] = useState<IdentificationGuidance | null>(null);
  const [proposalErrors, setProposalErrors] = useState<Record<string, boolean>>({});
  const [savingProposalId, setSavingProposalId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!signedIn) {
      setIdentification(null);
      return;
    }
    let active = true;
    void loadCurrentProfile()
      .then((result) => {
        if (active) setIdentification(result.identification);
      })
      .catch(() => {
        if (active) setIdentification(null);
      });
    return () => {
      active = false;
    };
  }, [loadCurrentProfile, signedIn]);

  useEffect(() => {
    if (!pending && !streaming) inputRef.current?.focus();
  }, [pending, streaming]);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, pending]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const value = question.trim();
    if (!value || pending || streaming) return;
    setQuestion("");
    await send(value);
  }

  async function confirmProposal(
    messageId: string,
    proposal: NonNullable<(typeof messages)[number]["profileProposal"]>,
  ) {
    const candidate = proposeProfileUpdate(
      proposal.field,
      proposal.value,
      proposal.explanation,
    );
    setSavingProposalId(messageId);
    try {
      const result = await confirmProfileUpdate(candidate, true);
      if (result.error) {
        setProposalErrors((current) => ({ ...current, [messageId]: true }));
        return;
      }
      if (proposal.field === "locale" && (proposal.value === "fr" || proposal.value === "en")) {
        setLocale(proposal.value);
      }
      if (proposal.field === "display_name" && user?.id) {
        setIdentityName(proposal.value || undefined, user.id);
      }
      setProposalErrors((current) => ({ ...current, [messageId]: false }));
      resolveProfileProposal(messageId, "saved");
    } catch {
      setProposalErrors((current) => ({ ...current, [messageId]: true }));
    } finally {
      setSavingProposalId(null);
    }
  }

  function dismissProposal(
    messageId: string,
    proposal: NonNullable<(typeof messages)[number]["profileProposal"]>,
  ) {
    const candidate = proposeProfileUpdate(
      proposal.field,
      proposal.value,
      proposal.explanation,
    );
    void confirmProfileUpdate(candidate, false);
    setProposalErrors((current) => ({ ...current, [messageId]: false }));
    resolveProfileProposal(messageId, "dismissed");
  }

  function askAboutIdentification() {
    const current = identification
      ? t(identityLabels[identification.currentLevel])
      : t("assistant.identity.notAvailable");
    const next = identification?.systemManaged
      ? t("assistant.identity.systemManaged")
      : identification?.nextStep
        ? t(identityLabels[identification.nextStep])
        : identification
          ? t("assistant.identity.noNextStep")
          : t("assistant.identity.notAvailable");
    const prompt = t("assistant.identity.prompt")
      .replace("{current}", current)
      .replace("{next}", next);
    void send(prompt);
  }

  const failureKey =
    failure === "offline"
      ? "assistant.error.offline"
      : failure === "auth_required"
        ? "assistant.error.auth"
        : failure === "rate_limited"
          ? "assistant.error.busy"
          : failure === "daily_limit"
            ? "assistant.error.daily"
            : failure === "unsafe_request"
              ? "assistant.error.sensitive"
              : failure
                ? "assistant.error.generic"
                : null;

  if (!authLoading && !signedIn) {
    return (
      <div className="space-y-4 py-4">
        <AIBubble author="assistant">{t("assistant.signInRequired")}</AIBubble>
        <Button asChild className="w-full">
          <Link to="/auth">{t("auth.signIn")}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex h-[min(68dvh,38rem)] flex-col">
      <Surface variant="sunken" padding="md" bordered className="mb-3 stack-2">
        <p className="text-sm font-semibold">{t("assistant.identity.title")}</p>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {t("assistant.identity.desc")}
        </p>
        {identification ? (
          <p className="text-xs text-muted-foreground">
            {t("profile.identity.current")}:{" "}
            <span className="font-medium text-foreground">
              {t(identityLabels[identification.currentLevel])}
            </span>
            {identification.systemManaged ? (
              <>
                {" · "}
                {t("profile.identity.systemManaged")}
              </>
            ) : identification.nextStep ? (
              <>
                {" · "}
                {t("profile.identity.next").replace(
                  "{level}",
                  t(identityLabels[identification.nextStep]),
                )}
              </>
            ) : null}
          </p>
        ) : null}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            onClick={askAboutIdentification}
            disabled={pending || streaming}
          >
            {t("assistant.identity.ask")}
          </Button>
          <Button asChild size="sm" variant="outline">
            <Link to="/espace/profil">{t("assistant.identity.manage")}</Link>
          </Button>
        </div>
      </Surface>

      <div className={messageToolbarClassName}>
        <span>{t("assistant.privacy")}</span>
        {messages.length > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={reset}
            aria-label={t("assistant.reset")}
          >
            <Trash2 aria-hidden />
          </Button>
        )}
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto py-2" aria-live="polite">
        {messages.length === 0 && <AIBubble author="assistant">{t("assistant.greeting")}</AIBubble>}
        {messages.map((message) => (
          <div key={message.id} className="space-y-1">
            <AIBubble author={message.role}>{message.content}</AIBubble>
            {message.role === "assistant" && message.source && (
              <div className="pl-9 text-[11px] text-muted-foreground">
                {message.source === "gateway"
                  ? t("assistant.source.ai")
                  : t("assistant.source.instant")}
              </div>
            )}
            {message.profileProposal ? (
              <Surface variant="elevated" padding="md" bordered className="ml-8 stack-2">
                <p className="text-sm font-semibold">{t("assistant.profileProposal.title")}</p>
                <p className="text-sm">
                  <span className="font-medium">
                    {t(
                      message.profileProposal.field === "display_name"
                        ? "profile.name"
                        : message.profileProposal.field === "handle"
                          ? "profile.handle"
                          : "profile.locale",
                    )}
                    :
                  </span>{" "}
                  {message.profileProposal.value}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {message.profileProposal.explanation}
                </p>
                {proposalErrors[message.id] ? (
                  <p role="alert" className="text-xs text-destructive">
                    {t("assistant.profileProposal.error")}
                  </p>
                ) : null}
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    loading={savingProposalId === message.id}
                    disabled={savingProposalId !== null || pending || streaming}
                    onClick={() => void confirmProposal(message.id, message.profileProposal!)}
                  >
                    {t("assistant.profileProposal.confirm")}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={savingProposalId !== null || pending || streaming}
                    onClick={() => dismissProposal(message.id, message.profileProposal!)}
                  >
                    {t("assistant.profileProposal.dismiss")}
                  </Button>
                </div>
              </Surface>
            ) : message.profileProposalStatus ? (
              <p className="pl-9 text-xs text-muted-foreground" role="status">
                {t(
                  message.profileProposalStatus === "saved"
                    ? "assistant.profileProposal.saved"
                    : "assistant.profileProposal.dismissed",
                )}
              </p>
            ) : null}
          </div>
        ))}
        {pending && (
          <AIBubble author="assistant" thinking>
            {t("assistant.thinking")}
          </AIBubble>
        )}
        {failureKey && (
          <p role="alert" className="px-2 text-sm text-destructive">
            {t(failureKey)}
          </p>
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={submit} className="flex gap-2 border-t border-border-soft pt-3">
        <Input
          ref={inputRef}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={600}
          readOnly={pending || streaming}
          placeholder={t("assistant.placeholder")}
          aria-label={t("assistant.placeholder")}
          autoComplete="off"
        />
        <Button
          type="submit"
          size="icon"
          disabled={pending || streaming || !question.trim()}
          aria-label={t("assistant.send")}
        >
          <Send aria-hidden />
        </Button>
      </form>
    </div>
  );
}
