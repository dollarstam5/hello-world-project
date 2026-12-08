/**
 * Coordinates explicit service-worker updates and reloads across open tabs.
 */
import { useEffect, useState } from "react";

let waitingWorker: ServiceWorker | null = null;
let reloadOnControllerChange = false;
let reloadSignalTimeout: number | undefined;

function armReloadSignal(): void {
  reloadOnControllerChange = true;
  if (reloadSignalTimeout !== undefined) window.clearTimeout(reloadSignalTimeout);
  reloadSignalTimeout = window.setTimeout(() => {
    reloadOnControllerChange = false;
    reloadSignalTimeout = undefined;
  }, 10000);
}
const listeners = new Set<(ready: boolean) => void>();
const watchedRegistrations = new WeakSet<ServiceWorkerRegistration>();
const UPDATE_SIGNAL_KEY = "vitalis:pwa:update-activation";

function announce(worker: ServiceWorker | null) {
  waitingWorker = worker;
  listeners.forEach((listener) => listener(worker !== null));
}

function signalOtherTabs() {
  try {
    if ("BroadcastChannel" in window) {
      const channel = new BroadcastChannel(UPDATE_SIGNAL_KEY);
      channel.postMessage("apply");
      channel.close();
    }
  } catch {
    // Storage event below is the compatibility fallback.
  }
  try {
    localStorage.setItem(UPDATE_SIGNAL_KEY, String(Date.now()));
    localStorage.removeItem(UPDATE_SIGNAL_KEY);
  } catch {
    // Cross-tab coordination is best effort in restricted storage contexts.
  }
}

if (typeof window !== "undefined") {
  try {
    if ("BroadcastChannel" in window) {
      const channel = new BroadcastChannel(UPDATE_SIGNAL_KEY);
      channel.addEventListener("message", (event) => {
        if (event.data === "apply") armReloadSignal();
      });
    }
  } catch {
    // Use the storage event fallback.
  }
  window.addEventListener("storage", (event) => {
    if (event.key === UPDATE_SIGNAL_KEY && event.newValue) {
      armReloadSignal();
    }
  });
  navigator.serviceWorker?.addEventListener("controllerchange", () => {
    if (!reloadOnControllerChange) return;
    reloadOnControllerChange = false;
    if (reloadSignalTimeout !== undefined) window.clearTimeout(reloadSignalTimeout);
    reloadSignalTimeout = undefined;
    waitingWorker = null;
    window.location.reload();
  });
}

/** Called with the fresh registration; safe if multiple app roots invoke it. */
export function watchForUpdates(registration: ServiceWorkerRegistration): void {
  if (watchedRegistrations.has(registration)) return;
  watchedRegistrations.add(registration);

  if (registration.waiting && navigator.serviceWorker.controller) {
    announce(registration.waiting);
  }

  registration.addEventListener("updatefound", () => {
    const installing = registration.installing;
    if (!installing) return;
    installing.addEventListener("statechange", () => {
      if (installing.state === "installed" && navigator.serviceWorker.controller) {
        announce(installing);
      }
    });
  });

  const interval = window.setInterval(
    () => {
      void registration.update().catch(() => undefined);
    },
    60 * 60 * 1000,
  );
  window.addEventListener("pagehide", () => window.clearInterval(interval), { once: true });
}

export function useAppUpdate() {
  const [ready, setReady] = useState(waitingWorker !== null);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    const listener = (value: boolean) => setReady(value);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  function apply() {
    const worker = waitingWorker;
    if (!worker || applying) return;

    setApplying(true);
    armReloadSignal();
    signalOtherTabs();

    const timeout = window.setTimeout(() => {
      reloadOnControllerChange = false;
      if (reloadSignalTimeout !== undefined) window.clearTimeout(reloadSignalTimeout);
      reloadSignalTimeout = undefined;
      setApplying(false);
    }, 10000);
    try {
      worker.postMessage({ type: "SKIP_WAITING" });
    } catch {
      window.clearTimeout(timeout);
      reloadOnControllerChange = false;
      if (reloadSignalTimeout !== undefined) window.clearTimeout(reloadSignalTimeout);
      reloadSignalTimeout = undefined;
      setApplying(false);
    }
  }

  return { ready, applying, apply };
}
