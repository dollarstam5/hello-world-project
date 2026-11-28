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
    candidate.field !== "locale"
  ) {
    return false;
  }
  if (typeof candidate.value !== "string" || typeof candidate.explanation !== "string") {
    return false;
  }

  const normalized = candidate.value.trim();
  if (!normalized || normalized.length > (candidate.field === "display_name" ? 40 : 80)) {
    return false;
  }
  if (candidate.field === "locale" && normalized !== "fr" && normalized !== "en") {
    return false;
  }
  return candidate.explanation.trim().length > 0 && candidate.explanation.length <= 240;
}

/** Remove Vita's internal marker from the visible text and validate its proposal. */
export function parseAssistantProfileOutput(raw: string): ParsedAssistantProfileOutput {
  const markerIndex = raw.lastIndexOf(PROPOSAL_MARKER);
  if (markerIndex < 0) return { content: raw.trim(), proposal: null };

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
  const userText = messages
    .filter((message) => message.role === "user")
    .map((message) => message.content.toLocaleLowerCase())
    .join("\\n");

  if (proposal.field === "locale") {
    const languageTerms =
      proposal.value === "fr"
        ? ["français", "francais", "french", "en français", "in french"]
        : ["anglais", "english", "en anglais", "in english"];
    return languageTerms.some((term) => userText.includes(term));
  }

  return userText.includes(proposal.value.toLocaleLowerCase());
}

/**
 * Keep a partial internal marker out of the streamed UI while Vita is still
 * generating the rest of the response.
 */
export function visibleAssistantText(raw: string): string {
  const markerIndex = raw.lastIndexOf(PROPOSAL_MARKER);
  if (markerIndex >= 0) return raw.slice(0, markerIndex).trimEnd();

  for (let length = PROPOSAL_MARKER.length - 1; length > 0; length -= 1) {
    const partial = PROPOSAL_MARKER.slice(0, length);
    if (raw.endsWith(partial)) return raw.slice(0, -length).trimEnd();
  }
  return raw;
}
