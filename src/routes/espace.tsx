import { createFileRoute } from "@tanstack/react-router";
import { PersonalDashboard } from "@/components/experience/PersonalDashboard";

export const Route = createFileRoute("/espace")({
  head: () => ({
    meta: [
      {
        title: "Mon espace — Vitalis",
      },
      {
        name: "description",
        content: "Retrouvez vos informations et les réglages de Vitalis.",
      },
      {
        name: "robots",
        content: "noindex",
      },
      {
        property: "og:title",
        content: "Mon espace — Vitalis",
      },
      {
        property: "og:description",
        content: "Retrouvez vos informations et les réglages de Vitalis.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary",
      },
    ],
  }),
  component: PersonalDashboard,
});
