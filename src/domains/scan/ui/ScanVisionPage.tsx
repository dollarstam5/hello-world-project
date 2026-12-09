/* eslint-disable max-lines -- This is a long-form, section-driven guide. Its content is keyed in the translation catalog and rendered from a single navigable section index. */
import { Link } from "@tanstack/react-router";
import {
  Baby,
  Accessibility,
  CookingPot,
  House,
  BriefcaseBusiness,
  HardHat,
  ShoppingBasket,
  Wrench,
  Scissors,
  Utensils,
  Trees,
  Truck,
  GraduationCap,
  CalendarDays,
  ChefHat,
  Car,
  HandHelping,
  Clock,
  ArrowLeft,
  BookOpen,
  Compass,
  Eye,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
  Brain,
  Database,
  ListChecks,
  Lightbulb,
  Rocket,
  MessageSquareText,
  Network,
  MessageCircle,
  SearchCheck,
  Layers3,
  Scale,
  HeartHandshake,
  Zap,
  Heart,
  Users,
  Store,
  MapPinned,
  WandSparkles,
  SlidersHorizontal,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/useI18n";

const flowCards = [
  {
    Icon: MessageCircle,
    id: "express",
    title: "scan.detail.flow.card.express.title",
    body: "scan.detail.flow.card.express.body",
  },
  {
    Icon: Brain,
    id: "intent",
    title: "scan.detail.flow.card.intent.title",
    body: "scan.detail.flow.card.intent.body",
  },
  {
    Icon: SlidersHorizontal,
    id: "clarify",
    title: "scan.detail.flow.card.clarify.title",
    body: "scan.detail.flow.card.clarify.body",
  },
  {
    Icon: MapPinned,
    id: "target",
    title: "scan.detail.flow.card.target.title",
    body: "scan.detail.flow.card.target.body",
  },
  {
    Icon: SearchCheck,
    id: "explore",
    title: "scan.detail.flow.card.explore.title",
    body: "scan.detail.flow.card.explore.body",
  },
  {
    Icon: Lightbulb,
    id: "explain",
    title: "scan.detail.flow.card.explain.title",
    body: "scan.detail.flow.card.explain.body",
  },
  {
    Icon: HeartHandshake,
    id: "choose",
    title: "scan.detail.flow.card.choose.title",
    body: "scan.detail.flow.card.choose.body",
  },
] as const;

const whatCards = [
  {
    Icon: MessageCircle,
    id: "conversation",
    title: "scan.detail.what.card.conversation.title",
    body: "scan.detail.what.card.conversation.body",
  },
  {
    Icon: SearchCheck,
    id: "intent",
    title: "scan.detail.what.card.intent.title",
    body: "scan.detail.what.card.intent.body",
  },
  {
    Icon: Layers3,
    id: "signal",
    title: "scan.detail.what.card.signal.title",
    body: "scan.detail.what.card.signal.body",
  },
  {
    Icon: Scale,
    id: "catalog",
    title: "scan.detail.what.card.catalog.title",
    body: "scan.detail.what.card.catalog.body",
  },
  {
    Icon: Compass,
    id: "guarantee",
    title: "scan.detail.what.card.guarantee.title",
    body: "scan.detail.what.card.guarantee.body",
  },
  {
    Icon: HeartHandshake,
    id: "trust",
    title: "scan.detail.what.card.trust.title",
    body: "scan.detail.what.card.trust.body",
  },
] as const;

const needsCards = [
  {
    Icon: Zap,
    id: "immediate",
    title: "scan.detail.needs.card.help.title",
    body: "scan.detail.needs.card.help.body",
  },
  {
    Icon: Heart,
    id: "personal",
    title: "scan.detail.needs.card.goods.title",
    body: "scan.detail.needs.card.goods.body",
  },
  {
    Icon: Sparkles,
    id: "desire",
    title: "scan.detail.needs.card.services.title",
    body: "scan.detail.needs.card.services.body",
  },
  {
    Icon: Users,
    id: "company",
    title: "scan.detail.needs.card.timing.title",
    body: "scan.detail.needs.card.timing.body",
  },
  {
    Icon: Store,
    id: "sell",
    title: "scan.detail.needs.card.place.title",
    body: "scan.detail.needs.card.place.body",
  },
  {
    Icon: MapPinned,
    id: "target",
    title: "scan.detail.needs.card.clarity.title",
    body: "scan.detail.needs.card.clarity.body",
  },
  {
    Icon: WandSparkles,
    id: "unusual",
    title: "scan.detail.needs.card.unusual.title",
    body: "scan.detail.needs.card.unusual.body",
  },
  {
    Icon: SlidersHorizontal,
    id: "details",
    title: "scan.detail.needs.card.details.title",
    body: "scan.detail.needs.card.details.body",
  },
] as const;

const interpretationCards = [
  {
    Icon: MessageSquareText,
    id: "source",
    title: "scan.detail.interpretation.card.source.title",
    body: "scan.detail.interpretation.card.source.body",
  },
  {
    Icon: Brain,
    id: "extraction",
    title: "scan.detail.interpretation.card.extraction.title",
    body: "scan.detail.interpretation.card.extraction.body",
  },
  {
    Icon: Target,
    id: "explicit",
    title: "scan.detail.interpretation.card.explicit.title",
    body: "scan.detail.interpretation.card.explicit.body",
  },
  {
    Icon: Layers3,
    id: "context",
    title: "scan.detail.interpretation.card.context.title",
    body: "scan.detail.interpretation.card.context.body",
  },
  {
    Icon: Eye,
    id: "uncertainty",
    title: "scan.detail.interpretation.card.uncertainty.title",
    body: "scan.detail.interpretation.card.uncertainty.body",
  },
  {
    Icon: ListChecks,
    id: "correction",
    title: "scan.detail.interpretation.card.correction.title",
    body: "scan.detail.interpretation.card.correction.body",
  },
] as const;

const areaCards = [
  {
    Icon: MapPin,
    id: "reference",
    title: "scan.detail.area.card.reference.title",
    body: "scan.detail.area.card.reference.body",
  },
  {
    Icon: SlidersHorizontal,
    id: "radius",
    title: "scan.detail.area.card.radius.title",
    body: "scan.detail.area.card.radius.body",
  },
  {
    Icon: Target,
    id: "adaptation",
    title: "scan.detail.area.card.adaptation.title",
    body: "scan.detail.area.card.adaptation.body",
  },
  {
    Icon: Compass,
    id: "distance",
    title: "scan.detail.area.card.distance.title",
    body: "scan.detail.area.card.distance.body",
  },
  {
    Icon: MapPinned,
    id: "adjustment",
    title: "scan.detail.area.card.adjustment.title",
    body: "scan.detail.area.card.adjustment.body",
  },
  {
    Icon: ShieldCheck,
    id: "limits",
    title: "scan.detail.area.card.limits.title",
    body: "scan.detail.area.card.limits.body",
  },
  {
    Icon: Scale,
    id: "relevance",
    title: "scan.detail.area.card.relevance.title",
    body: "scan.detail.area.card.relevance.body",
  },
] as const;

const sourceCards = [
  {
    Icon: Database,
    id: "origin",
    title: "scan.detail.sources.card.origin.title",
    body: "scan.detail.sources.card.origin.body",
  },
  {
    Icon: SearchCheck,
    id: "scope",
    title: "scan.detail.sources.card.scope.title",
    body: "scan.detail.sources.card.scope.body",
  },
  {
    Icon: Layers3,
    id: "fields",
    title: "scan.detail.sources.card.fields.title",
    body: "scan.detail.sources.card.fields.body",
  },
  {
    Icon: ShieldCheck,
    id: "location",
    title: "scan.detail.sources.card.location.title",
    body: "scan.detail.sources.card.location.body",
  },
  {
    Icon: ListChecks,
    id: "filters",
    title: "scan.detail.sources.card.filters.title",
    body: "scan.detail.sources.card.filters.body",
  },
  {
    Icon: Eye,
    id: "excluded",
    title: "scan.detail.sources.card.excluded.title",
    body: "scan.detail.sources.card.excluded.body",
  },
] as const;

const qualificationCards = [
  {
    Icon: ShieldCheck,
    id: "eligibility",
    title: "scan.detail.qualification.card.eligibility.title",
    body: "scan.detail.qualification.card.eligibility.body",
  },
  {
    Icon: SearchCheck,
    id: "criteria",
    title: "scan.detail.qualification.card.criteria.title",
    body: "scan.detail.qualification.card.criteria.body",
  },
  {
    Icon: MapPinned,
    id: "distance",
    title: "scan.detail.qualification.card.distance.title",
    body: "scan.detail.qualification.card.distance.body",
  },
  {
    Icon: ListChecks,
    id: "ordering",
    title: "scan.detail.qualification.card.ordering.title",
    body: "scan.detail.qualification.card.ordering.body",
  },
  {
    Icon: Scale,
    id: "relevance",
    title: "scan.detail.qualification.card.relevance.title",
    body: "scan.detail.qualification.card.relevance.body",
  },
  {
    Icon: Eye,
    id: "limits",
    title: "scan.detail.qualification.card.limits.title",
    body: "scan.detail.qualification.card.limits.body",
  },
] as const;

const readCards = [
  {
    Icon: MapPin,
    id: "proximity",
    title: "scan.detail.read.card.proximity.title",
    body: "scan.detail.read.card.proximity.body",
  },
  {
    Icon: Target,
    id: "fit",
    title: "scan.detail.read.card.fit.title",
    body: "scan.detail.read.card.fit.body",
  },
  {
    Icon: ListChecks,
    id: "constraints",
    title: "scan.detail.read.card.constraints.title",
    body: "scan.detail.read.card.constraints.body",
  },
  {
    Icon: Clock,
    id: "freshness",
    title: "scan.detail.read.card.freshness.title",
    body: "scan.detail.read.card.freshness.body",
  },
  {
    Icon: Scale,
    id: "tradeoffs",
    title: "scan.detail.read.card.tradeoffs.title",
    body: "scan.detail.read.card.tradeoffs.body",
  },
  {
    Icon: Eye,
    id: "evidence",
    title: "scan.detail.read.card.evidence.title",
    body: "scan.detail.read.card.evidence.body",
  },
] as const;

const alternativesCards = [
  {
    Icon: Target,
    id: "exact",
    title: "scan.detail.alternatives.card.exact.title",
    body: "scan.detail.alternatives.card.exact.body",
  },
  {
    Icon: Scale,
    id: "close",
    title: "scan.detail.alternatives.card.close.title",
    body: "scan.detail.alternatives.card.close.body",
  },
  {
    Icon: Lightbulb,
    id: "alternative",
    title: "scan.detail.alternatives.card.alternative.title",
    body: "scan.detail.alternatives.card.alternative.body",
  },
  {
    Icon: Eye,
    id: "unverified",
    title: "scan.detail.alternatives.card.unverified.title",
    body: "scan.detail.alternatives.card.unverified.body",
  },
  {
    Icon: MessageCircle,
    id: "explain",
    title: "scan.detail.alternatives.card.explain.title",
    body: "scan.detail.alternatives.card.explain.body",
  },
  {
    Icon: SlidersHorizontal,
    id: "refine",
    title: "scan.detail.alternatives.card.refine.title",
    body: "scan.detail.alternatives.card.refine.body",
  },
] as const;

const limitsCards = [
  {
    Icon: SearchCheck,
    id: "empty",
    title: "scan.detail.limits.card.empty.title",
    body: "scan.detail.limits.card.empty.body",
  },
  {
    Icon: MapPin,
    id: "location",
    title: "scan.detail.limits.card.location.title",
    body: "scan.detail.limits.card.location.body",
  },
  {
    Icon: ShieldCheck,
    id: "unsupported",
    title: "scan.detail.limits.card.unsupported.title",
    body: "scan.detail.limits.card.unsupported.body",
  },
  {
    Icon: Eye,
    id: "query",
    title: "scan.detail.limits.card.query.title",
    body: "scan.detail.limits.card.query.body",
  },
  {
    Icon: Clock,
    id: "retry",
    title: "scan.detail.limits.card.retry.title",
    body: "scan.detail.limits.card.retry.body",
  },
  {
    Icon: Lightbulb,
    id: "offline",
    title: "scan.detail.limits.card.offline.title",
    body: "scan.detail.limits.card.offline.body",
  },
] as const;

const privacyCards = [
  {
    Icon: MapPin,
    id: "position",
    title: "scan.detail.privacy.card.position.title",
    body: "scan.detail.privacy.card.position.body",
  },
  {
    Icon: MessageSquareText,
    id: "request",
    title: "scan.detail.privacy.card.request.title",
    body: "scan.detail.privacy.card.request.body",
  },
  {
    Icon: Database,
    id: "sources",
    title: "scan.detail.privacy.card.sources.title",
    body: "scan.detail.privacy.card.sources.body",
  },
  {
    Icon: Clock,
    id: "history",
    title: "scan.detail.privacy.card.history.title",
    body: "scan.detail.privacy.card.history.body",
  },
  {
    Icon: ShieldCheck,
    id: "permission",
    title: "scan.detail.privacy.card.permission.title",
    body: "scan.detail.privacy.card.permission.body",
  },
  {
    Icon: HeartHandshake,
    id: "control",
    title: "scan.detail.privacy.card.control.title",
    body: "scan.detail.privacy.card.control.body",
  },
] as const;

const roadmapV1Cards = [
  {
    Icon: MessageCircle,
    id: "text",
    title: "scan.detail.roadmap.v1.card.text.title",
    body: "scan.detail.roadmap.v1.card.text.body",
  },
  {
    Icon: MessageSquareText,
    id: "voice",
    title: "scan.detail.roadmap.v1.card.voice.title",
    body: "scan.detail.roadmap.v1.card.voice.body",
  },
  {
    Icon: ListChecks,
    id: "flow",
    title: "scan.detail.roadmap.v1.card.flow.title",
    body: "scan.detail.roadmap.v1.card.flow.body",
  },
  {
    Icon: Brain,
    id: "interpretation",
    title: "scan.detail.roadmap.v1.card.interpretation.title",
    body: "scan.detail.roadmap.v1.card.interpretation.body",
  },
  {
    Icon: MapPin,
    id: "location",
    title: "scan.detail.roadmap.v1.card.location.title",
    body: "scan.detail.roadmap.v1.card.location.body",
  },
  {
    Icon: SearchCheck,
    id: "search",
    title: "scan.detail.roadmap.v1.card.search.title",
    body: "scan.detail.roadmap.v1.card.search.body",
  },
  {
    Icon: Layers3,
    id: "results",
    title: "scan.detail.roadmap.v1.card.results.title",
    body: "scan.detail.roadmap.v1.card.results.body",
  },
  {
    Icon: Scale,
    id: "ranking",
    title: "scan.detail.roadmap.v1.card.ranking.title",
    body: "scan.detail.roadmap.v1.card.ranking.body",
  },
  {
    Icon: SlidersHorizontal,
    id: "actions",
    title: "scan.detail.roadmap.v1.card.actions.title",
    body: "scan.detail.roadmap.v1.card.actions.body",
  },
  {
    Icon: Clock,
    id: "refresh",
    title: "scan.detail.roadmap.v1.card.refresh.title",
    body: "scan.detail.roadmap.v1.card.refresh.body",
  },
  {
    Icon: Database,
    id: "history",
    title: "scan.detail.roadmap.v1.card.history.title",
    body: "scan.detail.roadmap.v1.card.history.body",
  },
] as const;

const roadmapFutureCards = [
  {
    Icon: WandSparkles,
    id: "understanding",
    title: "scan.detail.roadmap.future.card.understanding.title",
    body: "scan.detail.roadmap.future.card.understanding.body",
  },
  {
    Icon: MessageCircle,
    id: "dialogue",
    title: "scan.detail.roadmap.future.card.dialogue.title",
    body: "scan.detail.roadmap.future.card.dialogue.body",
  },
  {
    Icon: Target,
    id: "criteria",
    title: "scan.detail.roadmap.future.card.criteria.title",
    body: "scan.detail.roadmap.future.card.criteria.body",
  },
  {
    Icon: MapPinned,
    id: "geography",
    title: "scan.detail.roadmap.future.card.geography.title",
    body: "scan.detail.roadmap.future.card.geography.body",
  },
  {
    Icon: Network,
    id: "sources",
    title: "scan.detail.roadmap.future.card.sources.title",
    body: "scan.detail.roadmap.future.card.sources.body",
  },
  {
    Icon: SearchCheck,
    id: "matching",
    title: "scan.detail.roadmap.future.card.matching.title",
    body: "scan.detail.roadmap.future.card.matching.body",
  },
  {
    Icon: ShieldCheck,
    id: "evidence",
    title: "scan.detail.roadmap.future.card.evidence.title",
    body: "scan.detail.roadmap.future.card.evidence.body",
  },
  {
    Icon: Sparkles,
    id: "opportunities",
    title: "scan.detail.roadmap.future.card.opportunities.title",
    body: "scan.detail.roadmap.future.card.opportunities.body",
  },
  {
    Icon: Clock,
    id: "alerts",
    title: "scan.detail.roadmap.future.card.alerts.title",
    body: "scan.detail.roadmap.future.card.alerts.body",
  },
  {
    Icon: HeartHandshake,
    id: "actions",
    title: "scan.detail.roadmap.future.card.actions.title",
    body: "scan.detail.roadmap.future.card.actions.body",
  },
  {
    Icon: Users,
    id: "personalization",
    title: "scan.detail.roadmap.future.card.personalization.title",
    body: "scan.detail.roadmap.future.card.personalization.body",
  },
  {
    Icon: Network,
    id: "orchestration",
    title: "scan.detail.roadmap.future.card.orchestration.title",
    body: "scan.detail.roadmap.future.card.orchestration.body",
  },
] as const;

const examplesCards = [
  { Icon: Baby, id: "childcare" },
  { Icon: Accessibility, id: "eldercare" },
  { Icon: HeartHandshake, id: "surrogacy" },
  { Icon: CookingPot, id: "cooking" },
  { Icon: Sparkles, id: "cleanup" },
  { Icon: House, id: "household" },
  { Icon: BriefcaseBusiness, id: "office" },
  { Icon: HardHat, id: "construction" },
  { Icon: ShoppingBasket, id: "errands" },
  { Icon: Wrench, id: "repair" },
  { Icon: Scissors, id: "sewing" },
  { Icon: Utensils, id: "serving" },
  { Icon: Trees, id: "garden" },
  { Icon: Truck, id: "moving" },
  { Icon: GraduationCap, id: "tutoring" },
  { Icon: Store, id: "shop" },
  { Icon: CalendarDays, id: "event" },
  { Icon: ChefHat, id: "family-meals" },
  { Icon: Car, id: "accompaniment" },
  { Icon: HandHelping, id: "neighbour-help" },
] as const;

const sections = [
  {
    Icon: Compass,
    id: "what",
    title: "scan.detail.what.title",
    body: "scan.detail.what.body",
    takeaway: "scan.detail.what.takeaway",
  },
  {
    Icon: Target,
    id: "needs",
    title: "scan.detail.needs.title",
    body: "scan.detail.needs.body",
    takeaway: "scan.detail.needs.takeaway",
  },
  {
    Icon: BookOpen,
    id: "flow",
    title: "scan.detail.flow.title",
    body: "scan.detail.flow.body",
    takeaway: "scan.detail.flow.takeaway",
  },
  {
    Icon: Brain,
    id: "interpretation",
    title: "scan.detail.interpretation.title",
    body: "scan.detail.interpretation.body",
    takeaway: "scan.detail.interpretation.takeaway",
  },
  {
    Icon: MapPin,
    id: "area",
    title: "scan.detail.area.title",
    body: "scan.detail.area.body",
    takeaway: "scan.detail.area.takeaway",
  },
  {
    Icon: Database,
    id: "sources",
    title: "scan.detail.sources.title",
    body: "scan.detail.sources.body",
    takeaway: "scan.detail.sources.takeaway",
  },
  {
    Icon: ListChecks,
    id: "qualification",
    title: "scan.detail.qualification.title",
    body: "scan.detail.qualification.body",
    takeaway: "scan.detail.qualification.takeaway",
  },
  {
    Icon: Eye,
    id: "read",
    title: "scan.detail.read.title",
    body: "scan.detail.read.body",
    takeaway: "scan.detail.read.takeaway",
  },
  {
    Icon: Lightbulb,
    id: "alternatives",
    title: "scan.detail.alternatives.title",
    body: "scan.detail.alternatives.body",
    takeaway: "scan.detail.alternatives.takeaway",
  },
  {
    Icon: Sparkles,
    id: "limits",
    title: "scan.detail.limits.title",
    body: "scan.detail.limits.body",
    takeaway: "scan.detail.limits.takeaway",
  },
  {
    Icon: ShieldCheck,
    id: "privacy",
    title: "scan.detail.privacy.title",
    body: "scan.detail.privacy.body",
    takeaway: "scan.detail.privacy.takeaway",
  },
  {
    Icon: Rocket,
    id: "roadmap",
    title: "scan.detail.roadmap.title",
    body: "scan.detail.roadmap.body",
    takeaway: "scan.detail.roadmap.takeaway",
  },
  {
    Icon: MessageSquareText,
    id: "examples",
    title: "scan.detail.examples.title",
    body: "scan.detail.examples.body",
    takeaway: "scan.detail.examples.takeaway",
  },
  {
    Icon: Network,
    id: "engines",
    title: "scan.detail.engines.title",
    body: "scan.detail.engines.body",
    takeaway: "scan.detail.engines.takeaway",
  },
] as const;

export function ScanVisionPage() {
  const { t } = useI18n();

  return (
    <main className="page-shell min-w-0 space-y-7 pb-12 sm:space-y-10">
      <header className="relative isolate min-w-0 overflow-hidden rounded-[1.5rem] border border-primary/15 bg-gradient-to-br from-primary/15 via-card to-card px-4 py-6 sm:rounded-[2rem] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div
          aria-hidden
          className="absolute -right-16 -top-20 size-64 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative min-w-0 max-w-3xl">
          <Link
            to="/scan"
            className="mb-7 inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-4" />
            {t("scan.vision.back")}
          </Link>
          <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            <Compass className="size-4" />
            {t("scan.detail.eyebrow")}
          </div>
          <h1 className="break-words text-fluid-display-lg font-semibold tracking-tight">
            {t("scan.detail.title")}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg [overflow-wrap:anywhere]">
            {t("scan.detail.subtitle")}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base [overflow-wrap:anywhere]">
            {t("scan.detail.introNote")}
          </p>
          <p className="mt-5 inline-flex max-w-full items-start gap-2 rounded-2xl border border-border/70 bg-background/70 px-3 py-2 text-xs leading-relaxed text-muted-foreground sm:items-center sm:rounded-full sm:px-4">
            <ShieldCheck className="size-4 text-primary" />
            {t("scan.vision.page.scope")}
          </p>
        </div>
        <div
          aria-label={t("scan.detail.flow.title")}
          className="relative mx-auto mt-8 w-full max-w-3xl"
          role="img"
        >
          <div
            aria-hidden
            className="absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-primary/10 via-primary/40 to-primary/10"
          />
          <div className="relative grid grid-cols-2 gap-3">
            {[
              {
                Icon: MessageCircle,
                label: t("scan.detail.flow.card.express.title"),
                tone: "bg-primary/10 text-primary",
              },
              {
                Icon: MapPinned,
                label: t("scan.detail.flow.card.target.title"),
                tone: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
              },
              {
                Icon: SearchCheck,
                label: t("scan.detail.flow.card.explore.title"),
                tone: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
              },
              {
                Icon: Layers3,
                label: t("scan.detail.flow.card.explain.title"),
                tone: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
              },
            ].map(({ Icon: StepIcon, label, tone }, stepIndex) => (
              <div
                key={stepIndex}
                className={`min-h-28 rounded-2xl border border-border/70 bg-card/90 p-4 shadow-sm backdrop-blur transition-transform duration-300 motion-safe:hover:-translate-y-1 motion-reduce:transition-none ${stepIndex % 2 === 0 ? "sm:translate-y-2" : "sm:-translate-y-2"}`}
              >
                <span className={`grid size-11 place-items-center rounded-xl ${tone}`}>
                  <StepIcon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-xs font-semibold leading-snug [overflow-wrap:anywhere]">
                  {label}
                </p>
                <span className="mt-2 block text-[10px] font-bold tabular-nums text-muted-foreground">
                  {String(stepIndex + 1).padStart(2, "0")} / 04
                </span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
            {t("scan.detail.flow.current.body")}
          </p>
        </div>
      </header>

      <nav
        id="scan-detail-navigation"
        aria-label={t("scan.detail.title")}
        className="min-w-0 rounded-2xl border border-border/70 bg-card/80 p-3 shadow-sm sm:p-4"
      >
        <div className="mb-3 flex items-center justify-between gap-3 px-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {t("scan.detail.index.title")}
          </p>
          <span className="text-xs tabular-nums text-muted-foreground">
            {t("scan.detail.index.count")}
          </span>
        </div>
        <div className="flex gap-2 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:thin] [-webkit-overflow-scrolling:touch]">
          {sections.map(({ id, title }, index) => (
            <a
              key={id}
              href={`#scan-detail-${id}`}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-border/70 bg-background px-3 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="text-xs tabular-nums text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              {t(title)}
            </a>
          ))}
        </div>
      </nav>

      <section
        aria-label={t("scan.detail.index.title")}
        className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6"
      >
        {sections.map(({ Icon, id, title, body, takeaway }, index) => {
          const featured = [0, 3, 7, 11, 13].includes(index);
          const span = featured || id === "engines" ? "lg:col-span-12" : "lg:col-span-6";
          const chapter = index < 4 ? "01" : index < 8 ? "02" : index < 11 ? "03" : "04";
          return (
            <article
              id={`scan-detail-${id}`}
              key={id}
              className={`relative min-w-0 scroll-mt-6 overflow-hidden rounded-[1.75rem] border p-4 sm:p-6 lg:p-7 ${span} ${featured ? "border-primary/20 bg-gradient-to-br from-primary/[0.055] via-card to-muted/20" : "border-border/60 bg-card/75"} ${id === "engines" ? "border-primary/30 bg-gradient-to-br from-primary/10 via-card to-muted/20 sm:p-7 lg:p-8" : ""}`}
            >
              {featured && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-14 size-44 rounded-full bg-primary/[0.055] blur-3xl"
                />
              )}
              <div className="relative mb-5 flex items-center justify-between gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold tabular-nums text-muted-foreground">
                  {String(index + 1).padStart(2, "0")} / {String(sections.length).padStart(2, "0")}
                </span>
              </div>
              <div className="relative flex items-center gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground/80">
                  PART {chapter}
                </span>
                <span aria-hidden className="h-px flex-1 bg-border/70" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  {t("scan.detail.sectionLabel")}
                </span>
              </div>
              <h2
                className={`relative mt-2 break-words font-semibold tracking-tight ${featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}
              >
                {t(title)}
              </h2>
              {id === "engines" ? (
                <div className="mt-5 space-y-6">
                  <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2">
                    {t(body)
                      .split(/\n\s*\n/)
                      .filter(Boolean)
                      .map((paragraph, paragraphIndex) => (
                        <article
                          key={paragraphIndex}
                          className="rounded-2xl border border-border/70 bg-background/80 p-4 sm:p-5"
                        >
                          <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
                            {paragraphIndex === 0 ? (
                              <Database className="size-4" aria-hidden="true" />
                            ) : (
                              <ShieldCheck className="size-4" aria-hidden="true" />
                            )}
                          </span>
                          <p className="mt-3 text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                            {paragraph}
                          </p>
                        </article>
                      ))}
                  </div>
                  <section
                    aria-labelledby="scan-vitalis-cta-title"
                    className="relative isolate overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-primary/15 via-background to-primary/5 p-5 sm:p-7 lg:p-8"
                  >
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -right-12 -top-16 size-56 rounded-full bg-primary/15 blur-3xl"
                    />
                    <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
                      <span className="grid size-14 place-items-center rounded-2xl border border-primary/20 bg-background/85 text-primary shadow-sm sm:size-16">
                        <MessageCircle className="size-7 sm:size-8" aria-hidden="true" />
                      </span>
                      <h3
                        id="scan-vitalis-cta-title"
                        className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl"
                      >
                        {t("scan.vision.cta.title")}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base [overflow-wrap:anywhere]">
                        {t("scan.vision.cta.description")}
                      </p>
                      <button
                        type="button"
                        onClick={() => window.dispatchEvent(new Event("vitalis:open-assistant"))}
                        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-[transform,background-color,box-shadow] hover:bg-primary/90 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-safe:active:scale-[0.98] sm:w-auto sm:min-w-64"
                      >
                        <MessageCircle className="size-4" aria-hidden="true" />
                        {t("scan.vision.cta.button")}
                      </button>
                    </div>
                  </section>
                </div>
              ) : id === "what" ? (
                <div className="mt-5 grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2">
                  {whatCards.map(
                    (
                      { Icon: CardIcon, id: cardId, title: cardTitle, body: cardBody },
                      cardIndex,
                    ) => (
                      <div
                        key={cardId}
                        className="group relative overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                      >
                        <div className="flex items-start gap-3">
                          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none motion-reduce:transition-none">
                            <CardIcon className="size-5" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                              {t("scan.detail.what.card.label")} ·{" "}
                              {String(cardIndex + 1).padStart(2, "0")}
                            </p>
                            <h3 className="mt-1 text-sm font-semibold leading-snug">
                              {t(cardTitle)}
                            </h3>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {t(cardBody)}
                        </p>
                        <div
                          aria-hidden
                          className="pointer-events-none absolute -bottom-8 -right-8 size-20 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
                        />
                      </div>
                    ),
                  )}
                </div>
              ) : id === "needs" ? (
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {needsCards.map(
                    (
                      { Icon: CardIcon, id: cardId, title: cardTitle, body: cardBody },
                      cardIndex,
                    ) => (
                      <div
                        key={cardId}
                        className="group relative min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4 transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/35 motion-safe:hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                      >
                        <div className="flex items-start gap-3">
                          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 motion-safe:group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none">
                            <CardIcon className="size-5" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                              {t("scan.detail.needs.card.label")} ·{" "}
                              {String(cardIndex + 1).padStart(2, "0")}
                            </p>
                            <h3 className="mt-1 text-sm font-semibold leading-snug">
                              {t(cardTitle)}
                            </h3>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {t(cardBody)}
                        </p>
                        <div
                          aria-hidden
                          className="pointer-events-none absolute -bottom-8 -right-8 size-20 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100"
                        />
                      </div>
                    ),
                  )}
                </div>
              ) : id === "flow" ? (
                <div className="mt-5 min-w-0 space-y-4 sm:space-y-5">
                  <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-muted/50 p-5 sm:p-6">
                    <div
                      aria-hidden
                      className="absolute -right-10 -top-12 size-36 rounded-full bg-primary/10 blur-3xl"
                    />
                    <div className="relative">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                        {t("scan.detail.flow.principle.label")}
                      </p>
                      <h3 className="mt-2 max-w-2xl text-xl font-semibold leading-snug tracking-tight [overflow-wrap:anywhere] sm:text-2xl">
                        {t("scan.detail.flow.principle.title")}
                      </h3>
                      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                        {t("scan.detail.flow.principle.body")}
                      </p>
                    </div>
                  </div>
                  <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                    {flowCards.map(
                      (
                        { Icon: CardIcon, id: cardId, title: cardTitle, body: cardBody },
                        cardIndex,
                      ) => (
                        <article
                          key={cardId}
                          className="group relative overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4 transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/35 motion-safe:hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 motion-safe:group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none">
                              <CardIcon className="size-5" />
                            </span>
                            <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold tabular-nums text-muted-foreground">
                              {String(cardIndex + 1).padStart(2, "0")} / 07
                            </span>
                          </div>
                          <h3 className="mt-4 text-base font-semibold leading-snug [overflow-wrap:anywhere]">
                            {t(cardTitle)}
                          </h3>
                          <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                            {t(cardBody)}
                          </p>
                          <div
                            aria-hidden
                            className="pointer-events-none absolute -bottom-8 -right-8 size-20 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100"
                          />
                        </article>
                      ),
                    )}
                  </div>
                  <aside className="rounded-2xl border border-border/70 bg-muted/35 p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.flow.current.label")}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base [overflow-wrap:anywhere]">
                      {t("scan.detail.flow.current.body")}
                    </p>
                  </aside>
                </div>
              ) : id === "interpretation" ? (
                <div className="mt-5 min-w-0 space-y-4 sm:space-y-5">
                  <div className="rounded-2xl border border-primary/15 bg-primary/5 p-4 sm:p-5">
                    <p className="text-base leading-relaxed text-foreground/85 [overflow-wrap:anywhere]">
                      {t(body)}
                    </p>
                  </div>
                  <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                    {interpretationCards.map(
                      (
                        { Icon: CardIcon, id: cardId, title: cardTitle, body: cardBody },
                        cardIndex,
                      ) => (
                        <article
                          key={cardId}
                          className="group relative min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4 transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/35 motion-safe:hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                        >
                          <div className="flex items-start gap-3">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                              <CardIcon className="size-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                                {t("scan.detail.interpretation.card.label")} ·{" "}
                                {String(cardIndex + 1).padStart(2, "0")}
                              </p>
                              <h3 className="mt-1 text-base font-semibold leading-snug [overflow-wrap:anywhere]">
                                {t(cardTitle)}
                              </h3>
                            </div>
                          </div>
                          <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                            {t(cardBody)}
                          </p>
                          <div
                            aria-hidden
                            className="pointer-events-none absolute -bottom-8 -right-8 size-20 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100"
                          />
                        </article>
                      ),
                    )}
                  </div>
                  <aside className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.interpretation.guardrail.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.interpretation.guardrail.body")}
                    </p>
                  </aside>
                  <aside className="rounded-2xl border border-border/70 bg-muted/35 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.interpretation.current.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.interpretation.current.body")}
                    </p>
                  </aside>
                </div>
              ) : id === "area" ? (
                <div className="mt-5 min-w-0 space-y-4 sm:space-y-5">
                  <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-muted/50 p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      {t("scan.detail.area.principle.label")}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                      {t("scan.detail.area.principle.title")}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t(body)}
                    </p>
                  </div>
                  <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                    {areaCards.map(
                      (
                        { Icon: CardIcon, id: cardId, title: cardTitle, body: cardBody },
                        cardIndex,
                      ) => (
                        <article
                          key={cardId}
                          className="group relative min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4 transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/35 motion-safe:hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                        >
                          <div className="flex items-start gap-3">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                              <CardIcon className="size-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                                {t("scan.detail.area.card.label")} ·{" "}
                                {String(cardIndex + 1).padStart(2, "0")}
                              </p>
                              <h3 className="mt-1 text-base font-semibold leading-snug [overflow-wrap:anywhere]">
                                {t(cardTitle)}
                              </h3>
                            </div>
                          </div>
                          <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                            {t(cardBody)}
                          </p>
                          <div
                            aria-hidden
                            className="pointer-events-none absolute -bottom-8 -right-8 size-20 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100"
                          />
                        </article>
                      ),
                    )}
                  </div>
                  <aside className="rounded-2xl border border-border/70 bg-muted/35 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.area.current.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.area.current.body")}
                    </p>
                  </aside>
                  <aside className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.area.vision.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.area.vision.body")}
                    </p>
                  </aside>
                </div>
              ) : id === "sources" ? (
                <div className="mt-5 min-w-0 space-y-4 sm:space-y-5">
                  <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-muted/50 p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      {t("scan.detail.sources.principle.label")}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                      {t("scan.detail.sources.principle.title")}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t(body)}
                    </p>
                  </div>
                  <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                    {sourceCards.map(
                      (
                        { Icon: CardIcon, id: cardId, title: cardTitle, body: cardBody },
                        cardIndex,
                      ) => (
                        <article
                          key={cardId}
                          className="group relative min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4 transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/35 motion-safe:hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                        >
                          <div className="flex items-start gap-3">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                              <CardIcon className="size-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                                {t("scan.detail.sources.card.label")} ·{" "}
                                {String(cardIndex + 1).padStart(2, "0")}
                              </p>
                              <h3 className="mt-1 text-base font-semibold leading-snug [overflow-wrap:anywhere]">
                                {t(cardTitle)}
                              </h3>
                            </div>
                          </div>
                          <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                            {t(cardBody)}
                          </p>
                          <div
                            aria-hidden
                            className="pointer-events-none absolute -bottom-8 -right-8 size-20 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100"
                          />
                        </article>
                      ),
                    )}
                  </div>
                  <aside className="rounded-2xl border border-border/70 bg-muted/35 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.sources.current.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.sources.current.body")}
                    </p>
                  </aside>
                  <aside className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.sources.vision.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.sources.vision.body")}
                    </p>
                  </aside>
                </div>
              ) : id === "qualification" ? (
                <div className="mt-5 min-w-0 space-y-4 sm:space-y-5">
                  <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-muted/50 p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      {t("scan.detail.qualification.principle.label")}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                      {t("scan.detail.qualification.principle.title")}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t(body)}
                    </p>
                  </div>
                  <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                    {qualificationCards.map(
                      (
                        { Icon: CardIcon, id: cardId, title: cardTitle, body: cardBody },
                        cardIndex,
                      ) => (
                        <article
                          key={cardId}
                          className="group relative min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4 transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/35 motion-safe:hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                        >
                          <div className="flex items-start gap-3">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                              <CardIcon className="size-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                                {t("scan.detail.qualification.card.label")} ·{" "}
                                {String(cardIndex + 1).padStart(2, "0")}
                              </p>
                              <h3 className="mt-1 text-base font-semibold leading-snug [overflow-wrap:anywhere]">
                                {t(cardTitle)}
                              </h3>
                            </div>
                          </div>
                          <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                            {t(cardBody)}
                          </p>
                          <div
                            aria-hidden
                            className="pointer-events-none absolute -bottom-8 -right-8 size-20 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100"
                          />
                        </article>
                      ),
                    )}
                  </div>
                  <aside className="rounded-2xl border border-border/70 bg-muted/35 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.qualification.current.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.qualification.current.body")}
                    </p>
                  </aside>
                  <aside className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.qualification.vision.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.qualification.vision.body")}
                    </p>
                  </aside>
                </div>
              ) : id === "read" ? (
                <div className="mt-5 min-w-0 space-y-4 sm:space-y-5">
                  <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-muted/50 p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      {t("scan.detail.read.principle.label")}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                      {t("scan.detail.read.principle.title")}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t(body)}
                    </p>
                  </div>
                  <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                    {readCards.map(
                      (
                        { Icon: CardIcon, id: cardId, title: cardTitle, body: cardBody },
                        cardIndex,
                      ) => (
                        <article
                          key={cardId}
                          className="group relative min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4 transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/35 motion-safe:hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                        >
                          <div className="flex items-start gap-3">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                              <CardIcon className="size-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                                {t("scan.detail.read.card.label")} ·{" "}
                                {String(cardIndex + 1).padStart(2, "0")}
                              </p>
                              <h3 className="mt-1 text-base font-semibold leading-snug [overflow-wrap:anywhere]">
                                {t(cardTitle)}
                              </h3>
                            </div>
                          </div>
                          <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                            {t(cardBody)}
                          </p>
                          <div
                            aria-hidden
                            className="pointer-events-none absolute -bottom-8 -right-8 size-20 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100"
                          />
                        </article>
                      ),
                    )}
                  </div>
                  <aside className="rounded-2xl border border-border/70 bg-muted/35 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.read.current.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.read.current.body")}
                    </p>
                  </aside>
                  <aside className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.read.vision.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.read.vision.body")}
                    </p>
                  </aside>
                </div>
              ) : id === "alternatives" ? (
                <div className="mt-5 min-w-0 space-y-4 sm:space-y-5">
                  <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-muted/50 p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      {t("scan.detail.alternatives.principle.label")}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                      {t("scan.detail.alternatives.principle.title")}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t(body)}
                    </p>
                  </div>
                  <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                    {alternativesCards.map(
                      (
                        { Icon: CardIcon, id: cardId, title: cardTitle, body: cardBody },
                        cardIndex,
                      ) => (
                        <article
                          key={cardId}
                          className="group relative min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4 transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/35 motion-safe:hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                        >
                          <div className="flex items-start gap-3">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                              <CardIcon className="size-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                                {t("scan.detail.alternatives.card.label")} ·{" "}
                                {String(cardIndex + 1).padStart(2, "0")}
                              </p>
                              <h3 className="mt-1 text-base font-semibold leading-snug [overflow-wrap:anywhere]">
                                {t(cardTitle)}
                              </h3>
                            </div>
                          </div>
                          <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                            {t(cardBody)}
                          </p>
                          <div
                            aria-hidden
                            className="pointer-events-none absolute -bottom-8 -right-8 size-20 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100"
                          />
                        </article>
                      ),
                    )}
                  </div>
                  <aside className="rounded-2xl border border-border/70 bg-muted/35 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.alternatives.current.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.alternatives.current.body")}
                    </p>
                  </aside>
                  <aside className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.alternatives.vision.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.alternatives.vision.body")}
                    </p>
                  </aside>
                </div>
              ) : id === "limits" ? (
                <div className="mt-5 min-w-0 space-y-4 sm:space-y-5">
                  <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-muted/50 p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      {t("scan.detail.limits.principle.label")}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                      {t("scan.detail.limits.principle.title")}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t(body)}
                    </p>
                  </div>
                  <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                    {limitsCards.map(
                      (
                        { Icon: CardIcon, id: cardId, title: cardTitle, body: cardBody },
                        cardIndex,
                      ) => (
                        <article
                          key={cardId}
                          className="group relative min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4 transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/35 motion-safe:hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                        >
                          <div className="flex items-start gap-3">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                              <CardIcon className="size-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                                {t("scan.detail.limits.card.label")} ·{" "}
                                {String(cardIndex + 1).padStart(2, "0")}
                              </p>
                              <h3 className="mt-1 text-base font-semibold leading-snug [overflow-wrap:anywhere]">
                                {t(cardTitle)}
                              </h3>
                            </div>
                          </div>
                          <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                            {t(cardBody)}
                          </p>
                          <div
                            aria-hidden
                            className="pointer-events-none absolute -bottom-8 -right-8 size-20 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100"
                          />
                        </article>
                      ),
                    )}
                  </div>
                  <aside className="rounded-2xl border border-border/70 bg-muted/35 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.limits.current.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.limits.current.body")}
                    </p>
                  </aside>
                  <aside className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.limits.vision.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.limits.vision.body")}
                    </p>
                  </aside>
                </div>
              ) : id === "roadmap" ? (
                <div className="mt-5 min-w-0 space-y-5 sm:space-y-6">
                  <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-muted/50 p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      {t("scan.detail.roadmap.intro.label")}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                      {t("scan.detail.roadmap.intro.title")}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t(body)}
                    </p>
                  </div>
                  <section className="min-w-0 space-y-3">
                    <div className="flex flex-wrap items-end justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
                          {t("scan.detail.roadmap.v1.label")}
                        </p>
                        <h3 className="mt-1 text-lg font-semibold tracking-tight">
                          {t("scan.detail.roadmap.v1.title")}
                        </h3>
                      </div>
                      <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                        {t("scan.detail.roadmap.v1.status")}
                      </span>
                    </div>
                    <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                      {roadmapV1Cards.map(
                        (
                          { Icon: CardIcon, id: cardId, title: cardTitle, body: cardBody },
                          cardIndex,
                        ) => (
                          <article
                            key={cardId}
                            className="group relative min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4 transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/35 motion-safe:hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                          >
                            <div className="flex items-start gap-3">
                              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                                <CardIcon className="size-5" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                                  {t("scan.detail.roadmap.v1.card.label")} ·{" "}
                                  {String(cardIndex + 1).padStart(2, "0")}
                                </p>
                                <h4 className="mt-1 text-base font-semibold leading-snug [overflow-wrap:anywhere]">
                                  {t(cardTitle)}
                                </h4>
                              </div>
                            </div>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                              {t(cardBody)}
                            </p>
                          </article>
                        ),
                      )}
                    </div>
                    <aside className="rounded-2xl border border-border/70 bg-muted/35 p-4 sm:p-5">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                        {t("scan.detail.roadmap.v1.boundary.label")}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                        {t("scan.detail.roadmap.v1.boundary.body")}
                      </p>
                    </aside>
                  </section>
                  <section className="min-w-0 space-y-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
                        {t("scan.detail.roadmap.future.label")}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold tracking-tight">
                        {t("scan.detail.roadmap.future.title")}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                        {t("scan.detail.roadmap.future.intro")}
                      </p>
                    </div>
                    <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                      {roadmapFutureCards.map(
                        (
                          { Icon: CardIcon, id: cardId, title: cardTitle, body: cardBody },
                          cardIndex,
                        ) => (
                          <article
                            key={cardId}
                            className="group relative min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4 transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/35 motion-safe:hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                          >
                            <div className="flex items-start gap-3">
                              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                                <CardIcon className="size-5" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                                  {t("scan.detail.roadmap.future.card.label")} ·{" "}
                                  {String(cardIndex + 1).padStart(2, "0")}
                                </p>
                                <h4 className="mt-1 text-base font-semibold leading-snug [overflow-wrap:anywhere]">
                                  {t(cardTitle)}
                                </h4>
                              </div>
                            </div>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                              {t(cardBody)}
                            </p>
                          </article>
                        ),
                      )}
                    </div>
                  </section>
                  <aside className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.roadmap.guardrail.label")}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.roadmap.guardrail.body")}
                    </p>
                  </aside>
                </div>
              ) : id === "examples" ? (
                <div className="mt-5 min-w-0 space-y-5 sm:space-y-6">
                  <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-muted/50 p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      {t("scan.detail.examples.principle.label")}
                    </p>
                    <h3 className="mt-2 max-w-3xl text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                      {t("scan.detail.examples.principle.title")}
                    </h3>
                    <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t(body)}
                    </p>
                  </div>
                  <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {examplesCards.map(({ Icon: CardIcon, id: cardId }, cardIndex) => (
                      <article
                        key={cardId}
                        className="group min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-card transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/35 motion-safe:hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                      >
                        <div className="relative grid min-h-36 place-items-center overflow-hidden bg-gradient-to-br from-primary/10 via-muted/40 to-background p-5">
                          <div
                            aria-hidden
                            className="absolute -right-7 -top-8 size-28 rounded-full bg-primary/10 blur-2xl"
                          />
                          <div className="relative grid size-20 place-items-center rounded-[1.6rem] border border-primary/15 bg-background/85 text-primary shadow-sm transition-transform duration-300 motion-safe:group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none">
                            <CardIcon className="size-10 stroke-[1.5]" aria-hidden="true" />
                          </div>
                          <span className="absolute bottom-3 right-3 rounded-full border border-border/60 bg-background/85 px-2.5 py-1 text-[10px] font-bold tabular-nums text-muted-foreground">
                            {String(cardIndex + 1).padStart(2, "0")} / 20
                          </span>
                        </div>
                        <div className="p-4 sm:p-5">
                          <h3 className="text-base font-semibold leading-snug [overflow-wrap:anywhere]">
                            {t(`scan.detail.examples.card.${cardId}.title`)}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-foreground/85 [overflow-wrap:anywhere]">
                            {t(`scan.detail.examples.card.${cardId}.quote`)}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                  <aside className="rounded-2xl border border-border/70 bg-muted/35 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.examples.current.label")}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.examples.current.body")}
                    </p>
                  </aside>
                  <aside className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.examples.future.label")}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.examples.future.body")}
                    </p>
                  </aside>
                </div>
              ) : id === "privacy" ? (
                <div className="mt-5 min-w-0 space-y-4 sm:space-y-5">
                  <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-muted/50 p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      {t("scan.detail.privacy.principle.label")}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                      {t("scan.detail.privacy.principle.title")}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t(body)}
                    </p>
                  </div>
                  <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                    {privacyCards.map(
                      (
                        { Icon: CardIcon, id: cardId, title: cardTitle, body: cardBody },
                        cardIndex,
                      ) => (
                        <article
                          key={cardId}
                          className="group relative min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4"
                        >
                          <div className="flex items-start gap-3">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                              <CardIcon className="size-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                                {t("scan.detail.privacy.card.label")} ·{" "}
                                {String(cardIndex + 1).padStart(2, "0")}
                              </p>
                              <h3 className="mt-1 text-base font-semibold leading-snug [overflow-wrap:anywhere]">
                                {t(cardTitle)}
                              </h3>
                            </div>
                          </div>
                          <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                            {t(cardBody)}
                          </p>
                        </article>
                      ),
                    )}
                  </div>
                  <aside className="rounded-2xl border border-border/70 bg-muted/35 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.privacy.current.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.privacy.current.body")}
                    </p>
                  </aside>
                  <aside className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.privacy.vision.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                      {t("scan.detail.privacy.vision.body")}
                    </p>
                  </aside>
                </div>
              ) : (
                <div className="mt-4 grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2">
                  {[
                    ...t(body)
                      .split(/\n\s*\n/)
                      .filter(Boolean)
                      .map((paragraph, paragraphIndex) => ({
                        id: `detail-${paragraphIndex}`,
                        label:
                          paragraphIndex === 0
                            ? t("scan.detail.subcard.context")
                            : t("scan.detail.subcard.detail"),
                        content: paragraph,
                      })),
                    {
                      id: "takeaway",
                      label: t("scan.detail.subcard.keepInMind"),
                      content: t(takeaway),
                    },
                  ].map((card, cardIndex) => (
                    <div
                      key={card.id}
                      className="group relative overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br from-background via-background to-muted/50 p-4 transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-primary/35 motion-safe:hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none"
                    >
                      <div className="flex items-center gap-2">
                        <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-primary/10 text-xs font-bold tabular-nums text-primary">
                          {String(cardIndex + 1).padStart(2, "0")}
                        </span>
                        <h3 className="text-sm font-semibold leading-snug">{card.label}</h3>
                      </div>
                      <p className="mt-3 text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
                        {card.content}
                      </p>
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -bottom-8 -right-8 size-20 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100"
                      />
                    </div>
                  ))}
                </div>
              )}
              {id !== "engines" ? (
                <>
                  <div className="mt-5 min-w-0 rounded-2xl border border-primary/15 bg-primary/5 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                      {t("scan.detail.takeaway.label")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-foreground/85 [overflow-wrap:anywhere]">
                      {t(takeaway)}
                    </p>
                  </div>
                  <a
                    href="#scan-detail-navigation"
                    className="mt-5 inline-flex min-h-9 items-center text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {t("scan.detail.backToIndex")}
                  </a>
                </>
              ) : null}
            </article>
          );
        })}
      </section>
    </main>
  );
}
