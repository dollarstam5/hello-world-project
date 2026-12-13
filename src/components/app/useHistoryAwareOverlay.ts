import { useCallback, useEffect, useRef } from "react";

type OverlayEntry = {
  id: string;
  marker: string;
  close: () => void;
};

type OverlayHistoryState = Record<string, unknown> & {
  __vitalisOverlay?: string;
};

const stack: OverlayEntry[] = [];
const staleMarkers = new Set<string>();
let sequence = 0;
let listening = false;

function stateWithMarker(marker?: string): OverlayHistoryState {
  const current =
    typeof window !== "undefined" &&
    window.history.state &&
    typeof window.history.state === "object"
      ? (window.history.state as OverlayHistoryState)
      : {};
  const next = { ...current };
  if (marker) next.__vitalisOverlay = marker;
  else delete next.__vitalisOverlay;
  return next;
}

function onPopState(event: PopStateEvent) {
  const destination = (event.state as OverlayHistoryState | null)?.__vitalisOverlay;
  const top = stack.at(-1);

  if (top && top.marker !== destination) {
    stack.pop();
    top.close();
    return;
  }

  if (destination && staleMarkers.has(destination)) {
    staleMarkers.delete(destination);
    window.history.back();
  }
}

function ensureListener() {
  if (listening || typeof window === "undefined") return;
  window.addEventListener("popstate", onPopState);
  listening = true;
}

function activate(id: string, close: () => void) {
  if (typeof window === "undefined") return;
  ensureListener();
  const existing = stack.find((entry) => entry.id === id);
  if (existing) {
    existing.close = close;
    return;
  }

  const marker = `vitalis-overlay-${++sequence}`;
  stack.push({ id, marker, close });
  window.history.pushState(stateWithMarker(marker), "", window.location.href);
}

function deactivate(id: string, navigation: boolean) {
  if (typeof window === "undefined") return;
  const index = stack.findIndex((entry) => entry.id === id);
  if (index < 0) return;
  const [entry] = stack.splice(index, 1);
  if (navigation) {
    staleMarkers.add(entry.marker);
    return;
  }

  const current = (window.history.state as OverlayHistoryState | null)?.__vitalisOverlay;
  if (current === entry.marker) window.history.back();
  else staleMarkers.add(entry.marker);
}

/**
 * Adds a dismissible history layer to a controlled sheet/dialog.
 * Navigation closes leave a stale marker that is skipped on the next Back,
 * while ordinary dismissals consume their own history entry immediately.
 */
export function useHistoryAwareOverlay(
  id: string,
  open: boolean,
  onOpenChange: (open: boolean) => void,
) {
  const closeRef = useRef(onOpenChange);
  closeRef.current = onOpenChange;

  const close = useCallback(() => closeRef.current(false), []);
  const changeOpen = useCallback(
    (next: boolean) => {
      if (next) activate(id, close);
      else deactivate(id, false);
      onOpenChange(next);
    },
    [close, id, onOpenChange],
  );

  const closeForNavigation = useCallback(() => {
    deactivate(id, true);
    onOpenChange(false);
  }, [id, onOpenChange]);

  useEffect(() => {
    if (open) activate(id, close);
  }, [close, id, open]);

  return { onOpenChange: changeOpen, closeForNavigation };
}

/** Closes a registered overlay when its owning route changes, including unmounting headers. */
export function closeOverlayForNavigation(id: string) {
  const entry = stack.find((candidate) => candidate.id === id);
  if (!entry) return;
  deactivate(id, true);
  entry.close();
}
