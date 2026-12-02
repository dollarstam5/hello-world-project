import { useEffect } from "react";
import type { LocalDataScope, SyncWorkerCommand, SyncWorkerEvent } from "@eco/core-contracts";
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

function isSupported(): boolean {
  return typeof window !== "undefined" && typeof Worker !== "undefined";
}

function clearRecoveryTimer(): void {
  if (recoveryTimer !== null && typeof window !== "undefined") {
    window.clearTimeout(recoveryTimer);
  }
  recoveryTimer = null;
}

function send(command: SyncWorkerCommand): void {
  worker?.postMessage(command);
}

function setWorkerFailureState(): void {
  // Keep the last known pending count: a crashed worker is not evidence that
  // locally queued mutations were saved or discarded.
  useSyncStatusStore.getState().setState({
    phase: "error",
    messageKey: "sync.retrying",
  });
}

function stopWorker(): void {
  if (!worker) return;

  // terminate() is the actual lifecycle boundary. Posting "stop" immediately
  // before terminate() is not reliable because the worker may never process it.
  worker.terminate();
  worker = null;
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
  // Ignore late error events from a worker belonging to an older session.
  if (worker !== failedWorker) return;

  failedWorker.terminate();
  worker = null;
  setWorkerFailureState();
  scheduleRecovery();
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

  worker = created;

  created.addEventListener("message", (event: MessageEvent<SyncWorkerEvent>) => {
    // A queued message from a replaced worker must never overwrite the new
    // account's synchronization state.
    if (worker !== created) return;

    if (event.data.type === "state") {
      restartAttempts = 0;
      useSyncStatusStore.getState().setState(event.data.state);
    }
  });

  created.addEventListener("error", (event: ErrorEvent) => {
    event.preventDefault();
    handleWorkerFailure(created);
  });

  created.addEventListener("messageerror", () => {
    handleWorkerFailure(created);
  });

  try {
    created.postMessage(lastStartCommand);
  } catch {
    handleWorkerFailure(created);
  }
}

function retryWorkerNow(): void {
  if (!lastStartCommand) return;

  clearRecoveryTimer();
  restartAttempts = 0;

  if (worker) {
    send({ type: "sync-now" });
  } else {
    startWorker();
  }
}

/** Asks the worker to synchronise right now, recovering it if necessary. */
export function requestSyncNow(): void {
  retryWorkerNow();
}

function applySession(session: Session | null): void {
  const userId = session?.user.id ?? null;
  const nextScope = resolveLocalDataScope(userId);
  const accessToken = session?.access_token ?? null;

  // Stop the previous account's worker before opening the next local scope.
  // This narrows the window in which an old session could continue syncing.
  if (worker && activeOwnerId !== nextScope.ownerId) {
    stopWorker();
  }

  const scope = activateLocalDataScope(userId);
  const ownerChanged = activeOwnerId !== scope.ownerId;

  if (ownerChanged) {
    clearRecoveryTimer();
    restartAttempts = 0;
    resetSyncStatus();
  }

  activeOwnerId = scope.ownerId;
  lastStartCommand = {
    type: "start",
    scope,
    accessToken,
  };

  if (worker && !ownerChanged) {
    send({
      type: "token",
      ownerId: scope.ownerId,
      accessToken,
    });
    return;
  }

  stopWorker();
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
      retryWorkerNow();
    };

    const onVisible = () => {
      if (document.visibilityState === "visible") {
        retryWorkerNow();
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
