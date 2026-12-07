// @vitest-environment node

import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import {
  OFFICIAL_VITEST_CONFIG,
  checkTestCommand,
  findRootConfigViolations,
  findUnsafeVitestInvocations,
} from "../scripts/check-test-command";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const roots: string[] = [];

function fixture(): string {
  const root = mkdtempSync(join(tmpdir(), "vitalis-test-command-"));
  roots.push(root);
  writeFileSync(
    join(root, "vitest.config.ts"),
    `import config from "./tests/vitest.config";\nexport default config;\n`,
  );
  writeFileSync(join(root, "package.json"), JSON.stringify({ scripts: {} }));
  mkdirSync(join(root, ".github/workflows"), { recursive: true });
  mkdirSync(join(root, "scripts"), { recursive: true });
  return root;
}

function workflow(root: string, body: string): string {
  const path = join(root, ".github/workflows/ci.yml");
  writeFileSync(path, body);
  return path;
}

afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

describe("official vitest command policy", () => {
  it("reports no violation for the repository as committed", () => {
    expect(checkTestCommand(repoRoot)).toEqual([]);
  });

  it("flags a runner invoked without the official configuration", () => {
    const root = fixture();
    workflow(root, "jobs:\n  test:\n    steps:\n      - run: bunx vitest run\n");
    const violations = findUnsafeVitestInvocations(root);
    expect(violations).toHaveLength(1);
    expect(violations[0]?.file).toBe(".github/workflows/ci.yml");
    expect(violations[0]?.line).toBe(4);
    expect(violations[0]?.text).toBe("- run: bunx vitest run");
    expect(violations[0]?.reason).toBe(`must reference ${OFFICIAL_VITEST_CONFIG}`);
  });

  it("flags a runner pointed at another configuration file", () => {
    const root = fixture();
    workflow(root, "jobs:\n  test:\n    steps:\n      - run: vitest run --config vite.config.ts\n");
    expect(findUnsafeVitestInvocations(root)).toHaveLength(1);
  });

  it("accepts the official invocation and the project script", () => {
    const root = fixture();
    workflow(
      root,
      [
        "jobs:",
        "  test:",
        "    steps:",
        `      - run: vitest run --config ${OFFICIAL_VITEST_CONFIG}`,
        "      - run: bun run test:run",
        "",
      ].join("\n"),
    );
    expect(findUnsafeVitestInvocations(root)).toEqual([]);
  });

  it("ignores commented-out invocations", () => {
    const root = fixture();
    workflow(root, "jobs:\n  test:\n    steps:\n      # - run: bunx vitest run\n");
    expect(findUnsafeVitestInvocations(root)).toEqual([]);
  });

  it("flags a missing official test script", () => {
    const root = fixture();
    writeFileSync(
      join(root, "package.json"),
      JSON.stringify({ scripts: { test: "vitest run --config tests/vitest.config.ts" } }),
    );
    const violations = checkTestCommand(root);
    const missing = violations.filter(
      (violation) => violation.reason === "official test script is missing",
    );
    expect(missing.map((violation) => violation.text)).toEqual(["test:run", "test:watch"]);
  });

  it("flags a root configuration that redefines the official options", () => {
    const root = fixture();
    writeFileSync(
      join(root, "vitest.config.ts"),
      'export default { test: { environment: "node" } };\n',
    );
    const violations = findRootConfigViolations(root);
    expect(violations.map((violation) => violation.reason)).toContain(
      `must delegate to ${OFFICIAL_VITEST_CONFIG}`,
    );
    expect(violations.map((violation) => violation.reason)).toContain(
      "must not define its own test options; the official configuration owns them",
    );
  });
});
