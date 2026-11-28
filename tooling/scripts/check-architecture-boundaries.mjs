import { readdir, readFile } from "node:fs/promises";
import { dirname, extname, relative, resolve, sep } from "node:path";
import ts from "typescript";

const root = process.cwd();
const srcRoot = resolve(root, "src");
const extensions = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);
const ignored = new Set(["node_modules", ".git", "dist", "build", ".output", ".vercel", ".cache", "coverage"]);
const violations = [];
const checkedFiles = new Set();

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
  const rel = relative(srcRoot, path).split(sep);
  if (rel[0] === "app" && rel[1] === "composition") return "composition";
  if (rel[0] === "composition") return "composition";
  if (["app", "routes"].includes(rel[0])) return "app";
  if (["modules", "platform", "shared"].includes(rel[0])) return rel[0];
  return null;
}

function targetPath(specifier, importer) {
  const clean = specifier.split(/[?#]/, 1)[0];
  if (clean.startsWith("@/")) return resolve(srcRoot, clean.slice(2));
  if (clean.startsWith(".")) return resolve(dirname(importer), clean);
  return null;
}

function isModulePublicEntry(specifier) {
  return /^@\/modules\/[a-z0-9-]+\/?$/.test(specifier);
}

function rule(sourceLayer, targetLayer, specifier) {
  if (!targetLayer) return null;
  if (sourceLayer === targetLayer) {
    if (sourceLayer === "modules" && /^@\/modules\//.test(specifier) && !isModulePublicEntry(specifier)) {
      return "cross-module imports must use the target module's public barrel";
    }
    return null;
  }

  const allowed = {
    shared: new Set(["shared"]),
    platform: new Set(["platform", "shared"]),
    modules: new Set(["modules", "platform", "shared"]),
    composition: new Set(["composition", "modules", "platform", "shared"]),
    app: new Set(["app", "composition", "modules", "platform", "shared"]),
  };
  if (!allowed[sourceLayer]?.has(targetLayer)) {
    return `${sourceLayer} must not depend on ${targetLayer}`;
  }
  if (sourceLayer === "modules" && targetLayer === "modules" && !isModulePublicEntry(specifier)) {
    return "module-to-module dependencies must use a public barrel, never an internal path";
  }
  return null;
}

function importsFrom(sourceFile) {
  const found = [];
  const visit = (node) => {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
      found.push(node.moduleSpecifier.text);
    } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments.length === 1 && ts.isStringLiteral(node.arguments[0])) {
      found.push(node.arguments[0].text);
    } else if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument) && ts.isStringLiteral(node.argument.literal)) {
      found.push(node.argument.literal.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return found;
}

const files = await walk(srcRoot);
for (const file of files) {
  const sourceLayer = layerFor(file);
  if (!sourceLayer) continue;
  checkedFiles.add(file);
  const content = await readFile(file, "utf8");
  const ast = ts.createSourceFile(file, content, ts.ScriptTarget.Latest, true, file.endsWith(".tsx") ? ts.ScriptKind.TSX : file.endsWith(".jsx") ? ts.ScriptKind.JSX : file.endsWith(".js") || file.endsWith(".mjs") || file.endsWith(".cjs") ? ts.ScriptKind.JS : ts.ScriptKind.TS);
  for (const specifier of importsFrom(ast)) {
    const target = targetPath(specifier, file);
    if (!target) continue;
    const targetLayer = layerFor(target);
    const message = rule(sourceLayer, targetLayer, specifier);
    if (message) {
      const pos = ast.getLineAndCharacterOfPosition(ast.getStart());
      violations.push(`${relative(root, file)}: ${specifier} — ${message}`);
    }
  }
}

if (violations.length) {
  console.error("Architecture boundary violations:");
  for (const violation of violations) console.error(`- ${violation}`);
  process.exitCode = 1;
} else {
  console.log(`Architecture boundaries passed: ${checkedFiles.size} source files checked across app, composition, modules, platform and shared.`);
}
