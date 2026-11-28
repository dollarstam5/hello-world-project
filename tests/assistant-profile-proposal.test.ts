import { describe, expect, it } from "vitest";
import {
  isProposalGroundedInUserMessages,
  parseAssistantProfileOutput,
  visibleAssistantText,
} from "@/modules/assistant/services/profile-proposal-parser";

describe("Vita profile proposal output", () => {
  it("extracts a valid suggestion without exposing the internal marker", () => {
    const proposal = JSON.stringify({
      field: "display_name",
      value: "Awa",
      explanation: "Vous venez de préciser le nom que vous souhaitez afficher.",
    });
    const raw = `Je peux proposer ce nom pour votre profil.\n[[VITALIS_PROFILE_PROPOSAL:${proposal}]]`;

    expect(parseAssistantProfileOutput(raw)).toEqual({
      content: "Je peux proposer ce nom pour votre profil.",
      proposal: {
        field: "display_name",
        value: "Awa",
        explanation: "Vous venez de préciser le nom que vous souhaitez afficher.",
      },
    });
  });

  it("rejects unsupported or invalid fields", () => {
    const proposal = JSON.stringify({
      field: "trust_score",
      value: "100",
      explanation: "Trust",
    });

    expect(parseAssistantProfileOutput(`Réponse. [[VITALIS_PROFILE_PROPOSAL:${proposal}]]`)).toEqual({
      content: "Réponse.",
      proposal: null,
    });
  });

  it("does not reveal a partial internal marker while streaming", () => {
    expect(visibleAssistantText("Votre nom pourrait être ajouté. [[VITALIS_PROFILE_PRO")).toBe(
      "Votre nom pourrait être ajouté.",
    );
  });

  it("grounds a display name in the member's explicit statement", () => {
    const proposal = {
      field: "display_name" as const,
      value: "Awa",
      explanation: "You said this is the name you use.",
    };

    expect(
      isProposalGroundedInUserMessages(proposal, [
        { role: "user", content: "Je m'appelle Awa." },
      ]),
    ).toBe(true);
  });

  it("does not turn a location mention into a display-name proposal", () => {
    const proposal = {
      field: "display_name" as const,
      value: "Douala",
      explanation: "You mentioned this place.",
    };

    expect(
      isProposalGroundedInUserMessages(proposal, [
        { role: "user", content: "Je vis à Douala." },
      ]),
    ).toBe(false);
  });

  it("accepts a short answer after Vita explicitly asks for the preferred name", () => {
    const proposal = {
      field: "display_name" as const,
      value: "Awa",
      explanation: "You provided the name requested.",
    };

    expect(
      isProposalGroundedInUserMessages(proposal, [
        { role: "assistant", content: "Quel nom souhaitez-vous afficher ?" },
        { role: "user", content: "Awa" },
      ]),
    ).toBe(true);
  });

  it("does not reuse an old assistant question to reinterpret a later message", () => {
    const proposal = {
      field: "display_name" as const,
      value: "Douala",
      explanation: "Suggested name.",
    };

    expect(
      isProposalGroundedInUserMessages(proposal, [
        { role: "assistant", content: "Quel nom souhaitez-vous afficher ?" },
        { role: "user", content: "Je vis à Douala." },
        { role: "assistant", content: "Parlez-moi de votre ville." },
        { role: "user", content: "Douala." },
      ]),
    ).toBe(false);
  });

  it("grounds a language proposal in an explicit language request", () => {
    const proposal = {
      field: "locale" as const,
      value: "en",
      explanation: "You asked to continue in English.",
    };

    expect(
      isProposalGroundedInUserMessages(proposal, [
        { role: "user", content: "Please answer in English." },
      ]),
    ).toBe(true);
  });

  it("rejects contact details and long numeric strings as profile names", () => {
    const emailProposal = JSON.stringify({
      field: "display_name",
      value: "awa@example.com",
      explanation: "Name",
    });
    const phoneProposal = JSON.stringify({
      field: "display_name",
      value: "+237 699 123 456",
      explanation: "Name",
    });

    expect(
      parseAssistantProfileOutput(`Texte. [[VITALIS_PROFILE_PROPOSAL:${emailProposal}]]`).proposal,
    ).toBeNull();
    expect(
      parseAssistantProfileOutput(`Texte. [[VITALIS_PROFILE_PROPOSAL:${phoneProposal}]]`).proposal,
    ).toBeNull();
  });

  it("rejects multiple proposal markers in one response", () => {
    const first = JSON.stringify({
      field: "display_name",
      value: "Awa",
      explanation: "Name",
    });
    const second = JSON.stringify({
      field: "handle",
      value: "awa",
      explanation: "Handle",
    });
    const raw =
      `Texte. [[VITALIS_PROFILE_PROPOSAL:${first}]] ` +
      `[[VITALIS_PROFILE_PROPOSAL:${second}]]`;

    expect(parseAssistantProfileOutput(raw)).toEqual({
      content: "Texte.",
      proposal: null,
    });
  });

  it("does not accept an unsupported locale", () => {
    const proposal = JSON.stringify({
      field: "locale",
      value: "de",
      explanation: "Language",
    });

    expect(parseAssistantProfileOutput(`Texte. [[VITALIS_PROFILE_PROPOSAL:${proposal}]]`)).toEqual({
      content: "Texte.",
      proposal: null,
    });
  });
  it("accepts an explicitly authored biography after Vita asks for it", () => {
    const proposal = {
      field: "bio" as const,
      value: "J'aime transmettre mes connaissances.",
      explanation: "You shared this self-description.",
    };

    expect(
      isProposalGroundedInUserMessages(proposal, [
        { role: "assistant", content: "Souhaitez-vous ajouter une courte biographie à votre profil ?" },
        { role: "user", content: "J'aime transmettre mes connaissances." },
      ]),
    ).toBe(true);
  });

  it("rejects a biography inferred from unrelated conversation", () => {
    const proposal = {
      field: "bio" as const,
      value: "Awa est une personne généreuse.",
      explanation: "Inferred from the conversation.",
    };

    expect(
      isProposalGroundedInUserMessages(proposal, [
        { role: "user", content: "J'aide parfois mes voisins." },
      ]),
    ).toBe(false);
  });

  it("rejects biographies longer than the profile limit", () => {
    const proposal = JSON.stringify({
      field: "bio",
      value: "x".repeat(501),
      explanation: "Biography",
    });

    expect(parseAssistantProfileOutput(`Texte. [[VITALIS_PROFILE_PROPOSAL:${proposal}]]`).proposal).toBeNull();
  });

});
