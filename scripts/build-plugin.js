#!/usr/bin/env node

/**
 * Builds plugin/, the amCharts plugin for Anthropic's plugin directory: a
 * short skill plus the hosted MCP server (https://mcp.amcharts.com/mcp).
 *
 * Usage:
 *   node scripts/build-plugin.js           write the generated files
 *   node scripts/build-plugin.js --check   exit 1 if plugin/ isn't as it should be
 *
 * Generated (never edit them in plugin/, edit the sources):
 *   .claude-plugin/plugin.json   the manifest, with PLUGIN_VERSION below
 *   .mcp.json                    the hosted server
 *   LICENSE                      the repository's LICENSE
 * Handwritten:
 *   README.md
 *   skills/amcharts5/SKILL.md    when to use amCharts, which of the server's
 *                                tools to call, and rules for every chart
 *
 * The plugin doesn't ship the full skill (the amcharts5-skill submodule): the
 * directory's automated review refuses an update with that much text, and any
 * change to a text that has code, commands or web addresses in it. The server
 * has the full skill. --check finds such text in the handwritten files.
 *
 * Nothing else belongs in plugin/. New or changed images are refused too, and
 * the directory takes the listing's icon only from the first submission.
 *
 * `npm test` runs --check. plugin/ is not in package.json "files", so the npm
 * package never ships it.
 */

import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "fs";
import { execFileSync } from "child_process";
import { join, dirname, relative } from "path";
import { fileURLToPath } from "url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PLUGIN = join(ROOT, "plugin");
const HANDWRITTEN = ["README.md", "skills/amcharts5/SKILL.md"];
const check = process.argv.includes("--check");

// The plugin has its own version, not the server's: raise it when one of the
// handwritten files or the manifest changes, and only then publish the plugin.
const PLUGIN_VERSION = "2.1.1";

// The handwritten files together. In test scans the directory refused 455 kB
// of text and held a file of 42 kB; short is also what the skill is for.
const MAX_BYTES = 12000;

const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));

// Every generated file: plugin-relative path -> contents. Sources are read
// with LF line endings, so a CRLF checkout still writes LF files.
const files = new Map();
const read = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");

files.set(".claude-plugin/plugin.json", JSON.stringify({
  name: "amcharts5",
  displayName: "amCharts 5",
  version: PLUGIN_VERSION,
  description: "Build charts and maps with amCharts 5: the amCharts 5 skill, and the hosted amCharts MCP server for docs, code examples and the API reference",
  author: { name: "amCharts", url: "https://www.amcharts.com" },
  homepage: "https://docs.amcharts.com/v5/ai/",
  repository: "https://github.com/amcharts/amcharts5-mcp",
  license: pkg.license,
  keywords: ["amcharts", "charts", "maps", "data-visualization", "javascript", "mcp"],
  documentationUrl: "https://docs.amcharts.com/v5/ai/",
  supportUrl: "https://github.com/amcharts/amcharts5-mcp/issues",
  privacyPolicyUrl: "https://www.amcharts.com/ai-plugin-privacy/",
  termsOfServiceUrl: "https://www.amcharts.com/terms-conditions/",
}, null, 2) + "\n");

files.set(".mcp.json", JSON.stringify({
  mcpServers: {
    amcharts5: { type: "http", url: "https://mcp.amcharts.com/mcp" },
  },
}, null, 2) + "\n");

files.set("LICENSE", read(join(ROOT, "LICENSE")));

// Files in plugin/ that don't belong there
function listFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? listFiles(join(dir, e.name)) : [join(dir, e.name)]
  );
}
const extra = listFiles(PLUGIN)
  .map((f) => relative(PLUGIN, f).replace(/\\/g, "/"))
  .filter((rel) => !files.has(rel) && !HANDWRITTEN.includes(rel));

