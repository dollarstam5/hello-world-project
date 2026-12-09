import { describe, expect, it } from "vitest";
import {
  answerScanConversation,
  buildScanSearchPlan,
  confirmScanConversation,
  startScanConversation,
} from "@eco/core-logic";

describe("Scan conversation engine", () => {
  it("asks for the missing work type without blocking on optional location", () => {
    const conversation = startScanConversation({
      id: "conversation-1",
      text: "Je cherche un emploi",
    });

    expect(conversation.stage).toBe("clarifying");
    expect(conversation.pendingQuestion?.slotId).toBe("work_type");
    expect(conversation.slots.location?.status).toBe("unknown");
  });

  it("accepts an explicit answer and requires a separate confirmation", () => {
    const started = startScanConversation({
      id: "conversation-2",
      text: "Je cherche un emploi",
    });
    const answered = answerScanConversation(started, {
      slotId: "work_type",
      value: "serveur",
    });

    expect(answered.stage).toBe("ready");
    expect(answered.pendingQuestion).toBeNull();
    expect(answered.slots.work_type).toMatchObject({
      value: "serveur",
      source: "explicit",
      status: "confirmed",
    });

    const confirmed = confirmScanConversation(answered);
    expect(confirmed.stage).toBe("confirmed");
  });

  it("does not ask for a work type already stated by the user", () => {
    const conversation = startScanConversation({
      id: "conversation-3",
      text: "Je cherche du travail de serveur ce soir",
    });

    expect(conversation.stage).toBe("ready");
    expect(conversation.pendingQuestion).toBeNull();
    expect(conversation.slots.work_type?.value).toBe("serveur");
  });

  it("does not ask for a repair target when the object is explicit", () => {
    const conversation = startScanConversation({
      id: "conversation-4",
      text: "Ma moto est en panne, il me faut un mécanicien",
    });

    expect(conversation.stage).toBe("ready");
    expect(conversation.pendingQuestion).toBeNull();
    expect(conversation.slots.repair_target?.value).toContain("moto");
  });

  it("ignores answers for slots other than the active question", () => {
    const conversation = startScanConversation({
      id: "conversation-5",
      text: "Je cherche un emploi",
    });

    expect(
      answerScanConversation(conversation, { slotId: "location", value: "Bonapriso" }),
    ).toBe(conversation);
  });

  it("builds a search plan only after explicit conversation confirmation", () => {
    const started = startScanConversation({
      id: "conversation-6",
      text: "Je veux impérativement un mécanicien disponible maintenant pour ma moto",
    });
    const confirmed = confirmScanConversation(started);

    expect(confirmed.stage).toBe("confirmed");
    const plan = buildScanSearchPlan({
      conversation: confirmed,
      radiusKm: 2,
      limit: 20,
      location: { mode: "none" },
    });

    expect(plan.version).toBe(1);
    expect(plan.filters.some((filter) => filter.mode === "strict")).toBe(true);
    expect(plan.location).toEqual({ mode: "none" });
  });
});
