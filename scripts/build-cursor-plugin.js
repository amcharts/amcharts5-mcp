#!/usr/bin/env node

/**
 * Builds cursor-plugin/, the amCharts plugin for the Cursor Marketplace, and
 * the repository's .cursor-plugin/marketplace.json, which points Cursor at it.
 * Cursor reads both from this public repository; it is submitted at
 * cursor.com/marketplace/publish and reviewed by Cursor at each update.
 *
 * Usage:
 *   node scripts/build-cursor-plugin.js           write the files
 *   node scripts/build-cursor-plugin.js --check   exit 1 if they aren't as they should be
 *
 * Every file is generated (never edit them there, edit the sources):
 *   .cursor-plugin/marketplace.json                the repository's plugin list
 *   cursor-plugin/.cursor-plugin/plugin.json       the manifest, with PLUGIN_VERSION below
 *   cursor-plugin/mcp.json                         the hosted server
 *   cursor-plugin/skills/amcharts5/SKILL.md        the Claude plugin's short skill
 *                  (plugin/skills/amcharts5/SKILL.md), without what is only
 *                  about Claude or about charts in the chat (FOR_CURSOR below)
 *   cursor-plugin/assets/logo.png                  from scripts/openai-icon.png
 *   cursor-plugin/README.md                        from scripts/cursor-README.md
 *   cursor-plugin/LICENSE                          the repository's LICENSE
 *
 * It can't share plugin/: the Claude plugin's check refuses any other file
 * there, and this skill leaves out what is only about Claude. Cursor's paths
 * must stay inside the plugin's folder, so the files are copies.
 *
 * `npm test` runs --check. cursor-plugin/ is not in package.json "files", so
 * the npm package never ships it.
 */

import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "fs";
import { execFileSync } from "child_process";
import { join, dirname, relative } from "path";
import { fileURLToPath } from "url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "cursor-plugin");
const check = process.argv.includes("--check");

// The plugin has its own version, not the server's: raise it when one of its
// files changes. Cursor reviews each update.
const PLUGIN_VERSION = "1.0.1";

// What the Claude plugin's short skill says that is only about Claude, or
// about charts drawn in the chat, which Cursor doesn't show: its agent window
// ran show_chart and showed nothing. Even told that a code editor shows no
// chart, the agent took the window for a chat app. [text, replacement]. Each
// text must be in the skill, so a changed sentence isn't missed.
const FOR_CURSOR = [
  [" In Claude's apps it is listed with the connectors.", ""],
  ["\n  Also use it when the user wants a chart of their data drawn right in the chat\n  and names no other tool or library.", ""],
  ["These steps write code. To show the user's data in the conversation instead, see A chart in the chat below.",
    "These steps write code for the user's project. For a chart the user only wants to look at, see A chart to look at below."],
  [`## A chart in the chat

When the user wants to see their data as a chart in the conversation, not code for their own page or app, draw it with show_chart:

1. Start from a JSON example: list_examples with json lists them, and get_example returns one. The json reference from get_chart_reference has the rules.
2. Put the user's data into it, without themes or functions. Copy their numbers exactly: they can check them in a table under the chart.
3. Call show_chart. The server checks the chart first. If it says what to fix, fix that and call show_chart again.

The chart appears only in chat apps that show tool pages. In a code editor nobody sees it: write code there instead.`,
    `## A chart to look at

Cursor doesn't show charts drawn in the chat, so don't call show_chart here. When the user wants to see their data as a chart, not code for their own project, make it one HTML page:

1. Build the chart with the steps above, as a plain page: one HTML file that loads amCharts with script tags.
2. Put the user's data into it. Copy their numbers exactly.
3. Save the page, and tell the user to open it in a browser.`],
];

const DESCRIPTION = "Build charts and maps with amCharts 5: a short skill and the hosted amCharts MCP server, with the docs, examples and API reference.";
const AUTHOR = { name: "amCharts", email: "contact@amcharts.com" };

const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
const text = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
const json = (value) => JSON.stringify(value, null, 2) + "\n";
const problems = [];

// --- The short skill, without what is only about Claude ---
let skill = text(join(ROOT, "plugin", "skills", "amcharts5", "SKILL.md"));
for (const [from, to] of FOR_CURSOR) {
  if (skill.includes(from)) skill = skill.replace(from, () => to);
  else problems.push(`plugin/skills/amcharts5/SKILL.md no longer has "${from.trim()}": update FOR_CURSOR in scripts/build-cursor-plugin.js`);
}
for (const line of skill.split("\n").filter((l) => /\b(Claude|Anthropic)\b/.test(l))) {
  problems.push(`the skill names Claude or Anthropic, which Cursor users don't have; add a replacement to FOR_CURSOR: "${line.slice(0, 120)}"`);
}
// Outside "A chart to look at", a sentence about charts in the chat would
// contradict it: Cursor doesn't show them.
const lookAt = skill.indexOf("\n## A chart to look at");
const afterLookAt = lookAt < 0 ? -1 : skill.indexOf("\n## ", lookAt + 1);
const outside = lookAt < 0 ? skill : skill.slice(0, lookAt) + (afterLookAt < 0 ? "" : skill.slice(afterLookAt));
for (const line of outside.split("\n").filter((l) => /show_chart|\bchat\b/i.test(l))) {
  problems.push(`the skill mentions charts in the chat, which Cursor doesn't show; add a replacement to FOR_CURSOR: "${line.slice(0, 120)}"`);
}

