import { Link } from "@tanstack/react-router";
import { BookOpen, Compass, Eye, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n/useI18n";

export function ScanCompleteGuide() {
  const { t } = useI18n();
  const sections = [
    [Compass, "scan.detail.what.title", "scan.detail.what.body"],
    [BookOpen, "scan.detail.flow.title", "scan.detail.flow.body"],
    [Eye, "scan.detail.read.title", "scan.detail.read.body"],
    [MapPin, "scan.detail.area.title", "scan.detail.area.body"],
    [ShieldCheck, "scan.detail.privacy.title", "scan.detail.privacy.body"],
    [Sparkles, "scan.detail.limits.title", "scan.detail.limits.body"],
  ] as const;

  return (
    <section className="overflow-hidden rounded-[1.75rem] border border-primary/15 bg-gradient-to-br from-primary/[0.06] via-card to-card">
      <details className="group">
        <summary className="flex cursor-pointer list-none items-center gap-4 rounded-[1.75rem] p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-6 [&::-webkit-details-marker]:hidden">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
            <BookOpen className="size-5" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-primary">
              {t("scan.detail.eyebrow")}
            </span>
            <span className="mt-1 block text-base font-semibold">{t("scan.detail.title")}</span>
            <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
              {t("scan.detail.subtitle")}
            </span>
          </span>
          <span className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold group-open:bg-muted">
            <span className="group-open:hidden">{t("scan.detail.open")}</span>
            <span className="hidden group-open:inline">{t("scan.detail.close")}</span>
          </span>
        </summary>
        <div className="border-t border-border/70 p-4 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-2">
            {sections.map(([Icon, title, body], i) => (
              <article
                key={title}
                className="rounded-2xl border border-border/70 bg-background/80 p-4 sm:p-5"
              >
                <div className="mb-3 flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="text-xs font-bold tabular-nums text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-sm font-semibold">{t(title)}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{t(body)}</p>
              </article>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-muted/60 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t("scan.detail.engines")}
            </p>
            <Link
              to="/vision"
              className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-background px-4 text-sm font-semibold text-primary hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t("scan.detail.visionLink")}
            </Link>
          </div>
        </div>
      </details>
    </section>
  );
}
