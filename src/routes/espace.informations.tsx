import { createFileRoute } from "@tanstack/react-router";
import { AccountInformationPage } from "@/components/experience/AccountInformationPage";

export const Route = createFileRoute("/espace/informations")({
  head: () => ({
    meta: [
      {
        title: "Mes informations — Vitalis",
      },
      {
        name: "description",
        content: "Consultez les informations de votre compte Vitalis.",
      },
      {
        name: "robots",
        content: "noindex",
      },
      {
        property: "og:title",
        content: "Mes informations — Vitalis",
      },
      {
        property: "og:description",
        content: "Consultez les informations de votre compte Vitalis.",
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
  component: AccountInformationPage,
});
