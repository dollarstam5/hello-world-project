import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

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

function canonicalManifest(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonicalManifest);
  if (value && typeof value === "object") {
    // Normalize content-addressed filenames before canonical JSON sorts object
    // keys. Sorting hashed keys first and stripping hashes afterwards made the
    // manifest order depend on hash values between equivalent clean builds.
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => {
        const normalized = canonicalManifest(item);
        if (
          ["imports", "dynamicImports", "css", "assets"].includes(key) &&
          Array.isArray(normalized)
        ) {
          return [
            normalizeAssetHashes(key),
            [...normalized].sort((a, b) => String(a).localeCompare(String(b))),
          ];
        }
        return [normalizeAssetHashes(key), normalized];
      }),
    );
  }
  return typeof value === "string" ? normalizeAssetHashes(value) : value;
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

// Bun's isolated linker may expose either the public node_modules symlink or its
// physical .bun store target in Vite metadata. They identify the same installed package.
function normalizePackageStorePaths(value: string): string {
  return value.replace(/node_modules\/\.bun\/[^/]+\/node_modules\//g, "node_modules/");
}
function canonicalPath(path: string): string {
  return path.replace(
    /-([A-Za-z0-9_-]{8})(\.(?:js|mjs|css|json|svg|png|jpe?g|webp|woff2?|ttf|otf))$/,
    "$2",
  );
}

export function publicBuildFiles(directory = ".output/public"): Map<string, string> {
  if (!existsSync(directory) || !statSync(directory).isDirectory()) {
    throw new Error(`Reproducibility check failed: ${directory} is missing.`);
  }

  const normalized = filesUnder(directory).map((path) => {
    const relativePath = relative(directory, path);
    const bytes = readFileSync(path);
    let content = bytes.toString("utf8");
    if (relativePath.endsWith(".vite/manifest.json")) {
      content = canonicalJson(canonicalManifest(JSON.parse(content)));
    }
    content = normalizeAssetHashes(normalizePackageStorePaths(content));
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

function publicBuildContents(directory = ".output/public"): Map<string, string> {
  // Keep the emitted filename (including its content hash) as the artifact identity.
  // Logical paths are useful for grouping, but must never be used to pair distinct files.
  return new Map(
    filesUnder(directory)
      .map((path) => {
        const relativePath = relative(directory, path);
        let content = readFileSync(path, "utf8");
        if (relativePath.endsWith(".vite/manifest.json")) {
          content = canonicalJson(canonicalManifest(JSON.parse(content)));
        }
        return [relativePath, normalizeAssetHashes(normalizePackageStorePaths(content))] as const;
      })
      .sort(([a], [b]) => a.localeCompare(b)),
  );
}

function bundleImports(content: string): string[] {
  const matches = content.matchAll(
    /(?:from\s*|import\s*\(|import\s*)["']([^"']+\.(?:m?js)(?:\?[^"']*)?)["']/g,
  );
  return [...new Set([...matches].map((match) => match[1]))].sort();
}

function diffExcerpt(a: string | undefined, b: string | undefined): string {
  if (a === undefined || b === undefined) return "file missing in one build";
  let offset = 0;
  while (offset < a.length && offset < b.length && a[offset] === b[offset]) offset++;
  const start = Math.max(0, offset - 100);
  return JSON.stringify({
    offset,
    first: a.slice(start, offset + 350),
    second: b.slice(start, offset + 350),
    firstLength: a.length,
    secondLength: b.length,
  });
}

function manifestEntryDiff(
  firstContents: Map<string, string>,
  secondContents: Map<string, string>,
): { total: number; entries: Array<{ key: string; first: unknown; second: unknown }> } | null {
  const firstText = firstContents.get(".vite/manifest.json");
  const secondText = secondContents.get(".vite/manifest.json");
  if (firstText === undefined || secondText === undefined) return null;

  const first = JSON.parse(firstText) as Record<string, unknown>;
  const second = JSON.parse(secondText) as Record<string, unknown>;
  const keys = [...new Set([...Object.keys(first), ...Object.keys(second)])].sort();
  const entries = keys
    .filter((key) => JSON.stringify(first[key]) !== JSON.stringify(second[key]))
    .map((key) => ({
      key,
      first: first[key] ?? null,
      second: second[key] ?? null,
    }));

  return { total: entries.length, entries: entries.slice(0, 40) };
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

export function cleanBuildArtifacts(root = "."): void {
  // Remove current output as well as legacy caches before comparing clean builds.
  for (const directory of ["dist", ".output", ".tanstack", ".vinxi", ".nitro"]) {
    rmSync(join(root, directory), { recursive: true, force: true });
  }
}

function build(): void {
  cleanBuildArtifacts();
  execFileSync("bun", ["run", "build:check"], { stdio: "inherit" });
}

function checkReproducibility(): void {
  build();
  const firstFiles = publicBuildFiles();
  const first = publicBuildDigest(firstFiles);
  const firstContents = publicBuildContents();

  build();
  const secondFiles = publicBuildFiles();
  const second = publicBuildDigest(secondFiles);
  const secondContents = publicBuildContents();

  if (first !== second) {
    const summarizeLogicalContents = (contents: Map<string, string>) => {
      const groups = new Map<
        string,
        Array<{ path: string; digest: string; length: number; preview: string }>
      >();
      for (const [path, content] of contents) {
        const logicalPath = canonicalPath(path);
        const group = groups.get(logicalPath) ?? [];
        group.push({
          path,
          digest: sha256(content),
          length: content.length,
          preview: content.slice(0, 700),
        });
        groups.set(logicalPath, group);
      }
      return groups;
    };
    const firstLogicalContents = summarizeLogicalContents(firstContents);
    const secondLogicalContents = summarizeLogicalContents(secondContents);
    const normalizedArtifactPaths = [
      ...new Set([...firstFiles.keys(), ...secondFiles.keys()]),
    ].sort();
    const normalizedArtifactDifferences = normalizedArtifactPaths
      .filter((path) => firstFiles.get(path) !== secondFiles.get(path))
      .map((path) => ({
        path,
        firstDigest: firstFiles.get(path) ?? null,
        secondDigest: secondFiles.get(path) ?? null,
        firstCandidates: firstLogicalContents.get(path.replace(/#\d+$/, "")) ?? [],
        secondCandidates: secondLogicalContents.get(path.replace(/#\d+$/, "")) ?? [],
      }));
    const artifactPaths = [...new Set([...firstContents.keys(), ...secondContents.keys()])].sort();
    const exactPathDifferences = artifactPaths
      .filter(
        (path) =>
          firstContents.has(path) !== secondContents.has(path) ||
          (firstContents.has(path) &&
            secondContents.has(path) &&
            sha256(firstContents.get(path)!) !== sha256(secondContents.get(path)!)),
      )
      .map((path) => {
        const firstContent = firstContents.get(path);
        const secondContent = secondContents.get(path);
        return {
          originalPath: path,
          logicalPath: canonicalPath(path),
          presence: {
            first: firstContent === undefined ? "missing" : "present",
            second: secondContent === undefined ? "missing" : "present",
          },
          firstLength: firstContent?.length ?? null,
          secondLength: secondContent?.length ?? null,
          firstImportCount:
            firstContent && /\.m?js(?:$|\?)/.test(path) ? bundleImports(firstContent).length : 0,
          firstImports:
            firstContent && /\.m?js(?:$|\?)/.test(path)
              ? bundleImports(firstContent).slice(0, 100)
              : [],
          secondImportCount:
            secondContent && /\.m?js(?:$|\?)/.test(path) ? bundleImports(secondContent).length : 0,
          secondImports:
            secondContent && /\.m?js(?:$|\?)/.test(path)
              ? bundleImports(secondContent).slice(0, 100)
              : [],
          contentDiff: diffExcerpt(firstContent, secondContent),
        };
      });
    const logicalPathGroups = new Map<string, { first: string[]; second: string[] }>();
    for (const [side, contents] of [
      ["first", firstContents],
      ["second", secondContents],
    ] as const) {
      for (const path of contents.keys()) {
        const logicalPath = canonicalPath(path);
        const group = logicalPathGroups.get(logicalPath) ?? { first: [], second: [] };
        group[side].push(path);
        logicalPathGroups.set(logicalPath, group);
      }
    }
    const unmatchedLogicalGroups = [...logicalPathGroups.entries()]
      .filter(
        ([, group]) =>
          group.first.length !== group.second.length ||
          group.first.some((path) => !group.second.includes(path)),
      )
      .map(([logicalPath, group]) => ({
        logicalPath,
        firstOriginalPaths: group.first.sort(),
        secondOriginalPaths: group.second.sort(),
        note: "Grouped for inspection only; files are not paired by logical path.",
      }));
    throw new Error(
      `Reproducibility check failed: normalized public build digests differ (first=${first}, second=${second}). Exact-path artifact differences: ${JSON.stringify(exactPathDifferences)}. Unmatched logical-path groups (not paired): ${JSON.stringify(unmatchedLogicalGroups)}. Normalized artifact differences: ${JSON.stringify(normalizedArtifactDifferences.slice(0, 80))}. Manifest entry differences: ${JSON.stringify(manifestEntryDiff(firstContents, secondContents))}`,
    );
  }

  console.log(JSON.stringify({ status: "ok", normalizedPublicBuildSha256: first }));
}

// Imports may exercise artifact handling without launching two release builds.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  checkReproducibility();
}
