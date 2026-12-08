import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { registerServiceWorker, useAppUpdate, useInstallPrompt } from "@/platform/pwa";
import { getManualInstallInstructions } from "@/platform/pwa/install";
import manifest from "../public/manifest.webmanifest?raw";
import serviceWorker from "../public/sw.js?raw";
import updateModule from "../src/platform/pwa/update.ts?raw";
import installModule from "../src/platform/pwa/install.ts?raw";

describe("PWA platform exports", () => {
  it("keeps installation unavailable on the first render, even on a secure Android device", () => {
    const originalSecureContext = Object.getOwnPropertyDescriptor(window, "isSecureContext");
    const originalUserAgent = Object.getOwnPropertyDescriptor(navigator, "userAgent");
    Object.defineProperty(window, "isSecureContext", {
      configurable: true,
      value: true,
    });
    Object.defineProperty(navigator, "userAgent", {
      configurable: true,
      value: "Mozilla/5.0 Android Chrome/130",
    });
    let available: boolean | undefined;
    function Probe() {
      available = useInstallPrompt().available;
      return null;
    }
    try {
      renderToString(createElement(Probe));
      expect(available).toBe(false);
    } finally {
      if (originalSecureContext) {
        Object.defineProperty(window, "isSecureContext", originalSecureContext);
      } else {
        Reflect.deleteProperty(window, "isSecureContext");
      }
      if (originalUserAgent) {
        Object.defineProperty(navigator, "userAgent", originalUserAgent);
      } else {
        Reflect.deleteProperty(navigator, "userAgent");
      }
    }
  });

  it("exposes the canonical service worker, install, and update entrypoints", () => {
    expect(registerServiceWorker).toBeTypeOf("function");
    expect(useInstallPrompt).toBeTypeOf("function");
    expect(useAppUpdate).toBeTypeOf("function");
  });
});

describe("PWA cache namespace ownership", () => {
  it("only deletes old caches owned by Vitalis", () => {
    expect(serviceWorker).toContain('const CACHE_NAMESPACE = "vitalis-";');
    expect(serviceWorker).toContain("key.startsWith(CACHE_NAMESPACE) && !key.startsWith(VERSION)");
  });

  it("uses a new cache namespace version", () => {
    expect(serviceWorker).toContain('const VERSION = "vitalis-v8";');
  });
});

describe("PWA install lifecycle reliability", () => {
  it("captures install events independently of React effect timing", () => {
    expect(installModule).toContain("attachInstallLifecycleListeners();");
    expect(installModule).toContain('addEventListener("beforeinstallprompt"');
    expect(installModule).toContain('addEventListener("appinstalled"');
  });

  it("handles prompt failures as unavailable and clears stale deferred prompts", () => {
    expect(installModule).toContain("catch {");
    expect(installModule).toContain('return "unavailable";');
  });
});

describe("PWA multi-tab update coordination", () => {
  it("broadcasts explicit update activation to sibling tabs", () => {
    expect(updateModule).toContain("new BroadcastChannel(UPDATE_SIGNAL_KEY)");
    expect(updateModule).toContain('channel.postMessage("apply")');
    expect(updateModule).toContain('addEventListener("storage"');
  });

  it("deduplicates registration watchers and reloads only after explicit activation", () => {
    expect(updateModule).toContain("watchedRegistrations.has(registration)");
    expect(updateModule).toContain("if (!reloadOnControllerChange) return;");
    expect(updateModule).toContain("function armReloadSignal()");
    expect(updateModule).toContain("reloadSignalTimeout = window.setTimeout");
    expect(updateModule).toContain("window.clearTimeout(reloadSignalTimeout)");
  });
});

describe("PWA update safety", () => {
  it("reloads only after the service worker controller changes", () => {
    expect(updateModule).toContain('addEventListener("controllerchange"');
    expect(updateModule).toContain("window.location.reload()");
    expect(updateModule).not.toContain("if (!reloaded) window.location.reload()");
  });

  it("allows retry when the new worker does not take control", () => {
    expect(updateModule).toContain("window.setTimeout");
    expect(updateModule).toContain("setApplying(false)");
    expect(updateModule).toContain("10000");
  });
});

