import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Compass } from "lucide-react";
import { useI18n } from "@/lib/i18n/useI18n";

export function ScanVisionEntryCard() {
  const { t } = useI18n();

  return (
    <section
      className="mt-5 border-t border-border/70 pt-5 sm:mt-7 sm:pt-7"
      aria-label={t("scan.vision.card.eyebrow")}
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {t("scan.vision.card.eyebrow")}
      </p>
      <Link
        to="/scan/vision"
        className="group flex items-center gap-3 rounded-2xl border border-border/70 bg-muted/25 p-4 transition-colors hover:border-primary/25 hover:bg-muted/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-4 sm:px-5"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-background text-muted-foreground ring-1 ring-border/70 sm:size-11">
          <BookOpen className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 text-base font-semibold tracking-tight">
            {t("scan.vision.card.title")}
            <Compass className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          </span>
          <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
            {t("scan.vision.card.desc")}
          </span>
          <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
            {t("scan.vision.card.action")}
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </span>
        </span>
      </Link>
    </section>
  );
}
