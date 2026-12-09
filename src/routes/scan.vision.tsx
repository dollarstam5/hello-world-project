import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";

export const Route = createFileRoute("/scan/vision")({
  head: () => ({
    meta: [
      { title: "Vision Scan — Vitalis" },
      {
        name: "description",
        content: "Le fonctionnement, les résultats, la confidentialité et les limites de Scan.",
      },
    ],
  }),
  component: lazyRouteComponent(
    () => import("@/domains/scan/ui/ScanVisionPage"),
    "ScanVisionPage",
  ),
});