// --- Files: repository-relative path -> contents (a string, or a Buffer for images) ---
const files = new Map();

files.set(".cursor-plugin/marketplace.json", json({
  name: "amcharts",
  owner: AUTHOR,
  metadata: { description: "amCharts plugins for Cursor", version: PLUGIN_VERSION },
  plugins: [{ name: "amcharts5", source: "./cursor-plugin", description: DESCRIPTION }],
}));

files.set("cursor-plugin/.cursor-plugin/plugin.json", json({
  name: "amcharts5",
  displayName: "amCharts 5",
  version: PLUGIN_VERSION,
  description: DESCRIPTION,
  author: AUTHOR,
  homepage: "https://docs.amcharts.com/v5/ai/",
  repository: "https://github.com/amcharts/amcharts5-mcp",
  license: pkg.license,
  keywords: ["amcharts", "charts", "maps", "data-visualization", "javascript", "mcp"],
  logo: "assets/logo.png",
  mcpServers: "./mcp.json",
}));

files.set("cursor-plugin/mcp.json", json({
  mcpServers: {
    amcharts5: { type: "http", url: "https://mcp.amcharts.com/mcp" },
  },
}));

files.set("cursor-plugin/skills/amcharts5/SKILL.md", skill);
files.set("cursor-plugin/assets/logo.png", readFileSync(join(ROOT, "scripts", "openai-icon.png")));
files.set("cursor-plugin/README.md", text(join(ROOT, "scripts", "cursor-README.md")));
files.set("cursor-plugin/LICENSE", text(join(ROOT, "LICENSE")));

// Line endings don't count in text, so a CRLF checkout still passes --check
const norm = (b) => (Buffer.isBuffer(b) ? b : Buffer.from(b.replace(/\r\n/g, "\n")));
const same = (contents, onDisk) => {
  if (Buffer.isBuffer(contents)) return Buffer.compare(contents, onDisk) === 0;
  return norm(onDisk.toString("utf8")).equals(norm(contents));
};
const sameOnDisk = (rel, contents) => existsSync(join(ROOT, rel)) && same(contents, readFileSync(join(ROOT, rel)));

function listFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? listFiles(join(dir, e.name)) : [join(dir, e.name)]
  );
}

// Version guard: Cursor reads the plugin from main, so other contents under the
// version on main need a new number. It compares with origin/main as last
// fetched, so it works locally; CI checkouts have no origin/main to compare with.
function changedWithoutVersion() {
  const git = (...args) => execFileSync("git", args, { cwd: ROOT, stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 * 1024 * 1024 });
  try {
    if (JSON.parse(git("show", "origin/main:cursor-plugin/.cursor-plugin/plugin.json").toString("utf8")).version !== PLUGIN_VERSION) return [];
  } catch {
    return []; // not on main yet, or no such branch here (e.g. a shallow clone)
  }
  const changed = [...files].filter(([rel, contents]) => {
    try { return !same(contents, git("show", `origin/main:${rel}`)); } catch { return true; }
  }).map(([rel]) => rel);
  const removed = git("ls-tree", "-r", "--name-only", "origin/main", "--", "cursor-plugin", ".cursor-plugin")
    .toString("utf8").split("\n").filter((rel) => rel && !files.has(rel)).map((rel) => `${rel} (removed)`);
  return [...changed, ...removed];
}

if (problems.length) {
  console.error("Cursor plugin problems:\n  " + problems.join("\n  "));
  process.exit(1);
}

if (check) {
  const stale = [...files].filter(([rel, contents]) => !sameOnDisk(rel, contents)).map(([rel]) => rel);
  const extra = [...listFiles(OUT), ...listFiles(join(ROOT, ".cursor-plugin"))]
    .map((f) => relative(ROOT, f).replace(/\\/g, "/"))
    .filter((rel) => !files.has(rel));
  if (stale.length) console.error("The Cursor plugin is out of date. Run: npm run build:cursor");
  for (const rel of stale) console.error(`  stale: ${rel}`);
  for (const rel of extra) console.error(`  extra: ${rel} (the Cursor plugin has only the files listed in scripts/build-cursor-plugin.js)`);
  const unversioned = changedWithoutVersion();
  if (unversioned.length) console.error(`Version ${PLUGIN_VERSION} of the Cursor plugin is already on main with other contents. Raise PLUGIN_VERSION in scripts/build-cursor-plugin.js. Changed: ${unversioned.join(", ")}`);
  if (stale.length || extra.length || unversioned.length) process.exit(1);
  console.log(`The Cursor plugin is up to date (version ${PLUGIN_VERSION}).`);
} else {
  for (const [rel, contents] of files) {
    const path = join(ROOT, rel);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, contents);
  }
  console.log(`Wrote ${files.size} files: cursor-plugin/ and .cursor-plugin/marketplace.json (version ${PLUGIN_VERSION}).`);
}
