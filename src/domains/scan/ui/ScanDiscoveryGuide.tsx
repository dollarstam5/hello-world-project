import { Compass, MessageCircle, MapPin, Search } from "lucide-react";
import { useI18n } from "@/lib/i18n/useI18n";
import { VitalisVisionCard } from "@/components/experience/VitalisVisionCard";

const EXAMPLES = [
  ["repair", "scan.guide.example.repair"],
  ["food", "scan.guide.example.food"],
  ["help", "scan.guide.example.help"],
] as const;

export function ScanDiscoveryGuide({
  onChooseExample,
  showExamples,
}: {
  onChooseExample: (value: string) => void;
  showExamples: boolean;
}) {
  const { t } = useI18n();

  return (
    <div className="stack-4">
      {showExamples ? (
        <section className="stack-3 rounded-3xl border border-border-soft bg-surface p-4 sm:p-5">
          <div className="stack-1">
            <h3 className="text-sm font-semibold">
              {t("scan.guide.examples.title")}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t("scan.guide.examples.desc")}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map(([id, key]) => (
              <button
                key={id}
                type="button"
                onClick={() => onChooseExample(t(key))}
                className="min-h-10 rounded-full border border-border bg-background px-3.5 py-2 text-sm transition-colors hover:border-primary/40 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t(key)}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      <section className="stack-3">
        <div className="stack-1">
          <h3 className="text-base font-semibold tracking-tight">
            {t("scan.guide.how.title")}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("scan.guide.how.desc")}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {(
            [
              [MessageCircle, "scan.guide.how.step1.title", "scan.guide.how.step1.desc"],
              [Compass, "scan.guide.how.step2.title", "scan.guide.how.step2.desc"],
              [MapPin, "scan.guide.how.step3.title", "scan.guide.how.step3.desc"],
            ] as const
          ).map(([Icon, title, description]) => (
            <article
              key={title}
              className="stack-2 rounded-2xl border border-border-soft bg-card p-4"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-4" aria-hidden />
              </span>
              <h4 className="text-sm font-semibold">{t(title)}</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t(description)}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="flex items-start gap-3 rounded-2xl border border-border-soft p-4">
        <Search className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
        <div className="stack-1">
          <h3 className="text-sm font-semibold">
            {t("scan.guide.privacy.title")}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("scan.guide.privacy.desc")}
          </p>
        </div>
      </section>
      <VitalisVisionCard />
    </div>
  );
}