describe("PWA install assets", () => {
  it("uses raster PNG icons with the required install sizes and maskable purpose", () => {
    const parsed = JSON.parse(manifest) as {
      icons: Array<{ src: string; sizes: string; type: string; purpose: string }>;
    };
    expect(parsed.icons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          src: "/icon-192.png",
          sizes: "192x192",
          type: "image/png",
          purpose: "any",
        }),
        expect.objectContaining({
          src: "/icon-512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "any",
        }),
        expect.objectContaining({
          src: "/icon-maskable-512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable",
        }),
      ]),
    );
  });

  it("pre-caches the exact PNG icon assets declared by the manifest", () => {
    for (const iconPath of ["/icon-192.png", "/icon-512.png", "/icon-maskable-512.png"]) {
      expect(serviceWorker).toContain(`"${iconPath}"`);
    }
  });
});

describe("platform-specific installation guidance", () => {
  it("offers iOS manual installation only in a supported secure PWA context", () => {
    expect(getManualInstallInstructions("ios", true, false)).toBe("ios");
    expect(getManualInstallInstructions("ios", false, false)).toBeNull();
    expect(getManualInstallInstructions("ios", true, true)).toBeNull();
  });

  it("offers Android manual installation when native prompt is unavailable", () => {
    expect(getManualInstallInstructions("android", true, false)).toBe("android");
    expect(getManualInstallInstructions("windows", true, false)).toBeNull();
  });
});

interface FakeCache {
  added: Array<{ url: string; cache?: RequestCache; credentials?: RequestCredentials }>;
  puts: Array<{ key: unknown; response: Response }>;
  matchedKeys: unknown[];
  addAll: (
    requests: Array<{ url: string; cache?: RequestCache; credentials?: RequestCredentials }>,
  ) => Promise<void>;
  put: (key: unknown, response: Response) => Promise<void>;
  match: (key: unknown) => Promise<Response | undefined>;
  keys: () => Promise<unknown[]>;
  delete: (key: unknown) => Promise<boolean>;
}

