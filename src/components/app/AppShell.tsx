import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { BottomNav } from "./BottomNav";
import { useExperienceBoot } from "@/app/bootstrap";
import { OfflineBanner } from "@/components/experience/OfflineBanner";
import { AppHeader } from "@/components/experience/AppHeader";
import { InstallBanner } from "@/components/experience/InstallBanner";
import { UpdateBanner } from "@/components/experience/UpdateBanner";
import { useResponsive } from "@/lib/platform/useResponsive";
import { useAssistantPreferences } from "@/lib/app/assistant-preferences";
import { AssistantNoticeLayer } from "@/components/experience/AssistantNoticeLayer";
import { useOnboarding } from "@/features/onboarding";
import { SyncEngineLoader } from "./SyncEngineLoader";
import { CommunicationRuntimeProvider } from "@/features/communication/CommunicationRuntimeProvider";
import { useAuth } from "@/domains/auth/model/useAuth";
import { useI18n } from "@/lib/i18n/useI18n";
import { resetReelActivityProjection } from "@/domains/presence/model/reel-activity-projection";
import { ReelCommunicationBridge } from "@/domains/presence/model/ReelCommunicationBridge";
import { useAccessMode } from "@/domains/access-mode";
import {
  closeOverlayForNavigation,
  useHistoryAwareOverlay,
} from "./useHistoryAwareOverlay";

const MenuSheet = lazy(() =>
  import("./MenuSheet").then((module) => ({ default: module.MenuSheet })),
);
const CommunicationSheet = lazy(() =>
  import("@/components/experience/CommunicationSheet").then((module) => ({
    default: module.CommunicationSheet,
  })),
);
const OnboardingSheet = lazy(() =>
  import("@/components/experience/OnboardingSheet").then((module) => ({
    default: module.OnboardingSheet,
  })),
);

/**
 * AppShell — single mount-point that boots foundation services
 * (theme, i18n, onboarding hydration) and provides the calm canvas:
 *  - one primary five-destination navigation across all app routes
 *  - route-owned headers where an engine needs a dedicated header
 *  - Flash owns its own engine header; the shared primary navigation remains
 *  - optional assistant access, controlled by the person
 *  - offline awareness
 *  - first-run guided Vitalis onboarding
 *  - low-end / reduced-motion gating (Phase 5/5)
 */
export function AppShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [communicationOpen, setCommunicationOpen] = useState(false);
  const menuOverlay = useHistoryAwareOverlay("menu-2x2", menuOpen, setMenuOpen);
  const communicationOverlay = useHistoryAwareOverlay(
    "communication-center",
    communicationOpen,
    setCommunicationOpen,
  );
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const responsive = useResponsive();
  const onboardingReady = useOnboarding((state) => state.hydrated && state.shouldShow);
  const { user, loading: authLoading } = useAuth();
  const access = useAccessMode();
  const { locale } = useI18n();
  const assistantEnabled = useAssistantPreferences((state) => state.enabled);
  const assistantPreferencesHydrated = useAssistantPreferences((state) => state.hydrated);
  const communicationContext = useMemo(
    () => ({
      identity: authLoading
        ? ("loading" as const)
        : user
          ? ("member" as const)
          : ("guest" as const),
      pathname,
      locale,
      assistantEnabled: assistantPreferencesHydrated ? assistantEnabled : null,
    }),
    [assistantEnabled, assistantPreferencesHydrated, authLoading, locale, pathname, user],
  );

  const previousProjectionIdentity = useRef<string | undefined>(undefined);
  const projectionIdentity = access.loading
    ? "loading"
    : access.mode === "member"
      ? `member:${access.memberId ?? "unavailable"}`
      : access.mode === "guest"
        ? `guest:${access.guest?.startedAt ?? "pending"}`
        : "visitor";

  useEffect(() => {
    if (
      previousProjectionIdentity.current !== undefined &&
      previousProjectionIdentity.current !== projectionIdentity
    ) {
      resetReelActivityProjection();
    }
    previousProjectionIdentity.current = projectionIdentity;
  }, [projectionIdentity]);

  useExperienceBoot();

  useEffect(() => {
    useAssistantPreferences.getState().hydrate();
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.classList.toggle("low-end", responsive.shouldReduceEffects);
  }, [responsive.shouldReduceEffects]);

  const closeMenuForNavigation = menuOverlay.closeForNavigation;
  const closeCommunicationForNavigation = communicationOverlay.closeForNavigation;

  useEffect(() => {
    closeMenuForNavigation();
    closeCommunicationForNavigation();
    closeOverlayForNavigation("profile-quick-preview");
  }, [pathname, closeMenuForNavigation, closeCommunicationForNavigation]);

  const bareChrome = pathname.startsWith("/admin") || pathname.startsWith("/auth");
  const isReelRoute = pathname === "/reel" || pathname.startsWith("/reel/");
  const isFlashRoute = pathname === "/flash" || pathname.startsWith("/flash/");
  const routeOwnsHeader = isReelRoute || isFlashRoute;

  const reduce = responsive.shouldReduceMotion;
  if (bareChrome) {
    return (
      <CommunicationRuntimeProvider
        context={communicationContext}
        sessionIdentityKey={authLoading ? "loading" : (user?.id ?? "guest")}
      >
        <>
          <SyncEngineLoader />
          <div className="relative min-h-dvh bg-background text-foreground antialiased">
            {children}
          </div>
        </>
      </CommunicationRuntimeProvider>
    );
  }

  return (
    <CommunicationRuntimeProvider
      context={communicationContext}
      sessionIdentityKey={authLoading ? "loading" : (user?.id ?? "guest")}
    >
      <div className="relative min-h-dvh bg-background text-foreground antialiased">
        <SyncEngineLoader />
        <ReelCommunicationBridge />
        <AssistantNoticeLayer />
        <OfflineBanner />
        {!routeOwnsHeader && (
          <AppHeader onOpenCommunication={() => communicationOverlay.onOpenChange(true)} />
        )}
        <main
          id="main"
          className="relative mx-auto w-full max-w-screen-md touch-pan-y overscroll-y-auto pb-28"
          style={{ paddingBottom: "calc(9rem + var(--safe-bottom))" }}
        >
          <div key={pathname} className={reduce ? undefined : "motion-rise-in"}>
            {children}
          </div>
        </main>

        <BottomNav onOpenMenu={() => menuOverlay.onOpenChange(true)} menuOpen={menuOpen} />
        {menuOpen && (
          <Suspense fallback={null}>
            <MenuSheet
              open={menuOpen}
              onOpenChange={menuOverlay.onOpenChange}
              onNavigate={menuOverlay.closeForNavigation}
            />
          </Suspense>
        )}
        {communicationOpen && (
          <Suspense fallback={null}>
            <CommunicationSheet
              open={communicationOpen}
              onOpenChange={communicationOverlay.onOpenChange}
              onNavigate={communicationOverlay.closeForNavigation}
            />
          </Suspense>
        )}
        <InstallBanner />
        <UpdateBanner />
        {onboardingReady && (
          <Suspense fallback={null}>
            <OnboardingSheet />
          </Suspense>
        )}
      </div>
    </CommunicationRuntimeProvider>
  );
}
