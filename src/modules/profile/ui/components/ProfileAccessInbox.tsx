import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Surface } from "@/shared/components/Surface";
import type { ProfileAccessRequest } from "@/shared/types/profile-access";
import { useProfileAccessService } from "@/modules/profile/application/ProfileAccessServiceContext";
import { useI18n } from "@/platform/internationalization/useI18n";

const engineLabels = {
  flash: "profile.access.engine.flash",
  scan: "profile.access.engine.scan",
  radar: "profile.access.engine.radar",
} as const;

export function ProfileAccessInbox() {
  const { t } = useI18n();
  const { listIncoming, respond, revoke } = useProfileAccessService();
  const [requests, setRequests] = useState<ProfileAccessRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    setFailed(false);
    try {
      const result = await listIncoming();
      if (result.error) {
        setFailed(true);
      } else {
        setRequests(result.requests);
      }
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, [listIncoming]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function decide(
    request: ProfileAccessRequest,
    decision: "approved" | "denied" | "revoked",
  ) {
    setBusyId(request.id);
    setFailed(false);
    try {
      const result =
        decision === "revoked" ? await revoke(request.id) : await respond(request.id, decision);
      if (result.error) {
        setFailed(true);
      } else {
        setRequests((current) =>
          current.map((item) =>
            item.id === request.id
              ? { ...item, status: decision, responded_at: new Date().toISOString() }
              : item,
          ),
        );
      }
    } catch {
      setFailed(true);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="stack-3" aria-labelledby="profile-access-heading">
      <h2 id="profile-access-heading" className="text-base font-semibold">
        {t("profile.access.inbox.title")}
      </h2>
      {loading ? (
        <p role="status" className="text-sm text-muted-foreground">
          {t("app.loading")}
        </p>
      ) : failed ? (
        <Surface variant="sunken" padding="md" bordered className="stack-2">
          <p role="alert" className="text-sm text-destructive">
            {t("profile.access.inbox.error")}
          </p>
          <Button type="button" variant="outline" onClick={() => void refresh()}>
            {t("common.retry")}
          </Button>
        </Surface>
      ) : requests.length === 0 ? (
        <Surface variant="sunken" padding="md" bordered>
          <p className="text-sm text-muted-foreground">{t("profile.access.inbox.empty")}</p>
        </Surface>
      ) : (
        <div className="stack-2">
          {requests.map((request) => (
            <Surface
              key={request.id}
              variant="elevated"
              padding="md"
              bordered
              className="stack-2"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium">
                  {request.requester_display_name || t("profile.access.inbox.requester")}
                </p>
                <span className="rounded-full bg-surface px-2.5 py-1 text-xs text-muted-foreground">
                  {t(engineLabels[request.engine])}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {t("profile.access.inbox.requesterHint")} ·{" "}
                {t(`profile.access.status.${request.status}`)}
              </p>
              {request.status === "pending" ? (
                <div className="flex flex-wrap justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={busyId === request.id}
                    onClick={() => void decide(request, "denied")}
                  >
                    {t("profile.access.deny")}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    disabled={busyId === request.id}
                    onClick={() => void decide(request, "approved")}
                  >
                    {t("profile.access.approve")}
                  </Button>
                </div>
              ) : request.status === "approved" ? (
                <div className="flex justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={busyId === request.id}
                    onClick={() => void decide(request, "revoked")}
                  >
                    {t("profile.access.revoke")}
                  </Button>
                </div>
              ) : null}
            </Surface>
          ))}
        </div>
      )}
    </section>
  );
}
