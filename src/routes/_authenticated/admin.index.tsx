import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({
    meta: [
      {
        title: "Tableau de bord de gestion — Vitalis",
      },
      {
        name: "description",
        content: "Consultez les modules de gestion de Vitalis.",
      },
      {
        name: "robots",
        content: "noindex",
      },
      {
        property: "og:title",
        content: "Tableau de bord de gestion — Vitalis",
      },
      {
        property: "og:description",
        content: "Consultez les modules de gestion de Vitalis.",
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
});