function createSwHarness(options?: {
  cachedByPath?: Record<string, Response>;
  fetchImpl?: (request: unknown) => Promise<Response>;
}) {
  const listeners = new Map<string, (event: Record<string, unknown>) => void>();
  const openedCaches = new Map<string, FakeCache>();
  const store = new Map<string, Response>(Object.entries(options?.cachedByPath ?? {}));

  const getOrCreateCache = (name: string): FakeCache => {
    const existing = openedCaches.get(name);
    if (existing) return existing;
    const cache: FakeCache = {
      added: [],
      puts: [],
      matchedKeys: [],
      addAll: async (requests) => {
        cache.added.push(...requests);
      },
      put: async (key, response) => {
        cache.puts.push({ key, response });
      },
      match: async (key) => {
        cache.matchedKeys.push(key);
        return typeof key === "string" ? store.get(key) : undefined;
      },
      keys: async () => Array.from(store.keys()),
      delete: async (key) => (typeof key === "string" ? store.delete(key) : false),
    };
    openedCaches.set(name, cache);
    return cache;
  };

  const fakeCaches = {
    open: vi.fn(async (name: string) => getOrCreateCache(name)),
    keys: vi.fn(async () => Array.from(openedCaches.keys())),
    delete: vi.fn(async (name: string) => openedCaches.delete(name)),
  };

  class FakeRequest {
    url: string;
    cache?: RequestCache;
    credentials?: RequestCredentials;
    method: string;
    mode: RequestMode;
    constructor(input: string, init?: RequestInit) {
      this.url = new URL(input, "https://vitalis.cm").toString();
      if (init?.cache) this.cache = init.cache;
      if (init?.credentials) this.credentials = init.credentials;
      this.method = init?.method ?? "GET";
      this.mode = init?.mode ?? "cors";
    }
  }

  const fakeSelf = {
    location: { origin: "https://vitalis.cm" },
    registration: { navigationPreload: { enable: vi.fn(async () => undefined) } },
    clients: { claim: vi.fn(async () => undefined) },
    skipWaiting: vi.fn(),
    addEventListener: (type: string, handler: (event: Record<string, unknown>) => void) => {
      listeners.set(type, handler);
    },
  };

  const fakeFetch = vi.fn(
    options?.fetchImpl ?? (async () => new Response("live-html", { status: 200 })),
  );

  const runner = new Function(
    "self",
    "caches",
    "fetch",
    "Request",
    "Response",
    "URL",
    `${serviceWorker}\nreturn { navigationKey, isHashedAsset };`,
  );
  const exports = runner(fakeSelf, fakeCaches, fakeFetch, FakeRequest, Response, URL) as {
    navigationKey: (url: URL) => string | null;
    isHashedAsset: (url: URL) => boolean;
  };

  return {
    listeners,
    openedCaches,
    fakeCaches,
    fakeFetch,
    navigationKey: exports.navigationKey,
    isHashedAsset: exports.isHashedAsset,
    async dispatchInstall() {
      const pending: Array<Promise<unknown>> = [];
      listeners.get("install")?.({ waitUntil: (p: Promise<unknown>) => pending.push(p) });
      await Promise.all(pending);
    },
    async dispatchResource(pathname: string) {
      let responsePromise: Promise<Response> | undefined;
      const respondWith = vi.fn((p: Promise<Response>) => {
        responsePromise = p;
      });
      listeners.get("fetch")?.({
        request: new FakeRequest(pathname, { method: "GET", mode: "cors" }),
        respondWith,
        waitUntil: (p: Promise<unknown>) => void p,
      });
      return { respondWith, response: responsePromise ? await responsePromise : undefined };
    },
    async dispatchNavigate(pathname: string, preloadResponse?: Promise<Response | undefined>) {
      let responsePromise: Promise<Response> | undefined;
      const pending: Array<Promise<unknown>> = [];
      const respondWith = vi.fn((p: Promise<Response>) => {
        responsePromise = p;
      });
      listeners.get("fetch")?.({
        request: new FakeRequest(pathname, { method: "GET", mode: "navigate" }),
        preloadResponse: preloadResponse ?? Promise.resolve(undefined),
        respondWith,
        waitUntil: (p: Promise<unknown>) => pending.push(p),
      });
      const response = responsePromise ? await responsePromise : undefined;
      await Promise.all(pending);
      return { respondWith, response };
    },
  };
}

describe("Service worker static resource cache correctness", () => {
  it("only applies the long-lived asset cache strategy to fingerprinted filenames", () => {
    const sw = createSwHarness();
    expect(sw.isHashedAsset(new URL("https://vitalis.cm/assets/app-a1b2c3d4.js"))).toBe(true);
    expect(sw.isHashedAsset(new URL("https://vitalis.cm/assets/styles-abcdefgh.css"))).toBe(true);
    expect(sw.isHashedAsset(new URL("https://vitalis.cm/app.js"))).toBe(false);
    expect(sw.isHashedAsset(new URL("https://vitalis.cm/icon-192.png"))).toBe(false);
  });

  it("serves pre-cached manifest and icon resources from the shell cache when offline", async () => {
    const sw = createSwHarness({
      cachedByPath: {
        "/manifest.webmanifest": new Response("cached-manifest"),
        "/icon-192.png": new Response("cached-icon"),
      },
      fetchImpl: async () => {
        throw new TypeError("offline");
      },
    });

    const manifestResponse = await sw.dispatchResource("/manifest.webmanifest");
    const iconResponse = await sw.dispatchResource("/icon-192.png");
    expect(await manifestResponse.response?.text()).toBe("cached-manifest");
    expect(await iconResponse.response?.text()).toBe("cached-icon");
    expect(manifestResponse.respondWith).toHaveBeenCalled();
    expect(iconResponse.respondWith).toHaveBeenCalled();
  });
});

