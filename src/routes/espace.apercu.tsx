import { createFileRoute } from "@tanstack/react-router";
import { PublicProfilePreviewPage } from "@/components/experience/PublicProfilePreviewPage";

export const Route = createFileRoute("/espace/apercu")({
  head: () => ({
    meta: [
      {
        title: "Aperçu du profil — Vitalis",
      },
      {
        name: "description",
        content: "Consultez la présentation publique de votre profil Vitalis.",
      },
      {
        name: "robots",
        content: "noindex",
      },
      {
        property: "og:title",
        content: "Aperçu du profil — Vitalis",
      },
      {
        property: "og:description",
        content: "Consultez la présentation publique de votre profil Vitalis.",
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
  component: PublicProfilePreviewPage,
});
