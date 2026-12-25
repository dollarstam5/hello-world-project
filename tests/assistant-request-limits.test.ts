// @vitest-environment node
import { describe, expect, it } from "vitest";
import { createRateLimiter } from "@/lib/api/rate-limit.server";
import { PayloadTooLargeError, readLimitedJson } from "@/lib/api/read-limited-body.server";

const post = (body: string) => new Request("https://app.test/api", { method: "POST", body });

describe("rate limiter", () => {
  it("blocks above the limit, per key, until the window ends", () => {
    const allow = createRateLimiter(2, 1_000);
    expect(allow("a", 0)).toBe(true);
    expect(allow("a", 1)).toBe(true);
    expect(allow("a", 2)).toBe(false);
    expect(allow("b", 2)).toBe(true);
    expect(allow("a", 1_000)).toBe(true);
  });
});

describe("bounded JSON body", () => {
  it("reads a body within the limit", async () => {
    await expect(readLimitedJson(post('{"a":"é"}'), 100)).resolves.toEqual({ a: "é" });
  });

  it("rejects a body above the limit, counted in bytes", async () => {
    await expect(readLimitedJson(post('"éééé"'), 8)).rejects.toBeInstanceOf(PayloadTooLargeError);
  });

  it("rejects invalid JSON", async () => {
    await expect(readLimitedJson(post("{"), 100)).rejects.toBeInstanceOf(SyntaxError);
  });
});
