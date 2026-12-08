#!/usr/bin/env bun
/**
 * Browser-level cross-tab contract for PWA update signaling.
 * Uses two real Chromium page targets sharing one profile/origin. This validates
 * BroadcastChannel and storage-event delivery primitives, not the app's React
 * hooks or a genuine service-worker installation/update lifecycle.
 */
import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [chromePath, baseUrl] = process.argv.slice(2);
if (!chromePath || !baseUrl) {
  throw new Error("Usage: bun scripts/check-pwa-multitab.mjs <chromium-path> <base-url>");
}
const profile = await mkdtemp(join(tmpdir(), "vitalis-pwa-tabs-"));
const portFile = join(profile, "DevToolsActivePort");
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--remote-allow-origins=*",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "about:blank",
  ],
  { stdio: "ignore", detached: true },
);
const sockets = [];
const pages = [];

try {
  let port;
  for (let i = 0; i < 60; i++) {
    try {
      port = Number((await readFile(portFile, "utf8")).split("\\n")[0].trim());
      if (port > 0 && (await fetch(`http://127.0.0.1:${port}/json/version`)).ok) break;
    } catch {
      // Chromium may not have written its debug-port file yet.
    }
    await Bun.sleep(300);
  }
  if (!port) throw new Error("Chromium DevTools endpoint did not start");

  async function createPage() {
    const response = await fetch(
      `http://127.0.0.1:${port}/json/new?${encodeURIComponent(baseUrl)}`,
      { method: "PUT" },
    );
    if (!response.ok) {
      throw new Error(`Could not create page target: ${response.status}`);
    }
    const target = await response.json();
    const socket = new WebSocket(target.webSocketDebuggerUrl);
    sockets.push(socket);
    await new Promise((resolve, reject) => {
      socket.addEventListener("open", resolve, { once: true });
      socket.addEventListener("error", reject, { once: true });
    });

    let id = 0;
    const pending = new Map();
    socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (!message.id || !pending.has(message.id)) return;
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
    });

    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const commandId = ++id;
        pending.set(commandId, { resolve, reject });
        socket.send(JSON.stringify({ id: commandId, method, params }));
      });
    const evaluate = async (expression) => {
      const result = await send("Runtime.evaluate", {
        expression,
        returnByValue: true,
        awaitPromise: true,
      });
      if (result.exceptionDetails) {
        throw new Error(result.exceptionDetails.text || "Runtime.evaluate failed");
      }
      return result.result?.value;
    };

    await send("Page.enable");
    await send("Runtime.enable");
    await send("Page.navigate", { url: baseUrl });
    let ready = false;
    for (let i = 0; i < 80; i++) {
      ready = await evaluate(
        "document.readyState === 'complete' && location.origin !== 'null'",
      );
      if (ready) break;
      await Bun.sleep(150);
    }
    if (!ready) throw new Error("Browser page did not finish loading");
    return { evaluate };
  }

  const tabA = await createPage();
  const tabB = await createPage();
  pages.push(tabA, tabB);
  const key = `vitalis:pwa:multitab-contract:${Date.now()}`;
  const channel = key;

  for (const tab of pages) {
    await tab.evaluate(`(() => {
      window.__pwaProbe = { broadcast: 0, storage: 0 };
      window.__pwaChannel = new BroadcastChannel(${JSON.stringify(channel)});
      window.__pwaChannel.addEventListener("message", (event) => {
        if (event.data === "apply") window.__pwaProbe.broadcast++;
      });
      window.addEventListener("storage", (event) => {
        if (event.key === ${JSON.stringify(key)} && event.newValue) {
          window.__pwaProbe.storage++;
        }
      });
    })()`);
  }

  await Bun.sleep(250);
  await tabA.evaluate(
    `window.__pwaChannel.postMessage("apply");
    localStorage.setItem(${JSON.stringify(key)}, "apply");
    localStorage.removeItem(${JSON.stringify(key)});`,
  );
  for (let i = 0; i < 40; i++) {
    const counts = await tabB.evaluate("window.__pwaProbe");
    if (counts.broadcast >= 1 && counts.storage >= 1) break;
    await Bun.sleep(100);
  }

  const received = await tabB.evaluate("window.__pwaProbe");
  if (received.broadcast !== 1 || received.storage !== 1) {
    throw new Error(
      `Cross-tab signaling mismatch: ${JSON.stringify(received)}; expected one BroadcastChannel and one storage event`,
    );
  }
  console.log(
    "PASS two same-origin Chromium tabs receive one BroadcastChannel message and one storage fallback event.",
  );
  console.log(
    "LIMITATION: this verifies browser transport only; it does not prove service-worker skipWaiting/controllerchange, production module wiring, or exactly-once reload behavior.",
  );
} finally {
  for (const tab of pages) {
    try {
      await tab.evaluate("window.__pwaChannel?.close()");
    } catch {
      // The page may already have navigated or closed.
    }
  }
  for (const socket of sockets) socket.close();
  if (chrome.pid) {
    try {
      process.kill(-chrome.pid, "SIGTERM");
    } catch {
      chrome.kill("SIGTERM");
    }
    if (chrome.exitCode === null && chrome.signalCode === null) {
      await new Promise((resolve) => chrome.once("exit", resolve));
    }
  }
  await rm(profile, { recursive: true, force: true });
}
