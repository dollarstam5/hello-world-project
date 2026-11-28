import type { AssistantProfileProposal } from "@eco/core-contracts";

const PROPOSAL_MARKER = "[[VITALIS_PROFILE_PROPOSAL:";
const PROPOSAL_END = "]]";

export interface ParsedAssistantProfileOutput {
  content: string;
  proposal: AssistantProfileProposal | null;
}

function isProfileProposal(value: unknown): value is AssistantProfileProposal {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  if (
    candidate.field !== "display_name" &&
    candidate.field !== "handle" &&
    candidate.field !== "locale" &&
    candidate.field !== "bio"
  ) {
    return false;
  }
  if (typeof candidate.value !== "string" || typeof candidate.explanation !== "string") {
    return false;
  }

  const normalized = candidate.value.trim();
  const maxLength =
    candidate.field === "display_name" ? 40 : candidate.field === "bio" ? 500 : 80;
  if (
    !normalized ||
    normalized.length > maxLength ||
    /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(normalized) ||
    /https?:\/\//i.test(normalized) ||
    /\+?\d[\d\s().-]{7,}\d/.test(normalized)
  ) {
    return false;
  }
  if (candidate.field === "locale" && normalized !== "fr" && normalized !== "en") {
    return false;
  }
  return candidate.explanation.trim().length > 0 && candidate.explanation.length <= 240;
}

/** Remove Vita's internal marker from the visible text and validate its proposal. */
export function parseAssistantProfileOutput(raw: string): ParsedAssistantProfileOutput {
  const markerIndex = raw.indexOf(PROPOSAL_MARKER);
  if (markerIndex < 0) return { content: raw.trim(), proposal: null };
  if (raw.indexOf(PROPOSAL_MARKER, markerIndex + PROPOSAL_MARKER.length) >= 0) {
    return { content: raw.slice(0, markerIndex).trim(), proposal: null };
  }

  const endIndex = raw.indexOf(PROPOSAL_END, markerIndex + PROPOSAL_MARKER.length);
  const visible = raw.slice(0, markerIndex).trim();
  if (endIndex < 0) return { content: visible, proposal: null };

  const payload = raw.slice(markerIndex + PROPOSAL_MARKER.length, endIndex).trim();
  try {
    const parsed: unknown = JSON.parse(payload);
    return {
      content: visible,
      proposal: isProfileProposal(parsed)
        ? {
            field: parsed.field,
            value: parsed.value.trim(),
            explanation: parsed.explanation.trim(),
          }
        : null,
    };
  } catch {
    return { content: visible, proposal: null };
  }
}

/**
 * Defense in depth: only accept values that the person actually supplied in
 * their own messages. The model cannot create profile facts from inference.
 */
export function isProposalGroundedInUserMessages(
  proposal: AssistantProfileProposal,
  messages: readonly { role: string; content: string }[],
): boolean {
  const value = proposal.value.toLocaleLowerCase();
  let userMessageIndex = -1;

  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (message.role === "user" && message.content.toLocaleLowerCase().includes(value)) {
      userMessageIndex = index;
      break;
    }
  }

  if (userMessageIndex < 0) return false;
  const userText = messages[userMessageIndex].content.toLocaleLowerCase();
  let previousAssistantText = "";
  for (let index = userMessageIndex - 1; index >= 0; index -= 1) {
    if (messages[index].role === "assistant") {
      previousAssistantText = messages[index].content.toLocaleLowerCase();
      break;
    }
  }

  const assistantAskedForField =
    proposal.field === "display_name"
      ? [
          "nom affiché",
          "votre nom",
          "quel nom",
          "what name",
          "display name",
          "call you",
        ].some((term) => previousAssistantText.includes(term))
      : proposal.field === "handle"
        ? [
            "identifiant public",
            "pseudo",
            "handle",
            "username",
            "nom d'utilisateur",
          ].some((term) => previousAssistantText.includes(term))
        : proposal.field === "bio"
          ? [
              "biographie",
              "présentation",
              "à propos de moi",
              "parlez-moi de vous",
              "about me",
              "my bio",
              "biography",
              "introduce yourself",
            ].some((term) => previousAssistantText.includes(term))
          : [
              "langue",
              "language",
              "parler en",
              "speak in",
              "respond in",
              "répondre en",
              "en anglais",
              "en français",
              "in english",
              "in french",
            ].some((term) => previousAssistantText.includes(term));

  if (proposal.field === "display_name") {
    return (
      assistantAskedForField ||
      [
        "je m'appelle",
        "mon nom est",
        "mon nom c'est",
        "appele-moi",
        "appelle-moi",
        "my name is",
        "call me",
        "i'm called",
        "go by",
        "prefer to be called",
      ].some((term) => userText.includes(term))
    );
  }

  if (proposal.field === "bio") {
    return (
      assistantAskedForField ||
      [
        "ma biographie",
        "ma présentation",
        "à propos de moi",
        "my biography",
        "my bio",
        "about me",
      ].some((term) => userText.includes(term))
    );
  }

  if (proposal.field === "handle") {
    return (
      assistantAskedForField ||
      [
        "mon identifiant",
        "mon pseudo",
        "mon nom d'utilisateur",
        "my handle",
        "my username",
        "username is",
      ].some((term) => userText.includes(term))
    );
  }

  const languageTerms =
    proposal.value === "fr"
      ? ["français", "francais", "french"]
      : ["anglais", "english"];
  return (
    languageTerms.some((term) => userText.includes(term)) &&
    (assistantAskedForField ||
      [
        "langue",
        "language",
        "parle",
        "speak",
        "réponds",
        "respond",
        "switch to",
        "change",
        "prefer",
        "préfère",
        "answer in",
        "use english",
        "use french",
        "en anglais",
        "en français",
        "in english",
        "in french",
      ].some((term) => userText.includes(term)))
  );
}/**
 * Keep a partial internal marker out of the streamed UI while Vita is still
 * generating the rest of the response.
 */
export function visibleAssistantText(raw: string): string {
  const markerIndex = raw.indexOf(PROPOSAL_MARKER);
  if (markerIndex >= 0) return raw.slice(0, markerIndex).trimEnd();

  for (let length = PROPOSAL_MARKER.length - 1; length > 0; length -= 1) {
    const partial = PROPOSAL_MARKER.slice(0, length);
    if (raw.endsWith(partial)) return raw.slice(0, -length).trimEnd();
  }
  return raw;
}