describe("Service worker P1 offline navigation safety", () => {
  it("precaches shell assets under vitalis-v8 with reload cache mode and omitted credentials", async () => {
    const sw = createSwHarness();
    await sw.dispatchInstall();

    expect(sw.fakeCaches.open).toHaveBeenCalledWith("vitalis-v8-shell");
    const shellCache = sw.openedCaches.get("vitalis-v8-shell");
    expect(shellCache?.added.length).toBeGreaterThan(0);
    for (const req of shellCache?.added ?? []) {
      expect(req.cache).toBe("reload");
      expect(req.credentials).toBe("omit");
    }
  });

  it("normalizes known shell routes in navigationKey and returns null for unknown routes", () => {
    const sw = createSwHarness();

    expect(sw.navigationKey(new URL("https://vitalis.cm/"))).toBe("/");
    expect(sw.navigationKey(new URL("https://vitalis.cm/flash/"))).toBe("/flash");
    expect(sw.navigationKey(new URL("https://vitalis.cm/reel///"))).toBe("/reel");
    expect(sw.navigationKey(new URL("https://vitalis.cm/unknown-page"))).toBeNull();
    expect(sw.navigationKey(new URL("https://vitalis.cm/flash/details"))).toBeNull();
  });

  it("returns network or preloaded navigation responses directly without persisting HTML in Cache Storage", async () => {
    const sw = createSwHarness({
      fetchImpl: async () => new Response("fresh-network-html", { status: 200 }),
    });

    const liveResult = await sw.dispatchNavigate("/flash");
    expect(await liveResult.response?.text()).toBe("fresh-network-html");

    const preloadedResult = await sw.dispatchNavigate(
      "/unknown-route",
      Promise.resolve(new Response("preloaded-html", { status: 200 })),
    );
    expect(await preloadedResult.response?.text()).toBe("preloaded-html");

    for (const cache of sw.openedCaches.values()) {
      expect(cache.puts).toHaveLength(0);
    }
  });

  it("applies offline navigation fallback in strict order: known key -> / -> OFFLINE_URL -> Response.error()", async () => {
    const networkDown = async () => {
      throw new TypeError("offline");
    };

    // 1. Known route hits its own cached key first
    const swKnown = createSwHarness({
      fetchImpl: networkDown,
      cachedByPath: {
        "/flash": new Response("cached-flash"),
        "/": new Response("cached-root"),
        "/offline.html": new Response("cached-offline"),
      },
    });
    const resKnown = await swKnown.dispatchNavigate("/flash/");
    expect(await resKnown.response?.text()).toBe("cached-flash");

    // 2. Unknown route skips key lookup and falls back to "/"
    const swUnknown = createSwHarness({
      fetchImpl: networkDown,
      cachedByPath: {
        "/": new Response("cached-root"),
        "/offline.html": new Response("cached-offline"),
      },
    });
    const resUnknown = await swUnknown.dispatchNavigate("/unmatched-path");
    expect(await resUnknown.response?.text()).toBe("cached-root");
    expect(swUnknown.openedCaches.get("vitalis-v8-shell")?.matchedKeys).toEqual(["/"]);

    // 3. When "/" is absent, falls back to OFFLINE_URL
    const swOffline = createSwHarness({
      fetchImpl: networkDown,
      cachedByPath: {
        "/offline.html": new Response("cached-offline"),
      },
    });
    const resOffline = await swOffline.dispatchNavigate("/radar");
    expect(await resOffline.response?.text()).toBe("cached-offline");
    expect(swOffline.openedCaches.get("vitalis-v8-shell")?.matchedKeys).toEqual([
      "/radar",
      "/",
      "/offline.html",
    ]);

    // 4. When all fallbacks are missing, returns Response.error()
    const swEmpty = createSwHarness({ fetchImpl: networkDown });
    const resEmpty = await swEmpty.dispatchNavigate("/unknown");
    expect(resEmpty.response?.type).toBe("error");
  });

  it("does not intercept /api/ or /_serverFn/ requests", async () => {
    const sw = createSwHarness();
    for (const path of ["/api/health", "/api/scan", "/_serverFn/test"]) {
      const result = await sw.dispatchNavigate(path);
      expect(result.respondWith).not.toHaveBeenCalled();
    }
  });
});
