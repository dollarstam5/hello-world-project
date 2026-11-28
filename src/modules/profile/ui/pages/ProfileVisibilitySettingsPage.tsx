import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Surface } from "@/shared/components/Surface";
import { useProfileService } from "@/modules/profile/application/ProfileServiceContext";
import { useI18n } from "@/platform/internationalization/useI18n";

export function ProfileVisibilitySettingsPage() {
  const { t } = useI18n();
  const { loadCurrentProfile, updateProfileVisibility } = useProfileService();
  const [userId, setUserId] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [publicProfileId, setPublicProfileId] = useState<string | null>(null);
  const [hasDisplayName, setHasDisplayName] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    let active = true;
    void loadCurrentProfile()
      .then((result) => {
        if (!active) return;
        setUserId(result.userId);
        setEnabled(result.profile?.public_profile_enabled ?? false);
        setPublicProfileId(result.profile?.public_profile_id ?? null);
        setHasDisplayName(Boolean(result.profile?.display_name.trim()));
        if (result.error || (result.userId && !result.profile)) {
          setError("profile.error");
        }
      })
      .catch(() => {
        if (active) setError("profile.error");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [loadCurrentProfile]);

  async function toggleVisibility() {
    if (!userId || saving) return;
    setSaving(true);
    setError(null);
    setNotice(false);
    try {
      const result = await updateProfileVisibility(!enabled, userId);
      if (result.error) {
        setError(result.error instanceof Error ? result.error.message : "profile.error");
      } else {
        setEnabled(!enabled);
        setNotice(true);
      }
    } catch {
      setError("profile.error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="page-shell stack-6">
      <header className="stack-2">
        <Button asChild variant="ghost" className="-ml-3 w-fit">
          <Link to="/espace">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden />
            {t("space.back")}
          </Link>
        </Button>
        <p className="text-sm font-medium text-primary">{t("space.title")}</p>
        <h1 className="text-fluid-display-sm">{t("profile.visibility.title")}</h1>
        <p className="text-subtitle">{t("profile.visibility.desc")}</p>
      </header>

      {loading ? (
        <p role="status" className="text-sm text-muted-foreground">
          {t("app.loading")}
        </p>
      ) : !userId ? (
        <Surface variant="sunken" padding="lg" bordered className="stack-3">
          <p className="text-sm text-muted-foreground">{t("profile.signInHint")}</p>
          <Button asChild>
            <Link to="/auth">{t("auth.signIn")}</Link>
          </Button>
        </Surface>
      ) : (
        <>
          {notice ? (
            <p role="status" className="text-sm text-primary">
              {t("profile.visibility.saved")}
            </p>
          ) : null}
          {error ? (
            <p
              role="alert"
              className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {t(
                error === "profile.visibility.nameRequired"
                  ? "profile.visibility.nameRequired"
                  : "profile.error",
              )}
            </p>
          ) : null}
          <Surface variant="elevated" padding="lg" bordered className="stack-3">
            <div className="flex items-center gap-2">
              {enabled ? (
                <Eye className="h-5 w-5 text-primary" aria-hidden />
              ) : (
                <EyeOff className="h-5 w-5 text-muted-foreground" aria-hidden />
              )}
              <h2 className="font-semibold">
                {t(
                  enabled
                    ? "profile.visibility.public.title"
                    : "profile.visibility.private.title",
                )}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t(
                enabled
                  ? "profile.visibility.public.desc"
                  : "profile.visibility.private.desc",
              )}
            </p>
            {!hasDisplayName && !enabled ? (
              <p className="text-sm text-muted-foreground">
                {t("profile.visibility.nameRequired")}
              </p>
            ) : null}
            <Button
              type="button"
              onClick={() => void toggleVisibility()}
              disabled={saving || (!enabled && !hasDisplayName)}
            >
              {t(
                enabled
                  ? "profile.visibility.makePrivate"
                  : "profile.visibility.makePublic",
              )}
            </Button>
            <Button asChild variant="outline">
              <Link to="/espace/apercu">{t("profile.visibility.preview")}</Link>
            </Button>
            {enabled && publicProfileId ? (
              <Button asChild variant="outline">
                <Link to="/profil/$publicProfileId" params={{ publicProfileId }}>
                  {t("profile.visibility.openPublic")}
                </Link>
              </Button>
            ) : null}
          </Surface>
          <Surface variant="sunken" padding="md" bordered className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t("profile.visibility.guardrail")}
            </p>
          </Surface>
        </>
      )}
    </div>
  );
}
