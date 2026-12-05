import { Radio, Users, Sparkles, Moon } from "lucide-react";
import type { ReelAmbiance } from "../../model/useReelProximityController";
import { useI18n } from "@/lib/i18n/useI18n";

interface ReelAtmospherePillProps {
  ambiance: ReelAmbiance;
  discoveryEnabled: boolean;
}

export function ReelAtmospherePill({ ambiance, discoveryEnabled }: ReelAtmospherePillProps) {
  const { t } = useI18n();
  const icon = (() => {
    switch (ambiance.status) {
      case "scanning":
        return (
          <Radio
            size={14}
            className="reel-atmosphere__icon reel-atmosphere__icon--spin"
            aria-hidden="true"
          />
        );
      case "dense":
        return <Users size={14} className="reel-atmosphere__icon" aria-hidden="true" />;
      case "live":
        return <Sparkles size={14} className="reel-atmosphere__icon" aria-hidden="true" />;
      default:
        return <Moon size={14} className="reel-atmosphere__icon" aria-hidden="true" />;
    }
  })();

  const labelKey = discoveryEnabled ? ambiance.labelKey : "reel.ambiance.disabled";
  const label =
    ambiance.status === "dense" && labelKey === "reel.ambiance.dense"
      ? t("reel.ambiance.dense").replace("{count}", String(ambiance.count))
      : t(labelKey);

  return (
    <div
      className={`reel-atmosphere-pill reel-atmosphere-pill--${ambiance.status}`}
      role="status"
      aria-live="polite"
    >
      <span className="reel-atmosphere-pill__pulse" aria-hidden="true" />
      {icon}
      <span className="reel-atmosphere-pill__text">{label}</span>
    </div>
  );
}
