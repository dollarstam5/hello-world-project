import { createFileRoute } from "@tanstack/react-router";
import { ResetPasswordView } from "@/domains/auth/ui/ResetPasswordView";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Nouveau mot de passe — Vitalis" },
      {
        name: "description",
        content: "Choisissez un nouveau mot de passe pour votre compte Vitalis.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:title", content: "Nouveau mot de passe — Vitalis" },
      {
        property: "og:description",
        content: "Choisissez un nouveau mot de passe pour votre compte Vitalis.",
      },
    ],
  }),
  component: ResetPasswordView,
});
