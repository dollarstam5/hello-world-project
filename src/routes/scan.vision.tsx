import { createFileRoute } from "@tanstack/react-router";
import { ScanVisionPage } from "@/domains/scan/ui/ScanVisionPage";
export const Route = createFileRoute("/scan/vision")({
 head: () => ({ meta: [{ title: "Vision Scan — Vitalis" }, { name: "description", content: "Le fonctionnement, les résultats, la confidentialité et les limites de Scan." }] }),
 component: ScanVisionPage,
});
