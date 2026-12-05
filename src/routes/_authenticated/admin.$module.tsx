import { createFileRoute, notFound } from "@tanstack/react-router";
import { MANAGEMENT_MODULES } from "@eco/core-contracts";

export const Route = createFileRoute("/_authenticated/admin/$module")({
  head: () => ({
    meta: [
      {
        title: "Module de gestion — Vitalis",
      },
      {
        name: "description",
        content: "Consultez le module de gestion sélectionné dans Vitalis.",
      },
      {
        name: "robots",
        content: "noindex",
      },
      {
        property: "og:title",
        content: "Module de gestion — Vitalis",
      },
      {
        property: "og:description",
        content: "Consultez le module de gestion sélectionné dans Vitalis.",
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
  beforeLoad: ({ params }) => {
    if (!(MANAGEMENT_MODULES as readonly string[]).includes(params.module)) throw notFound();
  },
});
