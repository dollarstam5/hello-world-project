import { useEffect } from "react";
import type { SyncWorkerCommand, SyncWorkerEvent } from "@eco/core-contracts";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { resetSyncStatus, useSyncStatusStore } from "./sync-status";
import {
  activateLocalDataScope,
  deactivateLocalDataScope,
  resolveLocalDataScope,
} from "./local-scope";

/**
 * Bridge between the application and the synchronisation worker.
 *
 * The application never synchronises anything itself: it only tells the worker
 * who is signed in and when it might be worth trying again.
 */

const MAX_AUTOMATIC_RESTARTS = 5;
const INITIAL_RESTART_DELAY_MS = 1_000;
const MAX_RESTART_DELAY_MS = 30_000;

let worker: Worker | null = null;
let activeOwnerId: string | null = null;
let lastStartCommand: Extract<SyncWorkerCommand, { type: "start" }> | null = null;
let recoveryTimer: number | null = null;
let restartAttempts = 0;

function clearRecoveryTimer(): void {
  if (recoveryTimer !== null && typeof window !== "undefined") {
    window.clearTimeout(recoveryTimer);
  }
  recoveryTimer = null;
}

function setWorkerFailureState(): void {
  // A worker crash does not imply queued local mutations were discarded.
  useSyncStatusStore.getState().setState({
    phase: "error",
    messageKey: "sync.retrying",
  });
}

function scheduleRecovery(): void {
  if (
    !isSupported() ||
    !lastStartCommand ||
    recoveryTimer !== null ||
    restartAttempts >= MAX_AUTOMATIC_RESTARTS
  ) {
    return;
  }

  const delay = Math.min(
    INITIAL_RESTART_DELAY_MS * 2 ** restartAttempts,
    MAX_RESTART_DELAY_MS,
  );
  restartAttempts += 1;
  recoveryTimer = window.setTimeout(() => {
    recoveryTimer = null;
    startWorker();
  }, delay);
}

function handleWorkerFailure(failedWorker: Worker): void {
  if (worker !== failedWorker) return;
  failedWorker.terminate();
  worker = null;
  setWorkerFailureState();
  scheduleRecovery();
}

function isSupported(): boolean {
  return typeof window !== "undefined" && typeof Worker !== "undefined";
}

function send(command: SyncWorkerCommand): void {
  worker?.postMessage(command);
}

function retryWorkerNow(): void {
  if (!lastStartCommand) return;
  clearRecoveryTimer();
  restartAttempts = 0;
  if (worker) send({ type: "sync-now" });
  else startWorker();
}

/** Asks the worker to synchronise now, recovering it when absent. */
export function requestSyncNow(): void {
  retryWorkerNow();
}

function startWorker(): void {
  if (!isSupported() || !lastStartCommand || worker) return;

  let created: Worker;
  try {
    created = new Worker(new URL("./sync.worker.ts", import.meta.url), {
      type: "module",
    });
  } catch {
    setWorkerFailureState();
    scheduleRecovery();
    return;
  }

  created.addEventListener("message", (event: MessageEvent<SyncWorkerEvent>) => {
    // Drop queued events from a worker that no longer owns this controller.
    if (worker !== created) return;

    if (event.data.type === "state") {
      useSyncStatusStore.getState().setState(event.data.state);
    }
  });

  worker = created;

  created.addEventListener("error", (event: ErrorEvent) => {
    event.preventDefault();
    handleWorkerFailure(created);
  });
  created.addEventListener("messageerror", () => handleWorkerFailure(created));

  try {
    created.postMessage(lastStartCommand);
  } catch {
    handleWorkerFailure(created);
  }
}

function stopWorker(): void {
  if (!worker) return;

  // terminate() is the reliable lifecycle boundary; a posted stop may never run.
  worker.terminate();
  worker = null;
}

function applySession(session: Session | null): void {
  const userId = session?.user.id ?? null;
  const nextScope = resolveLocalDataScope(userId);
  const accessToken = session?.access_token ?? null;

  // Terminate the prior account worker before switching the local data scope.
  if (worker && activeOwnerId !== nextScope.ownerId) {
    stopWorker();
  }

  const ownerChanged = activeOwnerId !== nextScope.ownerId;
  if (ownerChanged) {
    clearRecoveryTimer();
    restartAttempts = 0;
  }

  const scope = activateLocalDataScope(userId);

  if (worker && activeOwnerId === scope.ownerId) {
    send({
      type: "token",
      ownerId: scope.ownerId,
      accessToken,
    });

    return;
  }

  stopWorker();
  if (ownerChanged) resetSyncStatus();

  activeOwnerId = scope.ownerId;
  lastStartCommand = { type: "start", scope, accessToken };
  startWorker();
}

/**
 * Runs the synchronisation for the whole session.
 * Mount this hook once at the application root.
 */
export function useSyncEngine(): void {
  useEffect(() => {
    if (!isSupported()) return;

    let cancelled = false;
    let receivedAuthEvent = false;

    void supabase.auth.getSession().then(({ data }) => {
      /*
       * An auth event may have arrived while getSession was resolving.
       * Never restore the older snapshot over a newer account state.
       */
      if (cancelled || receivedAuthEvent) {
        return;
      }

      applySession(data.session);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      receivedAuthEvent = true;

      if (!cancelled) {
        applySession(session);
      }
    });

    const wake = () => {
      requestSyncNow();
    };

    const onVisible = () => {
      if (document.visibilityState === "visible") {
        requestSyncNow();
      }
    };

    window.addEventListener("online", wake);
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelled = true;

      subscription.subscription.unsubscribe();

      window.removeEventListener("online", wake);

      document.removeEventListener("visibilitychange", onVisible);

      clearRecoveryTimer();
      lastStartCommand = null;
      restartAttempts = 0;
      stopWorker();
      activeOwnerId = null;

      deactivateLocalDataScope();
      resetSyncStatus();
    };
  }, []);
}