// Our guess at what the directory's "Text changed in a plugin with commands"
// rule looks for, from its findings in test scans. Only its own scan is proof.
// It matches words, so it also refuses harmless text.
const REFUSED = [
  ["code marks", /`|~~~|<\/?\w/g],
  ["a web address", /https?:|www\./gi],
  ["code or an address with a dot in it", /\b[A-Za-z_]\w*\.[A-Za-z_]\w*/g],
  ["a link", /\]\(/g],
  ["a variable or character code", /\$\w|\$\{|&#?\w+;/g],
  ["a command option", /(?<![\w-])--?[A-Za-z]\w*/g],
  ["a package or account name", /(?<!\w)@\w+/g],
  ["a word about commands, packages, settings files or agents", /\b(\w*install\w*|download\w*|config\w*|curl|sudo|git|brew|shell|bash|terminal|commands?|npm|npx|yarn|pnpm|pip|packages?|settings?|credentials?|secrets?|tokens?|passwords?|hooks?|agents?|subagents?)\b/gi],
  // 2.0.1 was refused ("install") for a paragraph that had these; which of them did it isn't known
  ["wording that may read as an install step", /\bClaude Code\b|\badd(?:s|ed|ing)? (?:it|the (?:plugin|server|connector))\b/gi],
];
const refused = HANDWRITTEN.filter((rel) => existsSync(join(PLUGIN, rel))).flatMap((rel) =>
  read(join(PLUGIN, rel)).split("\n").flatMap((line, i) =>
    REFUSED.flatMap(([what, re]) => [...line.matchAll(re)].map((m) => `plugin/${rel}:${i + 1}: ${what}: ${m[0]}`))
  )
);

// Line endings don't count, so a CRLF checkout still passes --check
const same = (path, contents) =>
  existsSync(path) && readFileSync(path, "utf8").replace(/\r\n/g, "\n") === contents.replace(/\r\n/g, "\n");

const bytes = HANDWRITTEN.filter((rel) => existsSync(join(PLUGIN, rel))).reduce((sum, rel) => sum + Buffer.byteLength(read(join(PLUGIN, rel))), 0);

// The last version sent to the directory, when this clone has its branch: other
// contents need another version number, or the directory sees no update.
function changedWithoutVersion() {
  const sent = (rel) => execFileSync("git", ["show", `origin/plugin-release:plugin/${rel}`], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  try {
    if (JSON.parse(sent(".claude-plugin/plugin.json")).version !== PLUGIN_VERSION) return [];
    return [...files.keys(), ...HANDWRITTEN].filter((rel) => !same(join(PLUGIN, rel), sent(rel)));
  } catch {
    return []; // no such branch here, e.g. in a shallow clone
  }
}

if (check) {
  const stale = [...files].filter(([rel, contents]) => !same(join(PLUGIN, rel), contents)).map(([rel]) => rel);
  const missing = HANDWRITTEN.filter((rel) => !existsSync(join(PLUGIN, rel)));
  if (stale.length) console.error("plugin/ is out of date. Run: npm run build:plugin");
  for (const rel of stale) console.error(`  stale:   plugin/${rel}`);
  for (const rel of missing) console.error(`  missing: plugin/${rel} (handwritten)`);
  for (const rel of extra) console.error(`  extra:   plugin/${rel} (the plugin has only the files listed in scripts/build-plugin.js)`);
  if (refused.length) console.error("The plugin directory refuses a changed text with these in it. Say it in plain words:");
  for (const r of refused) console.error(`  ${r}`);
  if (bytes > MAX_BYTES) console.error(`The plugin's handwritten files have ${bytes} bytes, over the limit of ${MAX_BYTES}. The directory refuses a plugin with too much text; details belong in the full skill, which the server has.`);
  const unversioned = changedWithoutVersion();
  if (unversioned.length) console.error(`Version ${PLUGIN_VERSION} is already on the branch plugin-release with other contents. Raise PLUGIN_VERSION in scripts/build-plugin.js. Changed: ${unversioned.join(", ")}`);
  if (stale.length || missing.length || extra.length || refused.length || unversioned.length || bytes > MAX_BYTES) process.exit(1);
  console.log(`plugin/ is up to date (version ${PLUGIN_VERSION}).`);
} else {
  for (const [rel, contents] of files) {
    const path = join(PLUGIN, rel);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, contents);
  }
  console.log(`Wrote ${files.size} files to plugin/ (version ${PLUGIN_VERSION}).`);
}
