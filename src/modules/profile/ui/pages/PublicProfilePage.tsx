import { useEffect, useState } from "react";
import { EyeOff, UserRound } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Surface } from "@/shared/components/Surface";
import { useProfileService } from "@/modules/profile/application/ProfileServiceContext";
import type { PublicProfilePreviewRecord } from "@/modules/profile/model/profile";
import { useI18n } from "@/platform/internationalization/useI18n";

export function PublicProfilePage({ publicProfileId }: { publicProfileId: string }) {
  const { t } = useI18n();
  const { loadPublicProfilePreview } = useProfileService();
  const [profile, setProfile] = useState<PublicProfilePreviewRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    void loadPublicProfilePreview(publicProfileId)
      .then((result) => {
        if (!active) return;
        setProfile(result.profile);
        setFailed(Boolean(result.error));
      })
      .catch(() => {
        if (active) setFailed(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [loadPublicProfilePreview, publicProfileId]);

  return (
    <main className="page-shell stack-6">
      <header className="stack-2">
        <p className="text-sm font-medium text-primary">Vitalis</p>
        <h1 className="text-fluid-display-sm">{t("profile.preview.publicTitle")}</h1>
        <p className="text-subtitle">{t("profile.preview.publicDescription")}</p>
      </header>
      {loading ? (
        <p role="status" className="text-sm text-muted-foreground">
          {t("app.loading")}
        </p>
      ) : failed ? (
        <p role="alert" className="text-sm text-destructive">
          {t("profile.error")}
        </p>
      ) : profile ? (
        <Surface variant="elevated" padding="lg" bordered className="stack-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarFallback>
                <UserRound className="h-5 w-5" aria-hidden />
              </AvatarFallback>
            </Avatar>
            <h2 className="font-semibold">{profile.display_name}</h2>
          </div>
          {profile.bio ? (
            <div className="stack-1">
              <h3 className="text-sm font-semibold">{t("profile.preview.about")}</h3>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{profile.bio}</p>
            </div>
          ) : null}
        </Surface>
      ) : (
        <Surface variant="sunken" padding="lg" bordered className="stack-3">
          <EyeOff className="h-5 w-5 text-muted-foreground" aria-hidden />
          <h2 className="font-semibold">{t("profile.preview.notFound.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("profile.preview.notFound.desc")}
          </p>
        </Surface>
      )}
    </main>
  );
}
