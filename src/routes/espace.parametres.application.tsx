import { createFileRoute } from "@tanstack/react-router";
import { ApplicationSettingsPage } from "@/components/experience/ApplicationSettingsPage";

export const Route = createFileRoute("/espace/parametres/application")({
  head: () => ({
    meta: [
      {
        title: "Paramètres de l’application — Vitalis",
      },
      {
        name: "description",
        content: "Gérez vos préférences pour l’application Vitalis.",
      },
      {
        name: "robots",
        content: "noindex",
      },
      {
        property: "og:title",
        content: "Paramètres de l’application — Vitalis",
      },
      {
        property: "og:description",
        content: "Gérez vos préférences pour l’application Vitalis.",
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
  component: ApplicationSettingsPage,
});
