import type { ReactNode } from "react";
import { Zap } from "lucide-react";
import { SmartCard } from "./SmartCard";
import { Icon } from "./Icon";
import { Indicator } from "./Indicator";
import { useI18n } from "@/lib/i18n/useI18n";
import type { PublicProfilePreview } from "@eco/core-contracts";
import type { ProfileAccessEngine } from "@/shared/types/profile-access";
import { PublicProfilePreview as ProfilePreview } from "./PublicProfilePreview";

interface FlashCardProps {
  title: ReactNode;
  description?: ReactNode;
  /** Optional time-to-live label, e.g. "2h restantes". */
  ttl?: ReactNode;
  /** Action area — usually a small button or chip row. */
  action?: ReactNode;
  onOpen?: () => void;
  /** Keeps demo content distinct from a real live publication. */
  origin?: "real" | "demo";
  authorPreview?: PublicProfilePreview | null;
  profileAccessEngine?: ProfileAccessEngine;
}

/**
 * FlashCard — generic surface for ephemeral / time-bound content.
 * Domain-agnostic: any feature can use it for "moments" that fade.
 */
export function FlashCard({
  title,
  description,
  ttl,
  action,
  onOpen,
  origin = "real",
  authorPreview,
  profileAccessEngine = "flash",
}: FlashCardProps) {
  const { t } = useI18n();
  return (
    <SmartCard
      interactive={!!onOpen}
      onClick={onOpen}
      tone="elevated"
      eyebrow={
        <span className="inline-flex items-center gap-1.5">
          <Icon as={Zap} size="xs" />
          {origin === "demo" ? t("demo.label") : t("status.live")}
        </span>
      }
      title={title}
      description={description}
      trailing={ttl ? <Indicator tone="warning" label={ttl} /> : undefined}
      footer={
        authorPreview || action ? (
          <div className="grid gap-2">
            {authorPreview ? <ProfilePreview
              profile={authorPreview}
              origin={origin}
              engine={profileAccessEngine}
            /> : null}
            {action}
          </div>
        ) : undefined
      }
    />
  );
}
