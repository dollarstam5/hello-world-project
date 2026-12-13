import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useHistoryAwareOverlay } from "@/components/app/useHistoryAwareOverlay";

function Harness() {
  const [open, setOpen] = useState(false);
  const overlay = useHistoryAwareOverlay("history-test-overlay", open, setOpen);
  return (
    <div>
      <button type="button" onClick={() => overlay.onOpenChange(true)}>
        Open
      </button>
      <button type="button" onClick={overlay.closeForNavigation}>
        Navigate
      </button>
      <output data-testid="state">{String(open)}</output>
    </div>
  );
}

describe("useHistoryAwareOverlay", () => {
  let root: Root;
  let host: HTMLDivElement;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    window.history.replaceState({}, "", window.location.href);
  });

  afterEach(() => {
    act(() => root.unmount());
    host.remove();
    window.history.replaceState({}, "", window.location.href);
  });

  it("closes the active overlay when browser Back reaches the entry below it", () => {
    act(() => root.render(<Harness />));
    act(() => host.querySelector("button")?.click());

    expect(host.querySelector("output")?.textContent).toBe("true");
    expect((window.history.state as { __vitalisOverlay?: string }).__vitalisOverlay).toMatch(
      /^vitalis-overlay-/,
    );

    act(() => {
      window.dispatchEvent(new PopStateEvent("popstate", { state: {} }));
    });

    expect(host.querySelector("output")?.textContent).toBe("false");
  });

  it("does not consume route navigation and skips its stale overlay entry on a later Back", () => {
    act(() => root.render(<Harness />));
    act(() => host.querySelector("button")?.click());
    const marker = (window.history.state as { __vitalisOverlay: string }).__vitalisOverlay;
    const back = vi.spyOn(window.history, "back").mockImplementation(() => undefined);

    act(() => host.querySelectorAll("button")[1]?.click());
    expect(host.querySelector("output")?.textContent).toBe("false");

    act(() => {
      window.dispatchEvent(new PopStateEvent("popstate", { state: { __vitalisOverlay: marker } }));
    });

    expect(back).toHaveBeenCalledOnce();
    back.mockRestore();
  });
});
