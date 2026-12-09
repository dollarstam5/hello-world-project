import { Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Compass, Eye, MapPin, ShieldCheck, Sparkles, Target, Brain, Database, ListChecks, Lightbulb, Rocket, MessageSquareText, Network } from "lucide-react";
import { useI18n } from "@/lib/i18n/useI18n";

const flowSteps = [
  ["scan.detail.flow.step1.title", "scan.detail.flow.step1.body"],
  ["scan.detail.flow.step2.title", "scan.detail.flow.step2.body"],
  ["scan.detail.flow.step3.title", "scan.detail.flow.step3.body"],
  ["scan.detail.flow.step4.title", "scan.detail.flow.step4.body"],
  ["scan.detail.flow.step5.title", "scan.detail.flow.step5.body"],
  ["scan.detail.flow.step6.title", "scan.detail.flow.step6.body"],
] as const;

const sections = [
  { Icon: Compass, id: "what", title: "scan.detail.what.title", body: "scan.detail.what.body", takeaway: "scan.detail.what.takeaway", eyebrow: "scan.detail.what.eyebrow" },
  { Icon: Target, id: "needs", title: "scan.detail.needs.title", body: "scan.detail.needs.body", takeaway: "scan.detail.needs.takeaway", eyebrow: "scan.detail.needs.eyebrow" },
  { Icon: BookOpen, id: "flow", title: "scan.detail.flow.title", body: "scan.detail.flow.body", takeaway: "scan.detail.flow.takeaway", eyebrow: "scan.detail.flow.eyebrow" },
  { Icon: Brain, id: "interpretation", title: "scan.detail.interpretation.title", body: "scan.detail.interpretation.body", takeaway: "scan.detail.interpretation.takeaway", eyebrow: "scan.detail.interpretation.eyebrow" },
  { Icon: MapPin, id: "area", title: "scan.detail.area.title", body: "scan.detail.area.body", takeaway: "scan.detail.area.takeaway", eyebrow: "scan.detail.area.eyebrow" },
  { Icon: Database, id: "sources", title: "scan.detail.sources.title", body: "scan.detail.sources.body", takeaway: "scan.detail.sources.takeaway", eyebrow: "scan.detail.sources.eyebrow" },
  { Icon: ListChecks, id: "qualification", title: "scan.detail.qualification.title", body: "scan.detail.qualification.body", takeaway: "scan.detail.qualification.takeaway", eyebrow: "scan.detail.qualification.eyebrow" },
  { Icon: Eye, id: "read", title: "scan.detail.read.title", body: "scan.detail.read.body", takeaway: "scan.detail.read.takeaway", eyebrow: "scan.detail.read.eyebrow" },
  { Icon: Lightbulb, id: "alternatives", title: "scan.detail.alternatives.title", body: "scan.detail.alternatives.body", takeaway: "scan.detail.alternatives.takeaway", eyebrow: "scan.detail.alternatives.eyebrow" },
  { Icon: Sparkles, id: "limits", title: "scan.detail.limits.title", body: "scan.detail.limits.body", takeaway: "scan.detail.limits.takeaway", eyebrow: "scan.detail.limits.eyebrow" },
  { Icon: ShieldCheck, id: "privacy", title: "scan.detail.privacy.title", body: "scan.detail.privacy.body", takeaway: "scan.detail.privacy.takeaway", eyebrow: "scan.detail.privacy.eyebrow" },
  { Icon: Rocket, id: "roadmap", title: "scan.detail.roadmap.title", body: "scan.detail.roadmap.body", takeaway: "scan.detail.roadmap.takeaway", eyebrow: "scan.detail.roadmap.eyebrow" },
  { Icon: MessageSquareText, id: "examples", title: "scan.detail.examples.title", body: "scan.detail.examples.body", takeaway: "scan.detail.examples.takeaway", eyebrow: "scan.detail.examples.eyebrow" },
  { Icon: Network, id: "engines", title: "scan.detail.engines.title", body: "scan.detail.engines.body", takeaway: "scan.detail.engines.takeaway", eyebrow: "scan.detail.engines.eyebrow" },
] as const;

