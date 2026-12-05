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

function sha256(value: string | Buffer): string {
  return createHash("sha256").update(value).digest("hex");
}

// Vite emits content-addressed public asset names. Those hashes can cascade
// through import references between otherwise equivalent clean builds, so compare
// logical paths and normalized bundle content rather than the generated tokens.
function normalizeAssetHashes(value: string): string {
  return value.replace(
    /-([A-Za-z0-9_-]{8})(\.(?:js|mjs|css|json|svg|png|jpe?g|webp|woff2?|ttf|otf))/g,
    "$2",
  );
}

function canonicalJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>).sort(([a], [b]) =>
      a.localeCompare(b),
    );
    return `{${entries.map(([key, item]) => `${JSON.stringify(key)}:${canonicalJson(item)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

function canonicalPath(path: string): string {
  return path.replace(
    /-([A-Za-z0-9_-]{8})(\.(?:js|mjs|css|json|svg|png|jpe?g|webp|woff2?|ttf|otf))$/,
    "$2",
  );
}

function publicBuildFiles(): Map<string, string> {
  const directory = ".output/public";
  if (!statSync(directory).isDirectory()) {
    throw new Error("Reproducibility check failed: .output/public is missing.");
  }

  const normalized = filesUnder(directory).map((path) => {
    const relativePath = relative(directory, path);
    const bytes = readFileSync(path);
    let content = bytes.toString("utf8");
    if (relativePath.endsWith(".vite/manifest.json")) {
      content = canonicalJson(JSON.parse(content));
    }
    content = normalizeAssetHashes(content);
    return { path: canonicalPath(relativePath), digest: sha256(content) };
  });

  normalized.sort((a, b) => a.path.localeCompare(b.path) || a.digest.localeCompare(b.digest));
  const occurrences = new Map<string, number>();
  return new Map(
    normalized.map(({ path, digest }) => {
      const index = occurrences.get(path) ?? 0;
      occurrences.set(path, index + 1);
      return [`${path}#${index}`, digest];
    }),
  );
}

function publicBuildDigest(files: Map<string, string>): string {
  const hash = createHash("sha256");
  for (const [path, digest] of files) {
    hash.update(path);
    hash.update("\\0");
    hash.update(digest);
    hash.update("\\0");
  }
  return hash.digest("hex");
}

function cleanBuildArtifacts(): void {
  // TanStack Start, Vinxi and Nitro keep generated manifests between builds.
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
    `Reproducibility check failed: normalized public build digests differ (first=${first}, second=${second}). Differing files: ${JSON.stringify(differences)}`,
  );
}

console.log(JSON.stringify({ status: "ok", normalizedPublicBuildSha256: first }));
