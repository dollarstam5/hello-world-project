import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const checker = resolve(process.cwd(), "tooling/scripts/check-architecture-boundaries.mjs");

function runFixture(files: Record<string, string>) {
  const directory = mkdtempSync(join(tmpdir(), "architecture-boundaries-"));
  try {
    for (const [path, content] of Object.entries(files)) {
      const target = join(directory, path);
      mkdirSync(join(target, ".."), { recursive: true });
      writeFileSync(target, content);
    }
    try {
      execFileSync(process.execPath, [checker], {
        cwd: directory,
        encoding: "utf8",
        stdio: "pipe",
      });
      return { status: 0, output: "" };
    } catch (error) {
      const result = error as { status?: number; stderr?: string | Buffer; stdout?: string | Buffer };
      return {
        status: result.status ?? 1,
        output: String(result.stderr ?? "") + String(result.stdout ?? ""),
      };
    }
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

describe("architecture boundary checker", () => {
  it("accepts dependencies that follow the layer direction", () => {
    const result = runFixture({
      "src/shared/contracts.ts": "export type Contract = string;",
      "src/platform/runtime.ts": 'import type { Contract } from "@/shared/contracts";',
      "src/modules/flash/model.ts": 'import type { Contract } from "@/shared/contracts";',
      "src/app/shell.ts": 'import "@/modules/flash/model";',
      "src/app/composition/Root.tsx": 'import "@/app/shell";',
      "src/routes/root.tsx": 'import "@/app/composition/Root";',
    });
    expect(result.status).toBe(0);
  });

  it("rejects platform-to-module and module-to-composition dependencies", () => {
    const result = runFixture({
      "src/platform/runtime.ts": 'import "@/modules/flash";',
      "src/modules/flash/model.ts": 'import "@/composition/Root";',
      "src/composition/Root.tsx": "export {};",
    });
    expect(result.status).toBe(1);
    expect(result.output).toContain("platform cannot depend on modules");
    expect(result.output).toContain("modules cannot depend on composition");
  });
});
