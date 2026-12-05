import { createHash } from "node:crypto";
import { readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { execFileSync } from "node:child_process";

function filesUnder(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesUnder(path) : [path];
  });
}

function publicBuildFiles(): Map<string, string> {
  const directory = ".output/public";
  if (!statSync(directory).isDirectory()) {
    throw new Error("Reproducibility check failed: .output/public is missing.");
  }

  return new Map(
    filesUnder(directory)
      .sort()
      .map((path) => [
        relative(directory, path),
        createHash("sha256").update(readFileSync(path)).digest("hex"),
      ]),
  );
}

function publicBuildDigest(files: Map<string, string>): string {
  const hash = createHash("sha256");
  for (const [path, digest] of files) {
    hash.update(path);
    hash.update("\0");
    hash.update(digest);
    hash.update("\0");
  }
  return hash.digest("hex");
}

function cleanBuildArtifacts(): void {
  // TanStack Start, Vinxi and Nitro keep generated manifests between builds.
  // Remove their caches as well as the public output so both runs start clean.
  for (const directory of [".output", ".tanstack", ".vinxi", ".nitro"]) {
    rmSync(directory, { recursive: true, force: true });
  }
}

function build(): void {
  cleanBuildArtifacts();
  execFileSync("bun", ["run", "build:check"], { stdio: "inherit" });
}

build();
const firstFiles = publicBuildFiles();
const first = publicBuildDigest(firstFiles);

build();
const secondFiles = publicBuildFiles();
const second = publicBuildDigest(secondFiles);

if (first !== second) {
  const paths = [...new Set([...firstFiles.keys(), ...secondFiles.keys()])].sort();
  const differences = paths
    .filter((path) => firstFiles.get(path) !== secondFiles.get(path))
    .map((path) => ({
      path,
      first: firstFiles.get(path) ?? null,
      second: secondFiles.get(path) ?? null,
    }));
  throw new Error(
    `Reproducibility check failed: public build digests differ (first=${first}, second=${second}). Differing files: ${JSON.stringify(differences)}`,
  );
}

console.log(JSON.stringify({ status: "ok", publicBuildSha256: first }));
