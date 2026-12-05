import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { cleanBuildArtifacts, publicBuildFiles } from "../scripts/check-reproducibility";

const roots: string[] = [];
function fixture(): string {
  const root = mkdtempSync(join(tmpdir(), "vitalis-build-test-"));
  roots.push(root);
  return root;
}

afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

describe("production artifact validation", () => {
  it("reads dist/client assets and detects changed bundle content", () => {
    const root = fixture();
    const client = join(root, "dist/client");
    mkdirSync(client, { recursive: true });
    writeFileSync(join(client, "app-abcdefgh.js"), "export const value = 1;");
    const first = publicBuildFiles(client);
    expect([...first.keys()]).toEqual(["app.js#0"]);
    writeFileSync(join(client, "app-abcdefgh.js"), "export const value = 2;");
    expect(publicBuildFiles(client).get("app.js#0")).not.toBe(first.get("app.js#0"));
  });

  it("reports a missing client directory clearly", () => {
    const client = join(fixture(), "dist/client");
    expect(() => publicBuildFiles(client)).toThrow(`${client} is missing.`);
  });

  it("cleans dist and legacy caches without deleting source files", () => {
    const root = fixture();
    for (const directory of ["dist", ".output", ".tanstack", ".vinxi", ".nitro", "src"]) {
      mkdirSync(join(root, directory));
      writeFileSync(join(root, directory, "keep.txt"), "fixture");
    }
    cleanBuildArtifacts(root);
    for (const directory of ["dist", ".output", ".tanstack", ".vinxi", ".nitro"]) {
      expect(existsSync(join(root, directory))).toBe(false);
    }
    expect(existsSync(join(root, "src/keep.txt"))).toBe(true);
  });
});
