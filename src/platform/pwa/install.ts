/**
 * Installability platform layer: captures browser install lifecycle events
 * independently of React mount timing and exposes them as reactive state.
 */
import { useEffect, useState } from "react";

import { getPlatformCapabilities, type PlatformOS } from "@/lib/platform/capabilities";
import { watchForUpdates } from "./update";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function getManualInstallInstructions(\n  os: PlatformOS,\n  secureContext: boolean,\n  standalone: boolean,\n): "ios" | "android" | null {
  if (standalone || !secureContext) return null;
  return os === "ios" || os === "android" ? os : null;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;
let registrationScheduled = false;
let installListenersAttached = false;
let appInstalledInSession = false;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function isStandalone(): boolean {
  return getPlatformCapabilities().standalone;
}

/** Capture beforeinstallprompt even when React mounts after the browser event. */
function attachInstallLifecycleListeners(): void {
  if (typeof window === "undefined" || installListenersAttached) return;
  installListenersAttached = true;

  window.addEventListener("beforeinstallprompt", (event: Event) => {
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    notify();
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    appInstalledInSession = true;
    notify();
  });
}

attachInstallLifecycleListeners();

/** Registers the service worker once, in production, even when load has passed. */
export function registerServiceWorker(): void {
  if (\n    typeof window === "undefined" ||\n    !("serviceWorker" in navigator) ||\n    !import.meta.env.PROD ||\n    registrationScheduled\n  ) {\n    return;\n  }
  registrationScheduled = true;

  const register = () => {
    void navigator.serviceWorker.register("/sw.js", { scope: "/" })
      .then((registration) => watchForUpdates(registration))
      .catch(() => {\n        registrationScheduled = false;\n      });
  };

  if (document.readyState === "complete") register();
  else window.addEventListener("load", register, { once: true });
}

export function useInstallPrompt() {
  const capabilities = getPlatformCapabilities();
  const [hydrated, setHydrated] = useState(false);
  const [available, setAvailable] = useState(deferredPrompt !== null);
  const [installed, setInstalled] = useState(appInstalledInSession || capabilities.standalone);

  useEffect(() => {
    attachInstallLifecycleListeners();
    setHydrated(true);
    const sync = () => {
      setAvailable(deferredPrompt !== null);
      setInstalled(appInstalledInSession || isStandalone());
    };
    listeners.add(sync);
    sync();

    const displayMode = window.matchMedia("(display-mode: standalone)");
    displayMode.addEventListener?.("change", sync);
    return () => {
      listeners.delete(sync);
      displayMode.removeEventListener?.("change", sync);
    };
  }, []);

  async function install(): Promise<"accepted" | "dismissed" | "unavailable"> {
    const promptEvent = deferredPrompt;
    if (!promptEvent) return "unavailable";
    try {
      await promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      if (deferredPrompt === promptEvent) deferredPrompt = null;
      notify();
      return outcome;
    } catch {
      if (deferredPrompt === promptEvent) deferredPrompt = null;
      notify();
      return "unavailable";
    }
  }

  const isInstalled = installed || appInstalledInSession || capabilities.standalone;
  const manualInstructions = getManualInstallInstructions(\n    capabilities.os,\n    capabilities.secureContext,\n    isInstalled,\n  );
  return {
    available: hydrated && !isInstalled && (available || manualInstructions !== null),
    installed: isInstalled,
    install,
    manualInstructions: available ? null : manualInstructions,
  };
}
