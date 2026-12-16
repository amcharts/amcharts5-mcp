#!/usr/bin/env node
// Builds src/chart-index.json, which show_chart's check of a config uses:
// every class a JSON config may name (the JSON plugin's registry), the package
// it lives in, its settings (the whole inheritance chain) and its public
// parts, read from the typings of the pinned @amcharts/amcharts5. Also the map
// files show_chart may load.
//
// Usage: npm run build:chart-index
const fs = require("fs");
const path = require("path");

const MCP = path.join(__dirname, "..");
const PKG = path.join(MCP, "node_modules/@amcharts/amcharts5");
const ts = require(path.join(MCP, "node_modules/typescript"));
const version = JSON.parse(fs.readFileSync(path.join(PKG, "package.json"), "utf8")).version;

// The registry: class name → the package entry it is imported from
const registry = {};
const classesJs = fs.readFileSync(path.join(PKG, ".internal/plugins/json/Classes.js"), "utf8");
for (const m of classesJs.matchAll(/"(\w+)": \(\) => import\((?:\/\*.*?\*\/\s*)?"\.\/\.\.\/\.\.\/\.\.\/([^"]+)"\)/g)) registry[m[1]] = m[2];
if (Object.keys(registry).length < 200) throw new Error(`Only ${Object.keys(registry).length} classes read from Classes.js: has its format changed?`);

// One program over the package's entry typings
const entries = [...new Set(Object.values(registry))].map((e) => path.join(PKG, `${e}.d.ts`));
const program = ts.createProgram(entries, { allowJs: false, noEmit: true, skipLibCheck: true, target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Node10 });
const checker = program.getTypeChecker();

const isPublic = (sym) => {
  const decl = sym.declarations?.[0];
  if (!decl) return false;
  const flags = ts.getCombinedModifierFlags(decl);
  return !(flags & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected)) && !sym.name.startsWith("_") && !ts.getJSDocTags(decl).some((t) => t.tagName.text === "ignore");
};
const isMethod = (sym) => !!(sym.flags & ts.SymbolFlags.Method) || (sym.declarations || []).some((d) => ts.isMethodDeclaration(d) || ts.isMethodSignature(d));

// What a part holds, when a config can configure it further: a template's
// class, an object's class, or a list
function partOf(type) {
  const text = checker.typeToString(type, undefined, ts.TypeFormatFlags.NoTruncation);
  let m;
  if ((m = /^ListTemplate<(\w+)>$/.exec(text))) return { kind: "listTemplate", of: m[1] };
  if ((m = /^Template<(\w+)>$/.exec(text))) return { kind: "template", of: m[1] };
  if (/^(List|ListData|ListAutoDispose|Children)<.*>$/.test(text)) return { kind: "list" };
  if (/^\w+$/.test(text) && registry[text]) return { kind: "object", of: text };
  return { kind: "value" };
}

const classes = {};
const missing = [];
for (const [name, entry] of Object.entries(registry)) {
  const sf = program.getSourceFile(path.join(PKG, `${entry}.d.ts`));
  const mod = sf && checker.getSymbolAtLocation(sf);
  const sym = mod && checker.getExportsOfModule(mod).find((s) => s.name === name);
  if (!sym) { missing.push(name); continue; }
  const target = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
  const decl = target.declarations?.find((d) => ts.isClassDeclaration(d));
  if (!decl) { classes[name] = { module: entry, settings: null, properties: {} }; continue; }
  const instance = checker.getDeclaredTypeOfSymbol(target);
  // Settings along the whole class chain: a class's settings interface doesn't
  // always extend its parent class's (Gantt's lacks Container's)
  const names = new Set();
  for (let t = instance; t; t = (checker.getBaseTypes(t)[0] || null)) {
    const own = t.getProperty("_settings");
    const at = own?.declarations?.[0];
    if (own && at) for (const p of checker.getPropertiesOfType(checker.getTypeOfSymbolAtLocation(own, at))) names.add(p.name);
    if (!(t.objectFlags & ts.ObjectFlags.ClassOrInterface)) break;
  }
  const settings = names.size ? [...names].sort() : null;
  const properties = {};
  for (const p of checker.getPropertiesOfType(instance)) {
    if (!isPublic(p) || isMethod(p)) continue;
    properties[p.name] = partOf(checker.getTypeOfSymbolAtLocation(p, decl));
  }
  classes[name] = { module: entry, settings, properties };
}
if (missing.length) console.warn(`Not found in their package's typings: ${missing.join(", ")}`);

// The map files show_chart may load: Natural Earth's world, continents and USA
const geoIndex = JSON.parse(fs.readFileSync(path.join(MCP, "extended/geodata/index.json"), "utf8"));
const maps = Object.values(geoIndex).find(Array.isArray);
const geodata = {};
for (const m of maps) {
  // Border variants (Morocco, India, China, Russia, Great Lakes) and world regions sets left out
  if (!/^(world|continents|region\/world\/(africa|asia|caribbean|centralAmerica|europe|latinAmerica|middleEast|northAmerica|oceania|southAmerica)|usa|usaAlbers)$/.test(m.path)) continue;
  for (const v of m.variants || []) {
    if (v === "Ultra") continue;
    geodata[`am5geodata_${m.path.replace(/\//g, "_")}${v}`] = { file: `geodata/${m.path}${v}.js`, label: m.label };
  }
}

const out = { generatedFrom: `@amcharts/amcharts5@${version}`, geodataVersion: geoIndex.version, classes, geodata };
fs.writeFileSync(path.join(MCP, "src", "chart-index.json"), JSON.stringify(out));
const withSettings = Object.values(classes).filter((c) => c.settings).length;
console.log(`src/chart-index.json: ${Object.keys(classes).length} classes (${withSettings} with settings), ${Object.keys(geodata).length} map files, from ${out.generatedFrom}`);
