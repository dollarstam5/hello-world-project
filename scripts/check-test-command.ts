import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The only Vitest configuration the project supports. Any CI or script
// invocation that points elsewhere produces failures the official run does not.
export const OFFICIAL_VITEST_CONFIG = "tests/vitest.config.ts";
export const OFFICIAL_TEST_SCRIPTS = ["test", "test:run", "test:watch"] as const;

export type Violation = {
  file: string;
  line: number;
  text: string;
  reason: string;
};

const SCANNED_FILES: string[] = [];
const SCANNED_DIRECTORIES = [".github/workflows", "scripts"];
// This file defines the policy, so its own mentions of the runner are not invocations.
const EXCLUDED_FILES = new Set(["scripts/check-test-command.ts"]);

function isCommentLine(text: string): boolean {
  const trimmed = text.trim();
  return (
    trimmed.startsWith("#") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/*") ||
    trimmed.startsWith("*")
  );
}

function filesToScan(root: string): string[] {
  const files: string[] = [];

  for (const file of SCANNED_FILES) {
    if (existsSync(join(root, file))) files.push(file);
  }

  for (const directory of SCANNED_DIRECTORIES) {
    const absolute = join(root, directory);
    if (!existsSync(absolute) || !statSync(absolute).isDirectory()) continue;
    for (const entry of readdirSync(absolute, { withFileTypes: true })) {
      if (entry.isFile()) files.push(join(directory, entry.name));
    }
  }

  return files.filter((file) => !EXCLUDED_FILES.has(file)).sort();
}

function lineOf(raw: string, needle: string): number {
  const index = raw.indexOf(needle);
  return index < 0 ? 1 : raw.slice(0, index).split(/\r?\n/).length;
}

// package.json is scanned through its scripts only: a dependency declaration
// naming the runner is not an invocation.
function scriptInvocations(root: string): Violation[] {
  const raw = readFileSync(join(root, "package.json"), "utf8");
  const violations: Violation[] = [];
  for (const [name, command] of Object.entries(readPackageScripts(root))) {
    if (!/\bvitest\b/.test(command)) continue;
    if (command.includes(OFFICIAL_VITEST_CONFIG)) continue;
    violations.push({
      file: "package.json",
      line: lineOf(raw, command),
      text: `${name}: ${command}`,
      reason: `must reference ${OFFICIAL_VITEST_CONFIG}`,
    });
  }
  return violations;
}

// Any executed line that names the runner must name the official configuration.
export function findUnsafeVitestInvocations(root: string): Violation[] {
  const violations: Violation[] = [];

  if (existsSync(join(root, "package.json"))) violations.push(...scriptInvocations(root));

  for (const file of filesToScan(root)) {
    const lines = readFileSync(join(root, file), "utf8").split(/\r?\n/);
    lines.forEach((text, index) => {
      if (!/\bvitest\b/.test(text)) return;
      if (isCommentLine(text)) return;
      if (text.includes(OFFICIAL_VITEST_CONFIG)) return;
      violations.push({
        file,
        line: index + 1,
        text: text.trim(),
        reason: `must reference ${OFFICIAL_VITEST_CONFIG}`,
      });
    });
  }

  return violations;
}

export function readPackageScripts(root: string): Record<string, string> {
  const source = JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as {
    scripts?: Record<string, string>;
  };
  return source.scripts ?? {};
}

// The scripts everyone is told to run must carry the official configuration.
export function findOfficialScriptViolations(root: string): Violation[] {
  let scripts: Record<string, string>;
  try {
    scripts = readPackageScripts(root);
  } catch {
    return [{ file: "package.json", line: 1, text: "", reason: "package.json is unreadable" }];
  }

  const violations: Violation[] = [];
  for (const name of OFFICIAL_TEST_SCRIPTS) {
    const command = scripts[name];
    if (!command) {
      violations.push({
        file: "package.json",
        line: 1,
        text: name,
        reason: "official test script is missing",
      });
      continue;
    }
    if (!command.includes(`--config ${OFFICIAL_VITEST_CONFIG}`)) {
      violations.push({
        file: "package.json",
        line: 1,
        text: command,
        reason: `official script must run the runner with --config ${OFFICIAL_VITEST_CONFIG}`,
      });
    }
  }
  return violations;
}

// A root configuration keeps a bare `vitest run` honest; it must delegate,
// never redefine the official options.
export function findRootConfigViolations(root: string): Violation[] {
  const path = join(root, "vitest.config.ts");
  if (!existsSync(path)) {
    return [
      {
        file: "vitest.config.ts",
        line: 1,
        text: "",
        reason: `root configuration must exist and delegate to ${OFFICIAL_VITEST_CONFIG}`,
      },
    ];
  }

  const source = readFileSync(path, "utf8");
  const violations: Violation[] = [];
  if (!source.includes(OFFICIAL_VITEST_CONFIG)) {
    violations.push({
      file: "vitest.config.ts",
      line: 1,
      text: "",
      reason: `must delegate to ${OFFICIAL_VITEST_CONFIG}`,
    });
  }
  if (/\btest\s*:\s*\{/.test(source)) {
    violations.push({
      file: "vitest.config.ts",
      line: 1,
      text: "",
      reason: "must not define its own test options; the official configuration owns them",
    });
  }
  return violations;
}

export function checkTestCommand(root = "."): Violation[] {
  return [
    ...findOfficialScriptViolations(root),
    ...findRootConfigViolations(root),
    ...findUnsafeVitestInvocations(root),
  ];
}

// Imports may exercise the policy without failing a build.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const violations = checkTestCommand();
  if (violations.length > 0) {
    console.error(JSON.stringify({ status: "failed", violations }, null, 2));
    process.exit(1);
  }
  console.log(JSON.stringify({ status: "ok", officialVitestConfig: OFFICIAL_VITEST_CONFIG }));
}
