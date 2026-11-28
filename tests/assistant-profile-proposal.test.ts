import { describe, expect, it } from "vitest";
import {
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

  it("does not accept an unsupported locale", () => {
    const raw =
      'Texte. [[VITALIS_PROFILE_PROPOSAL:{"field":"locale","value":"de","explanation":"Language"}]]';

    expect(parseAssistantProfileOutput(raw)).toEqual({
      content: "Texte.",
      proposal: null,
    });
  });
});
