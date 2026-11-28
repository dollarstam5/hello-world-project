import { readdir, readFile } from "node:fs/promises";
import { dirname, extname, relative, resolve, sep } from "node:path";
import ts from "typescript";

const root = process.cwd();
const srcRoot = resolve(root, "src");
const extensions = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);
const ignored = new Set(["node_modules", ".git", "dist", "build", ".output", ".vercel", ".cache", "coverage"]);
const violations = [];
const legacyImports = [];
const legacyPath = /^@\\/(?:domains|features|components|lib|services|integrations)\\//;
let checkedFiles = 0;

async function walk(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch {
    return [];
  }
  const files = [];
  for (const entry of entries) {
    if (entry.isDirectory() && ignored.has(entry.name)) continue;
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else if (entry.isFile() && extensions.has(extname(entry.name))) files.push(path);
  }
  return files;
}

function layerFor(path) {
  const parts = relative(srcRoot, path).split(sep);
  if (parts[0] === "app" && parts[1] === "composition") return "composition";
  if (parts[0] === "composition" || parts[0] === "routes") return "composition";
  if (parts[0] === "app") return "app";
  if (["modules", "platform", "shared"].includes(parts[0])) return parts[0];
  return null;
}

function resolveLocalTarget(specifier, importer) {
  const clean = specifier.split(/[?#]/, 1)[0];
  if (clean.startsWith("@/")) return resolve(srcRoot, clean.slice(2));
  if (clean.startsWith(".")) return resolve(dirname(importer), clean);
  return null;
}

function allowedTargets(sourceLayer) {
  return {
    shared: new Set(["shared"]),
    platform: new Set(["platform", "shared"]),
    modules: new Set(["modules", "platform", "shared"]),
    app: new Set(["app", "modules", "platform", "shared"]),
    composition: new Set(["composition", "app", "modules", "platform", "shared"]),
  }[sourceLayer];
}

function extractImports(ast) {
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
  return specifiers;
}

for (const file of await walk(srcRoot)) {
  const sourceLayer = layerFor(file);
  if (!sourceLayer) continue;
  checkedFiles += 1;
  const content = await readFile(file, "utf8");
  const kind = file.endsWith(".tsx") ? ts.ScriptKind.TSX :
    file.endsWith(".jsx") ? ts.ScriptKind.JSX :
    /\.[cm]?js$/.test(file) ? ts.ScriptKind.JS : ts.ScriptKind.TS;
  const ast = ts.createSourceFile(file, content, ts.ScriptTarget.Latest, true, kind);

  for (const specifier of extractImports(ast)) {
    if (legacyPath.test(specifier)) {
      legacyImports.push(`${relative(root, file)} -> ${specifier}`);
    }
    const target = resolveLocalTarget(specifier, file);
    if (!target) continue;
    const targetLayer = layerFor(target);
    if (!targetLayer) continue;
    if (!allowedTargets(sourceLayer).has(targetLayer)) {
      violations.push(
        `${relative(root, file)} -> ${specifier}: ${sourceLayer} cannot depend on ${targetLayer}`,
      );
    }
  }
}

if (violations.length) {
  console.error("Architecture boundary violations:");
  for (const violation of violations) console.error(`- ${violation}`);
  process.exitCode = 1;
} else {
  console.log(
    `Architecture boundaries passed: ${checkedFiles} source files checked across shared, platform, modules, app and composition.`,
  );
}

if (legacyImports.length) {
  console.warn(`Legacy import paths still awaiting migration: ${legacyImports.length}`);
  for (const item of legacyImports) console.warn(`- ${item}`);
}
