import { MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n/useI18n";
import { haptic } from "@/platform/device/haptics";
import type { useReelProximityController } from "@/domains/presence/model/useReelProximityController";

type ReelController = ReturnType<typeof useReelProximityController>;

export function ReelDiscoveryPrompt({ controller }: { controller: ReelController }) {
  const { t } = useI18n();
  const {
    discoveryEnabled,
    discoveryAccess,
    canUseMemberReel,
    access,
    locationMessage,
    requestDiscovery,
    guestSessionLoading,
    beginGuestSession,
    guestSessionMessage,
    ignoreLocation,
  } = controller;
  if (discoveryEnabled) return null;

  const title =
    discoveryAccess === "prompt" && !canUseMemberReel
      ? access.mode === "guest"
        ? t("reel.ui.guestTitle")
        : access.mode === "visitor"
          ? t("reel.ui.visitorTitle")
          : t("reel.ui.noAccessTitle")
      : discoveryAccess === "prompt"
        ? t("reel.ui.promptTitle")
        : discoveryAccess === "requesting"
          ? t("reel.ui.requestingTitle")
          : discoveryAccess === "denied"
            ? t("reel.ui.privateTitle")
            : t("reel.ui.calmTitle");

  const subtitle =
    discoveryAccess === "prompt" && !canUseMemberReel
      ? access.mode === "guest"
        ? t("reel.ui.guestDescription")
        : access.mode === "visitor"
          ? t("reel.ui.visitorDescription")
          : t("reel.ui.noAccessDescription")
      : discoveryAccess === "prompt"
        ? t("reel.ui.permissionDescription")
        : discoveryAccess === "requesting"
          ? t("reel.ui.waitingDescription")
          : locationMessage || t("reel.ui.locationPausedDescription");

  return (
    <section
      className={`reel-location-card reel-location-card--compact reel-location-card--${discoveryAccess}`}
      aria-label={t("reel.ui.location")}
    >
      <div className="reel-location-card__row">
        <div className="reel-location-card__icon" aria-hidden="true">
          <MapPin size={16} />
        </div>
        <div className="reel-location-card__copy">
          <strong>{title}</strong>
          <p>{subtitle}</p>
        </div>
      </div>
      <div className="reel-location-card__actions">
        {(canUseMemberReel || access.mode === "guest") &&
          (discoveryAccess === "prompt" ||
            discoveryAccess === "ignored" ||
            discoveryAccess === "denied") && (
            <button
              type="button"
              className="reel-location-card__primary native-press"
              onClick={() => {
                haptic.tap();
                void requestDiscovery();
              }}
            >
              {discoveryAccess === "prompt" ? t("reel.ui.seeNearby") : t("reel.ui.retry")}
            </button>
          )}
        {access.mode === "visitor" && (
          <button
            type="button"
            className="reel-location-card__primary native-press"
            disabled={guestSessionLoading}
            onClick={() => {
              haptic.tap();
              void beginGuestSession();
            }}
          >
            {guestSessionLoading ? t("reel.ui.guestLoading") : t("reel.ui.guestContinue")}
          </button>
        )}
        {discoveryAccess === "prompt" && (
          <button
            type="button"
            className="reel-location-card__secondary native-press"
            onClick={() => {
              haptic.tap();
              ignoreLocation();
            }}
          >
            {t("reel.ui.notNow")}
          </button>
        )}
      </div>
      {guestSessionMessage && (
        <p className="reel-location-card__status" role="status">
          {guestSessionMessage}
        </p>
      )}
    </section>
  );
}
