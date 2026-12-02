import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { registerServiceWorker, useAppUpdate, useInstallPrompt } from "@/platform/pwa";
import { getManualInstallInstructions } from "@/platform/pwa/install";
import manifest from "../public/manifest.webmanifest?raw";
import serviceWorker from "../public/sw.js?raw";
import updateModule from "../src/platform/pwa/update.ts?raw";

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

describe("PWA update safety", () => {
  it("reloads only after the service worker controller changes", () => {
    expect(updateModule).toContain('addEventListener("controllerchange"');
    expect(updateModule).toContain("window.location.reload()");
    expect(updateModule).not.toContain("if (!reloaded) window.location.reload()");
  });

  it("allows retry when the new worker does not take control", () => {
    expect(updateModule).toContain("window.clearTimeout(timeout)");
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
        expect.objectContaining({ src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" }),
        expect.objectContaining({ src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }),
        expect.objectContaining({ src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }),
      ]),
    );
  });

  it("pre-caches the exact PNG icon assets declared by the manifest", () => {
    for (const iconPath of ["/icon-192.png", "/icon-512.png", "/icon-maskable-512.png"]) {
      expect(serviceWorker).toContain(`"${iconPath}"`);
    }
  });
});

describe("PWA offline navigation safety", () => {
  it("only deletes old caches owned by Vitalis", () => {
    expect(serviceWorker).toContain('const CACHE_NAMESPACE = "vitalis-";');
    expect(serviceWorker).toContain('key.startsWith(CACHE_NAMESPACE) && !key.startsWith(VERSION)');
  });

  it("uses a new cache namespace for the updated offline strategy", () => {
    expect(serviceWorker).toContain('const VERSION = "vitalis-v7";');
  });

  it("does not collapse unknown routes onto the home-page cache key", () => {
    expect(serviceWorker).toContain("return SHELL_ROUTES.includes(path) ? path : null;");
  });

  it("pre-caches the shell without sending the current user's credentials", () => {
    expect(serviceWorker).toContain('credentials: "omit"');
  });

  it("does not cache network navigation responses that may contain personalized HTML", () => {
    expect(serviceWorker).toContain("Never persist personalized navigation HTML");
    expect(serviceWorker).not.toContain("cache.put(key");
  });

  it("keeps API and server-function requests outside the navigation cache strategy", () => {
    expect(serviceWorker).toContain('if (url.pathname.startsWith("/api/")) return;');
    expect(serviceWorker).toContain('if (url.pathname.startsWith("/_serverFn/")) return;');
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
