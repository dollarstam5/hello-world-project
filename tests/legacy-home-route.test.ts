import { describe, expect, it } from "vitest";
import { Route } from "../src/routes/[index]";

describe("legacy home navigation", () => {
  it("redirects /index to the canonical home with a permanent redirect", () => {
    const beforeLoad = Route.options.beforeLoad;
    if (!beforeLoad) throw new Error("Legacy home redirect is missing");
    // This guard takes no context; exercise the production callback directly.
    expect(() => Reflect.apply(beforeLoad, undefined, [])).toThrow(
      expect.objectContaining({
        options: expect.objectContaining({ to: "/", statusCode: 301, replace: true }),
      }),
    );
  });
});
