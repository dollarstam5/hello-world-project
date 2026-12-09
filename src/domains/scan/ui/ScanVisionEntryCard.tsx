import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Compass, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n/useI18n";
export function ScanVisionEntryCard() {
 const { t } = useI18n();
 return <Link to="/scan/vision" className="group relative block overflow-hidden rounded-[1.75rem] border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-5 transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-7">
  <span aria-hidden className="pointer-events-none absolute -right-10 -top-12 size-40 rounded-full bg-primary/10 blur-3xl"/>
  <span className="relative flex items-start gap-4">
   <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-primary/15 bg-background text-primary"><BookOpen className="size-5"/></span>
   <span className="min-w-0 flex-1"><span className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-primary"><Compass className="size-3.5"/>{t("scan.vision.card.eyebrow")}</span><span className="block text-lg font-semibold tracking-tight">{t("scan.vision.card.title")}</span><span className="mt-2 block max-w-2xl text-sm leading-relaxed text-muted-foreground">{t("scan.vision.card.desc")}</span><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t("scan.vision.card.action")}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1"/></span></span>
   <ShieldCheck className="hidden size-5 shrink-0 text-primary/70 sm:block"/>
  </span>
 </Link>;
}