import { Button } from "@/components/ui/button";
import { Surface } from "@/shared/components/Surface";
import { useI18n } from "@/platform/internationalization/useI18n";
import type { EditableProfileField } from "@/modules/profile/model/profile";
import type { MessageKey } from "@/platform/internationalization/messages";

const fieldLabels: Record<EditableProfileField, MessageKey> = {
  display_name: "profile.name",
  handle: "profile.handle",
  locale: "profile.locale",
  bio: "profile.bio.title",
};

interface ProfileUpdateProposalCardProps {
  field: EditableProfileField;
  value: string | null;
  explanation: string;
  saving?: boolean;
  error?: boolean;
  source?: "assistant" | "service";
  onConfirm: () => void;
  onDismiss: () => void;
}

/** Shared confirmation surface for Vita and trusted service profile suggestions. */
export function ProfileUpdateProposalCard({
  field,
  value,
  explanation,
  saving = false,
  error = false,
  source = "assistant",
  onConfirm,
  onDismiss,
}: ProfileUpdateProposalCardProps) {
  const { t } = useI18n();

  return (
    <Surface variant="elevated" padding="md" bordered className="ml-8 stack-2">
      <p className="text-sm font-semibold">
        {t(
          source === "assistant"
            ? "profile.proposal.title.assistant"
            : "profile.proposal.title.service",
        )}
      </p>
      <p className="text-sm">
        <span className="font-medium">{t(fieldLabels[field])}:</span>{" "}
        {value ?? t("profile.notProvided")}
      </p>
      <p className="text-xs leading-relaxed text-muted-foreground">{explanation}</p>
      {error ? (
        <p role="alert" className="text-xs text-destructive">
          {t("assistant.profileProposal.error")}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          loading={saving}
          disabled={saving}
          onClick={onConfirm}
        >
          {t("assistant.profileProposal.confirm")}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={saving}
          onClick={onDismiss}
        >
          {t("assistant.profileProposal.dismiss")}
        </Button>
      </div>
    </Surface>
  );
}
