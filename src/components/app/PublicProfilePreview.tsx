import { useState } from "react";
import { ChevronRight, MapPin, UserRound } from "lucide-react";
import type { PublicProfilePreview as PublicProfilePreviewData } from "@eco/core-contracts";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { ProfileAccessEngine } from "@/shared/types/profile-access";
import { useProfileAccessService } from "@/modules/profile";
import { Sheet } from "./Sheet";
import { useI18n } from "@/lib/i18n/useI18n";

interface PublicProfilePreviewProps {
  profile: PublicProfilePreviewData;
  origin: "real" | "demo";
  engine: ProfileAccessEngine;
}

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toLocaleUpperCase();
}

/** Limited author preview with an explicit, engine-scoped full-profile request. */
export function PublicProfilePreview({ profile, origin, engine }: PublicProfilePreviewProps) {
  const { t } = useI18n();
  const { requestAccess, loadFullProfile } = useProfileAccessService();
  const [open, setOpen] = useState(false);
  const [requesting, setRequesting] = useState(false);
  const [requested, setRequested] = useState(false);
  const [requestError, setRequestError] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(false);
  const [fullProfile, setFullProfile] = useState<{
    display_name: string;
    handle: string | null;
    bio: string;
    locale: string;
  } | null>(null);
  const [accessCheckFailed, setAccessCheckFailed] = useState(false);
  const areaLabel =
    profile.areaLabel === "Lieu non précisé" ? t("common.location.unspecified") : profile.areaLabel;

  async function askForFullProfile() {
    if (origin !== "real" || requesting || fullProfile) return;
    setRequesting(true);
    setRequestError(false);
    try {
      const result = await requestAccess(profile.profileRef, engine);
      if (result.error || !result.request) {
        setRequestError(true);
      } else {
        setRequested(true);
        if (result.request.status === "approved") {
          await checkFullProfileAccess();
        }
      }
    } catch {
      setRequestError(true);
    } finally {
      setRequesting(false);
    }
  }

  async function checkFullProfileAccess() {
    if (origin !== "real" || checkingAccess) return;
    setCheckingAccess(true);
    setAccessCheckFailed(false);
    try {
      const result = await loadFullProfile(profile.profileRef, engine);
      if (result.error) {
        setAccessCheckFailed(true);
      } else {
        setFullProfile(result.profile);
      }
    } catch {
      setAccessCheckFailed(true);
    } finally {
      setCheckingAccess(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("profile.preview.open")}
        className="flex min-h-12 w-full items-center gap-2.5 rounded-xl text-left outline-none transition-colors hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Avatar className="h-9 w-9 border border-border-soft">
          {profile.avatarUrl ? <AvatarImage src={profile.avatarUrl} alt="" /> : null}
          <AvatarFallback className="bg-primary-soft text-xs font-semibold text-primary">
            {initials(profile.displayName) || <UserRound className="h-4 w-4" aria-hidden />}
          </AvatarFallback>
        </Avatar>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">
            {profile.displayName || t("profile.preview.member")}
          </span>
          <span className="block truncate text-xs text-muted-foreground" title={profile.summary}>
            {profile.summary}
          </span>
          <span className="flex min-w-0 items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3 shrink-0" aria-hidden />
            <span className="truncate">{areaLabel}</span>
          </span>
        </span>
        <span className="max-w-24 truncate rounded-full bg-surface px-2 py-1 text-[10px] font-medium text-muted-foreground">
          {t(`flash.category.${profile.category}`)}
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
      </button>

      <Sheet
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          if (!nextOpen) setFullProfile(null);
        }}
        title={profile.displayName || t("profile.preview.member")}
        description={
          origin === "demo"
            ? t("profile.preview.demoDescription")
            : t("profile.preview.limitedDescription")
        }
        side="bottom"
        className="max-h-[82dvh] overflow-y-auto"
      >
        <div className="flex items-center gap-3 pb-4">
          <Avatar className="h-16 w-16 border border-border-soft">
            {profile.avatarUrl ? <AvatarImage src={profile.avatarUrl} alt="" /> : null}
            <AvatarFallback className="bg-primary-soft text-lg font-semibold text-primary">
              {initials(profile.displayName) || <UserRound className="h-6 w-6" aria-hidden />}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="font-semibold">{profile.displayName || t("profile.preview.member")}</p>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {areaLabel}
            </p>
            <span className="mt-2 inline-flex rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary">
              {t(`flash.category.${profile.category}`)}
            </span>
          </div>
        </div>
        <div className="rounded-2xl bg-surface p-4">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {t("profile.preview.about")}
          </p>
          <p className="text-sm leading-relaxed">{profile.summary}</p>
        </div>
        {origin === "real" ? (
          <div className="mt-4 space-y-2">
            {fullProfile ? (
              <p role="status" className="rounded-xl bg-primary-soft px-3 py-2 text-sm text-primary">
                {t("profile.access.fullProfile")}
              </p>
            ) : (
              <Button
                type="button"
                className="w-full"
                disabled={requesting}
                onClick={() => void askForFullProfile()}
              >
                {requesting
                  ? t("profile.access.requesting")
                  : requested
                    ? t("profile.access.requestAgain")
                    : t("profile.access.request")}
              </Button>
            )}
            {requested && !fullProfile ? (
              <Button
                type="button"
                variant="outline"
                className="w-full"
                disabled={checkingAccess}
                onClick={() => void checkFullProfileAccess()}
              >
                {checkingAccess ? t("profile.access.checking") : t("profile.access.check")}
              </Button>
            ) : null}
            {requested && !fullProfile && !checkingAccess && !accessCheckFailed ? (
              <p className="text-xs text-muted-foreground">{t("profile.access.notGranted")}</p>
            ) : null}
            {accessCheckFailed ? (
              <p role="alert" className="text-xs text-destructive">
                {t("profile.access.checkError")}
              </p>
            ) : null}
            {requestError ? (
              <p role="alert" className="text-xs text-destructive">
                {t("profile.access.requestError")}
              </p>
            ) : null}
          </div>
        ) : (
          <p className="pt-3 text-xs text-muted-foreground">{t("demo.label")}</p>
        )}
      </Sheet>
    </>
  );
}
