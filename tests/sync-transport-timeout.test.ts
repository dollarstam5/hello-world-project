import { afterEach, describe, expect, it, vi } from "vitest";
import { createHttpTransport, SyncNetworkError } from "@eco/core-sync";

function waitForAbort(signal: AbortSignal): Promise<never> {
  return new Promise((_resolve, reject) => {
    signal.addEventListener(
      "abort",
      () => reject(new DOMException("Aborted", "AbortError")),
      { once: true },
    );
  });
}

describe("sync HTTP request timeout", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("aborts a fetch that never receives response headers", async () => {
    vi.useFakeTimers();
    const fetchImpl = vi.fn((_input: RequestInfo | URL, init?: RequestInit) =>
      waitForAbort(init!.signal!),
    );
    const transport = createHttpTransport({
      baseUrl: "/api/sync",
      getAccessToken: () => "test-token",
      fetchImpl: fetchImpl as unknown as typeof fetch,
      requestTimeoutMs: 25,
    });

    const request = transport.push({} as never);
    await vi.advanceTimersByTimeAsync(25);
    await expect(request).rejects.toMatchObject({
      name: "SyncNetworkError",
      message: "request_timeout",
    });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it("keeps the timeout active while the response body is read", async () => {
    vi.useFakeTimers();
    const fetchImpl = vi.fn((_input: RequestInfo | URL, init?: RequestInit) =>
      Promise.resolve({
        ok: true,
        status: 200,
        json: () => waitForAbort(init!.signal!),
      } as Response),
    );
    const transport = createHttpTransport({
      baseUrl: "/api/sync",
      getAccessToken: () => "test-token",
      fetchImpl: fetchImpl as unknown as typeof fetch,
      requestTimeoutMs: 25,
    });

    const request = transport.push({} as never);
    await vi.advanceTimersByTimeAsync(25);
    await expect(request).rejects.toBeInstanceOf(SyncNetworkError);
  });
});
