import { describe, expect, it } from "vitest";
import {
  isProposalGroundedInUserMessages,
  parseAssistantProfileOutput,
  visibleAssistantText,
} from "@/modules/assistant/services/profile-proposal-parser";

describe("Vita profile proposal output", () => {
  it("extracts a valid suggestion without exposing the internal marker", () => {
    const raw =
      "Je peux proposer ce nom pour votre profil.\n" +
      '[[VITALIS_PROFILE_PROPOSAL:{"field":"display_name","value":"Awa","explanation":"Vous venez de préciser le nom que vous souhaitez afficher."}]]';

    expect(parseAssistantProfileOutput(raw)).toEqual({
      content: "Je peux proposer ce nom pour votre profil.",
      proposal: {
        field: "display_name",
        value: "Awa",
        explanation: "Vous venez de préciser le nom que vous souhaitez afficher.",
      },
    });
  });

  it("rejects unsupported or invalid values", () => {
    const raw =
      'Réponse. [[VITALIS_PROFILE_PROPOSAL:{"field":"trust_score","value":"100","explanation":"Trust"}]]';

    expect(parseAssistantProfileOutput(raw)).toEqual({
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
    const email = `Texte. [[VITALIS_PROFILE_PROPOSAL:${emailProposal}]]`;
    const phone = `Texte. [[VITALIS_PROFILE_PROPOSAL:${phoneProposal}]]`;

    expect(parseAssistantProfileOutput(email).proposal).toBeNull();
    expect(parseAssistantProfileOutput(phone).proposal).toBeNull();
  });

  it("does not accept an unsupported locale", () => {
    const raw =
      'Texte. [[VITALIS_PROFILE_PROPOSAL:{"field":"locale","value":"de","explanation":"Language"}]]';

    expect(parseAssistantProfileOutput(raw)).toEqual({
      content: "Texte.",
      proposal: null,
    });
  });
});
