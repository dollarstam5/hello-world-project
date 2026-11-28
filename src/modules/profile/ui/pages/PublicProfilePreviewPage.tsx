import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, EyeOff, UserRound } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Surface } from "@/shared/components/Surface";
import { useProfileService } from "@/modules/profile/application/ProfileServiceContext";
import type { PublicProfilePreviewRecord } from "@/modules/profile/model/profile";
import { useI18n } from "@/platform/internationalization/useI18n";

export function PublicProfilePreviewPage() {
  const { t } = useI18n();
  const { loadCurrentProfile, loadPublicProfilePreview } = useProfileService();
  const [preview, setPreview] = useState<PublicProfilePreviewRecord | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const current = await loadCurrentProfile();
        if (!active) return;
        if (current.error || !current.profile) {
          setFailed(Boolean(current.error));
          setEnabled(false);
          return;
        }
        setEnabled(current.profile.public_profile_enabled);
        if (!current.profile.public_profile_enabled) return;
        const result = await loadPublicProfilePreview(current.profile.public_profile_id);
        if (!active) return;
        setPreview(result.profile);
        setFailed(Boolean(result.error));
      } catch {
        if (active) setFailed(true);
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [loadCurrentProfile, loadPublicProfilePreview]);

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
        <h1 className="text-fluid-display-sm">{t("space.preview.public.title")}</h1>
        <p className="text-subtitle">{t("profile.preview.desc")}</p>
      </header>

      {loading ? (
        <p role="status" className="text-sm text-muted-foreground">
          {t("app.loading")}
        </p>
      ) : failed ? (
        <p role="alert" className="text-sm text-destructive">
          {t("profile.error")}
        </p>
      ) : preview ? (
        <Surface variant="elevated" padding="lg" bordered className="stack-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {t("profile.preview.publicDescription")}
          </p>
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarFallback>
                <UserRound className="h-5 w-5" aria-hidden />
              </AvatarFallback>
            </Avatar>
            <h2 className="font-semibold">{preview.display_name}</h2>
          </div>
          {preview.bio ? (
            <div className="stack-1">
              <h3 className="text-sm font-semibold">{t("profile.preview.about")}</h3>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{preview.bio}</p>
            </div>
          ) : null}
        </Surface>
      ) : (
        <Surface variant="sunken" padding="lg" bordered className="stack-3">
          <EyeOff className="h-5 w-5 text-muted-foreground" aria-hidden />
          <h2 className="font-semibold">
            {t(
              enabled
                ? "profile.preview.unavailable.title"
                : "profile.visibility.private.title",
            )}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t(
              enabled
                ? "profile.preview.unavailable.desc"
                : "profile.preview.private.desc",
            )}
          </p>
          <Button asChild variant="outline">
            <Link to="/espace/parametres/profil">{t("profile.visibility.title")}</Link>
          </Button>
        </Surface>
      )}
    </div>
  );
}