export function ScanVisionPage() {
  const { t } = useI18n();

  return (
    <main className="page-shell space-y-7 pb-12 sm:space-y-10">
      <header className="relative isolate overflow-hidden rounded-[2rem] border border-primary/15 bg-gradient-to-br from-primary/15 via-card to-card px-5 py-8 sm:px-10 sm:py-12">
        <div aria-hidden className="absolute -right-16 -top-20 size-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative max-w-3xl">
          <Link to="/scan" className="mb-7 inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <ArrowLeft className="size-4" />
            {t("scan.vision.back")}
          </Link>
          <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            <Compass className="size-4" />
            {t("scan.detail.eyebrow")}
          </div>
          <h1 className="text-fluid-display-lg font-semibold tracking-tight">{t("scan.detail.title")}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{t("scan.detail.subtitle")}</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t("scan.detail.introNote")}</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-4 py-2 text-xs text-muted-foreground">
            <ShieldCheck className="size-4 text-primary" />
            {t("scan.vision.page.scope")}
          </p>
        </div>
      </header>

      <nav id="scan-detail-navigation" aria-label={t("scan.detail.title")} className="rounded-2xl border border-border/70 bg-card/80 p-3 shadow-sm sm:p-4">
        <div className="mb-3 flex items-center justify-between gap-3 px-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{t("scan.detail.index.title")}</p>
          <span className="text-xs tabular-nums text-muted-foreground">{t("scan.detail.index.count")}</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {sections.map(({ id, title }, index) => (
            <a key={id} href={`#scan-detail-${id}`} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-border/70 bg-background px-3 text-sm font-medium text-muted-foreground transition hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className="text-xs tabular-nums text-primary">{String(index + 1).padStart(2, "0")}</span>
              {t(title)}
            </a>
          ))}
        </div>
      </nav>

      <section className="grid gap-4 sm:grid-cols-2">
        {sections.map(({ Icon, id, title, body, takeaway, eyebrow }, index) => (
          <article id={`scan-detail-${id}`} key={id} className="scroll-mt-6 rounded-3xl border border-border/70 bg-card p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex items-center justify-between gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary"><Icon className="size-5" /></span>
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold tabular-nums text-muted-foreground">{String(index + 1).padStart(2, "0")} / 06</span>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{String(index + 1).padStart(2, "0")} · {t("scan.detail.sectionLabel")}</p>
            <h2 className="mt-2 text-lg font-semibold tracking-tight">{t(title)}</h2>
            {id === "flow" ? (
              <ol className="mt-4 space-y-3">
                {flowSteps.map(([stepTitle, stepBody], stepIndex) => (
                  <li key={stepTitle} className="flex gap-3 rounded-2xl border border-border/60 bg-muted/35 p-3 sm:p-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-primary/10 text-xs font-bold tabular-nums text-primary">{stepIndex + 1}</span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold">{t(stepTitle)}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(stepBody)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{t(body)}</p>
            )}
            <div className="mt-5 rounded-2xl border border-primary/15 bg-primary/5 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">{t("scan.detail.takeaway.label")}</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/85">{t(takeaway)}</p>
            </div>
            <a href="#scan-detail-navigation" className="mt-5 inline-flex min-h-9 items-center text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {t("scan.detail.backToIndex")}
            </a>
          </article>
        ))}
      </section>

      <footer className="rounded-3xl border border-primary/20 bg-primary/5 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
        <div>
          <h2 className="font-semibold">{t("scan.vision.page.footerTitle")}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("scan.vision.page.footerDesc")}</p>
        </div>
        <Link to="/scan" className="mt-4 inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground sm:mt-0">{t("scan.vision.backToScan")}</Link>
      </footer>
    </main>
  );
}
