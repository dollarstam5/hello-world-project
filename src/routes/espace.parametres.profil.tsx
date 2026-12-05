import { createFileRoute } from "@tanstack/react-router";
import { ProfileVisibilitySettingsPage } from "@/components/experience/ProfileVisibilitySettingsPage";

export const Route = createFileRoute("/espace/parametres/profil")({
  head: () => ({
    meta: [
      {
        title: "Paramètres du profil — Vitalis",
      },
      {
        name: "description",
        content: "Gérez la visibilité de votre profil Vitalis.",
      },
      {
        name: "robots",
        content: "noindex",
      },
      {
        property: "og:title",
        content: "Paramètres du profil — Vitalis",
      },
      {
        property: "og:description",
        content: "Gérez la visibilité de votre profil Vitalis.",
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
  component: ProfileVisibilitySettingsPage,
});
