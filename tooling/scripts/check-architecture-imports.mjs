import { readdir, stat, readFile } from "node:fs/promises";
import ts from "typescript";
import { dirname, extname, join, resolve } from "node:path";

const root = process.cwd();
const sourceRoots = ["."];
const sourceExtensions = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);
const resolutionExtensions = [
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".json",
  ".css",
  ".scss",
  ".svg",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".woff",
  ".woff2",
];
const workspaceAliases = {
  "@eco/core-contracts": "packages/core-contracts/src/index.ts",
  "@eco/core-logic": "packages/core-logic/src/index.ts",
  "@eco/core-db": "packages/core-db/src/index.ts",
  "@eco/core-sync": "packages/core-sync/src/index.ts",
};
const legacyOwners = [
  /^@\/domains\//,
  /^@\/components\/app\/(?:Surface|Icon|Indicator|FormField|StatusBanner|Skeletons|BottomNav|MenuSheet)(?:\/|$)/,
  /^@\/components\/experience\/(?:OfflineBanner|InstallBanner|UpdateBanner|HomeFoundation|AccountInformationPage|ProfileManagementPage|ProfileVisibilitySettingsPage|PublicProfilePreviewPage|ApplicationSettingsPage|VitalisVisionPage|VisionEngineArtwork|VitalisVisionCard|SectionFoundation|SmartStateView)(?:\/|$)/,
];

async function walk(directory) {
  const absolute = resolve(root, directory);
  let entries;
  try {
    entries = await readdir(absolute, { withFileTypes: true });
  } catch {
    return [];
  }

  const files = [];
  for (const entry of entries) {
    const path = join(absolute, entry.name);
    if (entry.isDirectory()) {
      if (
        [
          "node_modules",
          ".git",
          "dist",
          "build",
          ".output",
          ".vercel",
          ".cache",
          "coverage",
        ].includes(entry.name)
      ) {
        continue;
      }
      files.push(...(await walk(path)));
    } else if (entry.isFile() && sourceExtensions.has(extname(entry.name))) {
      files.push(path);
    }
  }
  return files;
}

function extractSpecifiers(source, file) {
  const kind = file.endsWith(".tsx") ? ts.ScriptKind.TSX :
    file.endsWith(".jsx") ? ts.ScriptKind.JSX :
    /\\.[cm]?js$/.test(file) ? ts.ScriptKind.JS : ts.ScriptKind.TS;
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, kind);
  const specifiers = new Set();
  const visit = (node) => {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
        node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
      specifiers.add(node.moduleSpecifier.text);
    }
    if (ts.isCallExpression(node) &&
        node.expression.kind === ts.SyntaxKind.ImportKeyword &&
        node.arguments.length === 1 && ts.isStringLiteral(node.arguments[0])) {
      specifiers.add(node.arguments[0].text);
    }
    if (ts.isImportTypeNode(node) &&
        ts.isLiteralTypeNode(node.argument) &&
        ts.isStringLiteral(node.argument.literal)) {
      specifiers.add(node.argument.literal.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(ast);
  return [...specifiers];
}

function localBase(specifier, importer) {
  const clean = specifier.split(/[?#]/, 1)[0];
  if (clean.startsWith("@/")) return resolve(root, "src", clean.slice(2));
  if (clean.startsWith(".")) return resolve(dirname(importer), clean);
  const alias = Object.keys(workspaceAliases).find(
    (key) => clean === key || clean.startsWith(key + "/"),
  );
  if (alias) {
    const target = resolve(root, workspaceAliases[alias]);
    return clean === alias ? target : resolve(dirname(target), clean.slice(alias.length + 1));
  }
  return null;
}

async function resolves(base) {
  const candidates = [base];
  if (!resolutionExtensions.includes(extname(base))) {
    for (const extension of resolutionExtensions) candidates.push(base + extension);
    for (const extension of resolutionExtensions) candidates.push(join(base, "index" + extension));
  }
  for (const candidate of candidates) {
    try {
      if ((await stat(candidate)).isFile()) return true;
    } catch {
      // Try the next TypeScript/bundler resolution candidate.
    }
  }
  return false;
}

const files = (await Promise.all(sourceRoots.map(walk))).flat();
const unresolved = [];
const legacy = [];
let localImportCount = 0;

for (const file of files) {
  const source = await (await import("node:fs/promises")).readFile(file, "utf8");
  for (const specifier of extractSpecifiers(source, file)) {
    const base = localBase(specifier, file);
    if (!base) continue;
    localImportCount += 1;
    if (legacyOwners.some((pattern) => pattern.test(specifier))) {
      legacy.push({ file: file.slice(root.length + 1), specifier });
    }
    if (!(await resolves(base))) {
      unresolved.push({ file: file.slice(root.length + 1), specifier });
    }
  }
}

if (unresolved.length) {
  console.error("Unresolved local imports:");
  for (const item of unresolved) console.error(`- ${item.file} -> ${item.specifier}`);
  process.exitCode = 1;
} else {
  console.log(
    `Import resolution passed: ${files.length} source files and ${localImportCount} local imports checked.`,
  );
}

if (legacy.length) {
  console.warn(`Legacy ownership paths still referenced: ${legacy.length}`);
  for (const item of legacy) console.warn(`- ${item.file} -> ${item.specifier}`);
} else {
  console.log("No legacy ownership imports detected for migrated paths.");
}
