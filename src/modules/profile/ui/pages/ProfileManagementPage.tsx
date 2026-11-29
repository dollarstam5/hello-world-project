import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Globe2, Trash2, UserRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Surface } from "@/shared/components/Surface";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/shared/ui/textarea";
import { ProfileFieldRow } from "./ProfileFieldRow";
import { ProfileAccessInbox } from "../components/ProfileAccessInbox";
import type { ProfileRecord, UdiLevel } from "@/modules/profile/model/profile";
import type { IdentificationGuidance } from "@/modules/profile/services/profile.service";
import { useProfileService } from "@/modules/profile/application/ProfileServiceContext";
import { getMyProfileAvatarUrl } from "@/platform/profile/profile-avatar";
import { useIdentity } from "@/modules/profile/model/identity";
import { useI18n } from "@/platform/internationalization/useI18n";
import type { MessageKey } from "@/platform/internationalization/messages";

type EditableField = "display_name" | "handle";
const identityLevels: UdiLevel[] = ["guest", "identified", "verified", "trusted"];
const identityLabels: Record<UdiLevel, MessageKey> = {
  guest: "identity.guest",
  identified: "identity.identified",
  verified: "identity.verified",
  trusted: "identity.trusted",
};

export function ProfileManagementPage() {
  const { t, locale, setLocale } = useI18n();
  const { loadCurrentProfile, updateProfileField } = useProfileService();
  const setIdentityName = useIdentity((state) => state.setDisplayName);
  const [profile, setProfile] = useState<ProfileRecord | null>(null);
  const [identification, setIdentification] = useState<IdentificationGuidance | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [confirmRemoveHandle, setConfirmRemoveHandle] = useState(false);
  const [editing, setEditing] = useState<EditableField | null>(null);
  const [draft, setDraft] = useState("");
  const [bioDraft, setBioDraft] = useState("");
  const [notice, setNotice] = useState<MessageKey | "">("");
  const [error, setError] = useState<MessageKey | "">("");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      setLoading(true);
      setLoadFailed(false);
      setError("");
      setAvatarUrl(null);
      try {
        const result = await loadCurrentProfile();
        if (!active) return;

        setUserId(result.userId);
        if (result.userId) {
          void getMyProfileAvatarUrl(result.userId).then((url) => {
            if (active) setAvatarUrl(url);
          });
        }
        setIdentification(result.identification);
        if (result.error || (result.userId && !result.profile)) {
          setLoadFailed(true);
          setError("profile.error");
        } else if (result.profile && result.userId) {
          setProfile(result.profile);
          setBioDraft(result.profile.bio ?? "");
          setIdentityName(result.profile.display_name || undefined, result.userId);
          if (result.profile.locale === "fr" || result.profile.locale === "en") {
            setLocale(result.profile.locale);
          }
        }
      } catch {
        if (active) {
          setLoadFailed(true);
          setError("profile.error");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadProfile();
    return () => {
      active = false;
    };
  }, [loadAttempt, loadCurrentProfile, setIdentityName, setLocale]);

  function beginEdit(field: EditableField) {
    if (!profile) return;
    setError("");
    setNotice("");
    setEditing(field);
    setDraft(profile[field] ?? "");
  }

  async function saveField(field: EditableField) {
    if (!profile || !userId) return;
    const value = draft.trim();

    setSaving(true);
    setError("");
    try {
      const { error: updateError } = await updateProfileField(
        field,
        field === "handle" ? value || null : value,
        userId,
      );

      if (updateError) {
        setError("profile.error");
      } else {
        if (field === "handle") {
          setProfile({ ...profile, handle: value || null });
        } else {
          setProfile({ ...profile, display_name: value });
          setIdentityName(value || undefined, userId);
        }
        setEditing(null);
        setNotice("profile.saved");
      }
    } catch {
      setError("profile.error");
    } finally {
      setSaving(false);
    }
  }

  async function changeLocale(nextLocale: "fr" | "en") {
    if (!profile || !userId) return;
    if (profile.locale === nextLocale) {
      setLocale(nextLocale);
      return;
    }

    setSaving(true);
    setError("");
    try {
      const { error: updateError } = await updateProfileField("locale", nextLocale, userId);
      if (updateError) {
        setError("profile.error");
      } else {
        setProfile({ ...profile, locale: nextLocale });
        setLocale(nextLocale);
        setNotice("profile.saved");
      }
    } catch {
      setError("profile.error");
    } finally {
      setSaving(false);
    }
  }

  async function removeHandle() {
    if (!profile || !userId || !profile.handle) return;

    setSaving(true);
    setError("");
    try {
      const { error: updateError } = await updateProfileField("handle", null, userId);

      if (updateError) {
        setError("profile.error");
      } else {
        setProfile({ ...profile, handle: null });
        setEditing(null);
        setNotice("profile.saved");
      }
    } catch {
      setError("profile.error");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="page-shell py-10 text-center text-sm text-muted-foreground">
        {t("app.loading")}
      </div>
    );
  }

  if (loadFailed) {
    return (
      <div className="page-shell stack-3">
        <h1 className="text-fluid-display-sm">{t("profile.title")}</h1>
        <p role="alert" className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {t(error || "profile.error")}
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setLoadAttempt((attempt) => attempt + 1)}
        >
          {t("common.retry")}
        </Button>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="page-shell stack-4">
        <header className="stack-2">
          <p className="text-sm font-medium text-primary">{t("profile.eyebrow")}</p>
          <h1 className="text-fluid-display-sm">{t("profile.title")}</h1>
          <p className="text-subtitle">{t("profile.signInHint")}</p>
        </header>
        <Button asChild className="h-12 rounded-xl">
          <Link to="/auth" search={{ mode: undefined }}>{t("auth.signIn")}</Link>
        </Button>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="page-shell stack-3">
        <h1 className="text-fluid-display-sm">{t("profile.title")}</h1>
        <p role="alert" className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {t(error || "profile.error")}
        </p>
      </div>
    );
  }

  return (
    <div className="page-shell stack-6">
      <header className="stack-2 motion-rise-in">
        <Button asChild variant="ghost" className="-ml-3 w-fit">
          <Link to="/espace">{t("space.back")}</Link>
        </Button>
        <p className="text-sm font-medium text-primary">{t("profile.eyebrow")}</p>
        <h1 className="text-fluid-display-sm">{t("profile.title")}</h1>
        <p className="text-subtitle max-w-prose">{t("profile.subtitle")}</p>
      </header>

      {notice ? (
        <p role="status" className="rounded-xl bg-primary-soft px-3 py-2 text-sm text-primary">
          {t(notice)}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {t(error)}
        </p>
      ) : null}

      <section className="stack-3">
        <h2 className="text-base font-semibold">{t("profile.avatar")}</h2>
        <Surface variant="elevated" padding="lg" bordered className="flex items-center gap-4">
          <Avatar className="h-16 w-16 border border-border-soft">
            {avatarUrl ? <AvatarImage src={avatarUrl} alt="" /> : null}
            <AvatarFallback className="bg-primary-soft text-primary">
              <UserRound className="h-7 w-7" aria-hidden />
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="font-medium">{t(avatarUrl ? "profile.avatarAvailable" : "profile.notProvided")}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {t("profile.avatarHint")}
            </p>
          </div>
        </Surface>
      </section>

      <section className="stack-3">
        <h2 className="text-base font-semibold">{t("profile.section.identity")}</h2>
        <Surface variant="elevated" padding="lg" bordered>
          <div className="divide-y divide-border-soft">
            <div className="pb-4">
              <ProfileFieldRow
                field="display_name"
                value={profile.display_name}
                label={t("profile.name")}
                editing={editing}
                draft={draft}
                saving={saving}
                t={t}
                onDraftChange={setDraft}
                onSave={(field) => void saveField(field)}
                onCancel={() => setEditing(null)}
                onEdit={beginEdit}
              />
            </div>
            <div className="pt-4">
              <ProfileFieldRow
                field="handle"
                value={profile.handle}
                label={t("profile.handle")}
                editing={editing}
                draft={draft}
                saving={saving}
                t={t}
                onDraftChange={setDraft}
                onSave={(field) => void saveField(field)}
                onCancel={() => setEditing(null)}
                onEdit={beginEdit}
              />
              {profile.handle && editing !== "handle" ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={saving}
                  onClick={() => setConfirmRemoveHandle(true)}
                  className="mt-2 h-10 px-2 text-muted-foreground"
                >
                  <Trash2 className="mr-2 h-4 w-4" aria-hidden />
                  {t("profile.handle.remove")}
                </Button>
              ) : null}
            </div>
          </div>
        </Surface>
      </section>

      <section className="stack-3">
        <h2 className="text-base font-semibold">{t("profile.bio.title")}</h2>
        <Surface variant="elevated" padding="lg" bordered className="stack-3">
          <p className="text-sm text-muted-foreground">{t("profile.bio.hint")}</p>
          <Textarea
            value={bioDraft}
            onChange={(event) => setBioDraft(event.target.value.slice(0, 500))}
            maxLength={500}
            rows={4}
            placeholder={t("profile.bio.placeholder")}
            aria-label={t("profile.bio.title")}
            disabled={saving}
          />
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground">{bioDraft.length}/500</span>
            <Button
              type="button"
              disabled={saving || bioDraft.trim() === (profile.bio ?? "")}
              onClick={() => {
                if (!userId) return;
                setSaving(true);
                setError("");
                void updateProfileField("bio", bioDraft, userId)
                  .then(({ error: updateError }) => {
                    if (updateError) {
                      setError("profile.error");
                    } else {
                      setProfile({ ...profile, bio: bioDraft.trim() });
                      setBioDraft(bioDraft.trim());
                      setNotice("profile.saved");
                    }
                  })
                  .catch(() => setError("profile.error"))
                  .finally(() => setSaving(false));
              }}
            >
              {t("profile.bio.save")}
            </Button>
          </div>
        </Surface>
      </section>

      <section className="stack-3">
        <h2 className="text-base font-semibold">{t("profile.identity")}</h2>
        <Surface variant="sunken" padding="lg" bordered className="stack-3">
          {identification ? (
            <>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">{t("profile.identity.current")}</p>
                <span className="rounded-full border border-border-soft px-3 py-1 text-sm font-medium">
                  {t(identityLabels[identification.currentLevel])}
                </span>
              </div>
              <ol aria-label={t("profile.identity.progress")} className="grid grid-cols-4 gap-2">
                {identityLevels.map((level) => {
                  const current = identityLevels.indexOf(identification.currentLevel);
                  const reached = identityLevels.indexOf(level) <= current;
                  const progressClassName = reached
                    ? "border-primary bg-primary-soft text-primary"
                    : "border-border text-muted-foreground";
                  return (
                    <li key={level} className="min-w-0 text-center">
                      <span
                        className={[
                          "mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full border",
                          progressClassName,
                        ].join(" ")}
                        aria-current={level === identification.currentLevel ? "step" : undefined}
                      >
                        {reached ? (
                          <Check className="h-4 w-4" aria-hidden />
                        ) : (
                          <span className="text-xs">{identityLevels.indexOf(level) + 1}</span>
                        )}
                      </span>
                      <span className="block break-words text-[11px] leading-tight text-muted-foreground">
                        {t(identityLabels[level])}
                      </span>
                    </li>
                  );
                })}
              </ol>
              {identification.systemManaged ? (
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t("profile.identity.systemManaged")}
                </p>
              ) : identification.nextStep ? (
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t("profile.identity.next").replace(
                    "{level}",
                    t(identityLabels[identification.nextStep]),
                  )}
                </p>
              ) : (
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t("profile.identity.currentComplete")}
                </p>
              )}
            </>
          ) : (
            <p role="status" className="text-sm text-muted-foreground">
              {t("profile.identity.unavailable")}
            </p>
          )}
          <p className="text-xs leading-relaxed text-muted-foreground">
            {t("profile.identity.assistantHint")}
          </p>
        </Surface>
      </section>

      <section className="stack-3">
        <h2 className="text-base font-semibold">{t("profile.section.preferences")}</h2>
        <Surface variant="elevated" padding="lg" bordered className="stack-3">
          <div className="flex items-start gap-3">
            <Globe2 className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="font-medium">{t("profile.locale")}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t("profile.localeHint")}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              variant={locale === "fr" ? "default" : "outline"}
              disabled={saving}
              onClick={() => void changeLocale("fr")}
            >
              Français
            </Button>
            <Button
              type="button"
              variant={locale === "en" ? "default" : "outline"}
              disabled={saving}
              onClick={() => void changeLocale("en")}
            >
              English
            </Button>
          </div>
        </Surface>
      </section>

      <section className="stack-2">
        <h2 className="text-base font-semibold">{t("profile.section.protection")}</h2>
        <Surface variant="sunken" padding="md" bordered>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("profile.systemFields")}
          </p>
        </Surface>
      </section>

      {userId ? <ProfileAccessInbox /> : null}

      <AlertDialog open={confirmRemoveHandle} onOpenChange={setConfirmRemoveHandle}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("profile.handle.removeTitle")}</AlertDialogTitle>
            <AlertDialogDescription>{t("profile.handle.removeConfirm")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={saving}
              onClick={() => void removeHandle()}
            >
              {t("profile.handle.remove")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
