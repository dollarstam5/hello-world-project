import { createFileRoute } from "@tanstack/react-router";
import { ProfileManagementPage } from "@/components/experience/ProfileManagementPage";

export const Route = createFileRoute("/espace/profil")({
  head: () => ({
    meta: [
      {
        title: "Mon profil — Vitalis",
      },
      {
        name: "description",
        content: "Consultez et gérez votre profil Vitalis.",
      },
      {
        name: "robots",
        content: "noindex",
      },
      {
        property: "og:title",
        content: "Mon profil — Vitalis",
      },
      {
        property: "og:description",
        content: "Consultez et gérez votre profil Vitalis.",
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
  component: ProfileManagementPage,
});
