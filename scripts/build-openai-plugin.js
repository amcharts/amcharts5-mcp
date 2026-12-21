#!/usr/bin/env node

/**
 * Builds the amCharts plugin for OpenAI's plugin directory (ChatGPT, Codex),
 * in the portable Agent Plugins format, as a folder and a ZIP to upload:
 *
 *   dist/openai-plugin/                 the package (dist/ is gitignored)
 *   dist/openai-plugin-<version>.zip    the same files, for the upload
 *   dist/openai-plugin-local/           the same plugin in the Codex
 *                                       compatibility layout, to try as a
 *                                       local plugin before the upload
 *
 * Usage:
 *   node scripts/build-openai-plugin.js [--skip-url-check] [--listing=<file>]
 *   node scripts/build-openai-plugin.js --check   exit 1 if the package changed
 *                                                 under a version already uploaded
 *   node scripts/build-openai-plugin.js --sent    after an upload: record the ZIP
 *                                                 in dist/ as uploaded
 *
 * Package contents (all at the ZIP root):
 *   plugin.json   portable manifest; extensions["com.openai"].interface is the
 *                 listing, from scripts/openai-listing.json
 *   mcp.json      the hosted server, https://mcp.amcharts.com/mcp
 *   skills/amcharts5/SKILL.md  the Claude plugin's short skill
 *                 (plugin/skills/amcharts5/SKILL.md), without what is only
 *                 about Claude (FOR_CHATGPT below)
 *   skills/amcharts5/agents/openai.yaml  declares the server as the skill's
 *                 dependency, as OpenAI's docs ask of a skill that needs one
 *   assets/icon.png    logo and composer icon (the 558x558 amCharts tile),
 *                      from scripts/openai-icon.png
 *   README.md          from scripts/openai-README.md
 *   LICENSE            the repository's LICENSE
 * No Claude-specific files (.claude-plugin/, .mcp.json), hooks or apps.
 *
 * The short skill has the assistant look things up on the server, which has
 * the full skill. ChatGPT gets the server's changes by itself, but every new
 * ZIP goes through OpenAI's review. So the plugin has its own version and is
 * uploaded only when its own texts change.
 *
 * scripts/openai-plugin-sent.json records the version of the last ZIP uploaded
 * and a SHA-256 of its files. `npm test` runs --check.
 *
 * The script fails if a listing field breaks OpenAI's limits, or (unless
 * --skip-url-check, --check or --sent) a listing URL doesn't answer 200.
 */

import { readFileSync, writeFileSync, mkdirSync, rmSync, statSync, existsSync } from "fs";
import { join, dirname, relative } from "path";
import { fileURLToPath } from "url";
import * as zlib from "zlib";
import { createHash } from "crypto";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "dist", "openai-plugin");
const OUT_LOCAL = join(ROOT, "dist", "openai-plugin-local");
const SENT = join(ROOT, "scripts", "openai-plugin-sent.json");
const check = process.argv.includes("--check");
const sent = process.argv.includes("--sent");

// The plugin has its own version, not the server's: raise it when the short
// skill, the README, the listing or the icon changes, and only then upload.
const PLUGIN_VERSION = "2.1.1";

// What the Claude plugin's short skill says about Claude only: [text, replacement].
// Each text must be in the skill, so a changed sentence isn't missed.
const FOR_CHATGPT = [
  [" In Claude's apps it is listed with the connectors.", ""],
];

const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
// --listing=<file> reads another listing file (for testing the checks)
const listingArg = process.argv.find((a) => a.startsWith("--listing="));
const listingPath = listingArg ? listingArg.slice("--listing=".length) : join(ROOT, "scripts", "openai-listing.json");
const listing = JSON.parse(readFileSync(listingPath, "utf8"));
const text = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");

// --- Listing limits (developers.openai.com/plugins/deploy/submission) ---
const problems = [];
const maxLen = (field, value, max) => {
  if (typeof value !== "string" || !value.trim()) problems.push(`${field} is required`);
  else if (value.length > max) problems.push(`${field} is ${value.length} characters (max ${max}): "${value}"`);
};
// "review" and "publication" go beside "interface" in extensions["com.openai"];
// every other key in the listing file is an interface field.
const { review, publication, ...ui } = listing;
maxLen("displayName", listing.displayName, 30);
maxLen("shortDescription", listing.shortDescription, 30);
maxLen("developerName", listing.developerName, 80);
maxLen("longDescription", listing.longDescription, 4000);
maxLen("category", listing.category, 100);
if (!Array.isArray(listing.capabilities) || listing.capabilities.length > 20) problems.push("capabilities: at most 20");
(listing.capabilities || []).forEach((c, i) => maxLen(`capabilities[${i}]`, c, 120));
if (!Array.isArray(listing.defaultPrompt) || listing.defaultPrompt.length > 3) problems.push("defaultPrompt: at most 3");
(listing.defaultPrompt || []).forEach((p, i) => maxLen(`defaultPrompt[${i}]`, p, 128));
// The release notes are for this version
if (publication?.release_notes && !publication.release_notes.startsWith(`${PLUGIN_VERSION}: `)) {
  problems.push(`publication.release_notes must start with "${PLUGIN_VERSION}: " and describe this version`);
}
const urls = ["websiteURL", "supportURL", "privacyPolicyURL", "termsOfServiceURL"];
for (const key of urls) {
  if (!/^https:\/\/[^@\s]+$/.test(listing[key] || "")) problems.push(`${key} must be an https URL without credentials`);
}
if (!process.argv.includes("--skip-url-check") && !check && !sent) {
  for (const key of urls) {
    try {
      const res = await fetch(listing[key], { redirect: "manual" });
      if (res.status !== 200) problems.push(`${key} ${listing[key]} answers ${res.status}`);
    } catch (e) {
      problems.push(`${key} ${listing[key]} failed: ${e.message}`);
    }
  }
}
// Review cases, when the package carries them (else they're entered in the
// dashboard): initial MCP review needs exactly 5 positive and 3 negative.
if (review?.test_cases) {
  const { positive = [], negative = [] } = review.test_cases;
  if (positive.length !== 5 || negative.length !== 3) problems.push(`review.test_cases: ${positive.length} positive and ${negative.length} negative (initial review needs 5 and 3)`);
  positive.forEach((c, i) => {
    for (const key of ["description", "prompt", "tools_triggered", "expected_behavior"]) {
      if (!c[key]) problems.push(`review.test_cases.positive[${i}].${key} is required`);
    }
  });
  negative.forEach((c, i) => {
    for (const key of ["description", "prompt"]) {
      if (!c[key]) problems.push(`review.test_cases.negative[${i}].${key} is required`);
    }
  });
}
// The demo video is required to submit for review, not to upload: warn only.
// Leave the key out until there is a link (an empty string would clear a
// value saved in the dashboard).
const warnings = [];
if (review && !review.demo_recording_url) {
  warnings.push("Missing demo URL: review.demo_recording_url is not set. The upload works, but submitting for review needs it. Add it to the listing and rebuild.");
} else if (review?.demo_recording_url && !/^https:\/\//.test(review.demo_recording_url)) {
  problems.push("review.demo_recording_url must be an https URL");
}

// --- The short skill, without what is only about Claude ---
let skill = text(join(ROOT, "plugin", "skills", "amcharts5", "SKILL.md"));
for (const [from, to] of FOR_CHATGPT) {
  if (skill.includes(from)) skill = skill.replace(from, to);
  else problems.push(`plugin/skills/amcharts5/SKILL.md no longer has "${from.trim()}": update FOR_CHATGPT in scripts/build-openai-plugin.js`);
}
for (const line of skill.split("\n").filter((l) => /\b(Claude|Anthropic)\b/.test(l))) {
  problems.push(`the skill names Claude or Anthropic, which ChatGPT users don't have; add a replacement to FOR_CHATGPT: "${line.slice(0, 120)}"`);
}

if (problems.length) {
  console.error(`ChatGPT plugin problems (${relative(ROOT, listingPath)}, plugin/skills/amcharts5/SKILL.md):\n  ` + problems.join("\n  "));
  process.exit(1);
}

// --- Package files: path in the package -> contents ---
const files = new Map();
const ICON = "./assets/icon.png";

files.set("plugin.json", JSON.stringify({
  $schema: "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
  name: "amcharts5",
  version: PLUGIN_VERSION,
  description: "Build charts and maps with amCharts 5: a short skill, and the hosted amCharts MCP server with the full amCharts 5 skill, the docs, code examples and the API reference",
  author: { name: "amCharts", url: "https://www.amcharts.com" },
  homepage: "https://docs.amcharts.com/v5/ai/",
  repository: "https://github.com/amcharts/amcharts5-mcp",
  license: pkg.license,
  keywords: ["amcharts", "charts", "maps", "data-visualization", "javascript", "mcp"],
  extensions: {
    "com.openai": {
      interface: { ...ui, logo: ICON, composerIcon: ICON },
      ...(review ? { review } : {}),
      ...(publication ? { publication } : {}),
    },
  },
}, null, 2) + "\n");

// OpenAI's portal requires each server to declare its auth type; the hosted
// server has no sign-in. OpenAI's docs put it under the server's
// extensions["com.openai"].auth, although the strict Agent Plugins 1.0.0
// schema has no "extensions" key there.
files.set("mcp.json", JSON.stringify({
  $schema: "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
  mcpServers: {
    amcharts5: {
      type: "streamable-http",
      url: "https://mcp.amcharts.com/mcp",
      extensions: { "com.openai": { auth: { type: "none" } } },
    },
  },
}, null, 2) + "\n");

files.set("skills/amcharts5/SKILL.md", skill);
// The skill only works with the server. The format is that of OpenAI's own
// skills (github.com/openai/skills, e.g. chatgpt-apps/agents/openai.yaml).
files.set("skills/amcharts5/agents/openai.yaml", `dependencies:
  tools:
    - type: "mcp"
      value: "amcharts5"
      description: "amCharts MCP server: the amCharts 5 docs, examples, API reference and map files"
      transport: "streamable_http"
      url: "https://mcp.amcharts.com/mcp"
`);
files.set("README.md", text(join(ROOT, "scripts", "openai-README.md")));
files.set("LICENSE", text(join(ROOT, "LICENSE")));
files.set("assets/icon.png", readFileSync(join(ROOT, "scripts", "openai-icon.png")));

// --- The ZIP (deflate; no dependencies) ---
function zip(entries) {
  const local = [];
  const central = [];
  let offset = 0;
  // 1 January 2026, 00:00 (DOS date and time), so the same input gives the same ZIP
  const dosTime = 0, dosDate = ((2026 - 1980) << 9) | (1 << 5) | 1;
  for (const [name, contents] of entries) {
    const data = Buffer.isBuffer(contents) ? contents : Buffer.from(contents, "utf8");
    const packed = zlib.deflateRawSync(data, { level: 9 });
    const nameBuf = Buffer.from(name, "utf8");
    const crc = zlib.crc32(data);
    const header = Buffer.alloc(30);
    header.writeUInt32LE(0x04034b50, 0);
    header.writeUInt16LE(20, 4);        // version needed
    header.writeUInt16LE(0x0800, 6);    // UTF-8 names
    header.writeUInt16LE(8, 8);         // deflate
    header.writeUInt16LE(dosTime, 10);
    header.writeUInt16LE(dosDate, 12);
    header.writeUInt32LE(crc, 14);
    header.writeUInt32LE(packed.length, 18);
    header.writeUInt32LE(data.length, 22);
    header.writeUInt16LE(nameBuf.length, 26);
    header.writeUInt16LE(0, 28);
    local.push(header, nameBuf, packed);
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(20, 4);         // version made by
    entry.writeUInt16LE(20, 6);         // version needed
    entry.writeUInt16LE(0x0800, 8);
    entry.writeUInt16LE(8, 10);
    entry.writeUInt16LE(dosTime, 12);
    entry.writeUInt16LE(dosDate, 14);
    entry.writeUInt32LE(crc, 16);
    entry.writeUInt32LE(packed.length, 20);
    entry.writeUInt32LE(data.length, 24);
    entry.writeUInt16LE(nameBuf.length, 28);
    entry.writeUInt32LE(offset, 42);    // other fields stay 0
    central.push(entry, nameBuf);
    offset += header.length + nameBuf.length + packed.length;
  }
  const centralBuf = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralBuf.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...local, centralBuf, end]);
}

// Code-unit order, so the order (and the hash) doesn't depend on the locale
const entries = [...files].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");
// The record holds a hash of the files, not of the ZIP: compression can differ
// between Node versions, and the deploy workflow runs --check elsewhere
const contentHash = createHash("sha256");
for (const [name, contents] of entries) {
  const data = Buffer.isBuffer(contents) ? contents : Buffer.from(contents, "utf8");
  contentHash.update(`${name}\0${data.length}\0`).update(data);
}
const filesHash = contentHash.digest("hex");
const zipPath = join(ROOT, "dist", `openai-plugin-${PLUGIN_VERSION}.zip`);
const last = existsSync(SENT) ? JSON.parse(readFileSync(SENT, "utf8")) : null;

if (check) {
  // The same version with other contents would be a second, different 2.0.0
  if (last?.version === PLUGIN_VERSION && last.files_sha256 !== filesHash) {
    console.error(`The ChatGPT plugin ${PLUGIN_VERSION} was uploaded with other contents (scripts/openai-plugin-sent.json). Raise PLUGIN_VERSION in scripts/build-openai-plugin.js and write the listing's release notes for it.`);
    process.exit(1);
  }
  console.log(last?.version === PLUGIN_VERSION
    ? `The ChatGPT plugin ${PLUGIN_VERSION} is as uploaded.`
    : `The ChatGPT plugin ${PLUGIN_VERSION} is not uploaded yet${last ? ` (the last upload was ${last.version})` : ""}.`);
} else if (sent) {
  if (!existsSync(zipPath)) {
    console.error(`${relative(ROOT, zipPath)} is missing. Build and upload it first: npm run build:openai`);
    process.exit(1);
  }
  if (sha256(readFileSync(zipPath)) !== sha256(zip(entries))) {
    console.error(`${relative(ROOT, zipPath)} isn't what the sources build now. Rebuild it and upload that ZIP, then record it.`);
    process.exit(1);
  }
  if (last?.version === PLUGIN_VERSION && last.files_sha256 !== filesHash) {
    console.error(`${relative(ROOT, SENT)} already has ${PLUGIN_VERSION} with other contents. A second upload needs a new version: raise PLUGIN_VERSION.`);
    process.exit(1);
  }
  writeFileSync(SENT, JSON.stringify({ version: PLUGIN_VERSION, files_sha256: filesHash }, null, 2) + "\n");
  console.log(`Recorded the ChatGPT plugin ${PLUGIN_VERSION} as uploaded in ${relative(ROOT, SENT)}. Commit that file.`);
} else {
  rmSync(OUT, { recursive: true, force: true });
  for (const [rel, contents] of files) {
    const path = join(OUT, rel);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, contents);
  }
  writeFileSync(zipPath, zip(entries));
  console.log(`Wrote ${relative(ROOT, OUT)}/ (${files.size} files) and ${relative(ROOT, zipPath)} (${(statSync(zipPath).size / 1024).toFixed(0)} KiB), version ${PLUGIN_VERSION}.`);

  // The same plugin in the Codex compatibility layout, to install as a local
  // plugin before an upload. The ChatGPT desktop app connects a local plugin's
  // server only from .mcp.json named in .codex-plugin/plugin.json, not from the
  // portable mcp.json; a published plugin gets its server through OpenAI's
  // portal instead. The version carries the files' hash, so the app, which
  // caches by version, loads each new build.
  const manifest = JSON.parse(files.get("plugin.json"));
  const local = new Map([...files].filter(([rel]) => rel !== "plugin.json" && rel !== "mcp.json"));
  local.set(".codex-plugin/plugin.json", JSON.stringify({
    name: manifest.name,
    version: `${PLUGIN_VERSION}-local.${filesHash.slice(0, 8)}`,
    description: manifest.description,
    author: manifest.author,
    homepage: manifest.homepage,
    repository: manifest.repository,
    license: manifest.license,
    keywords: manifest.keywords,
    skills: "./skills/",
    mcpServers: "./.mcp.json",
    interface: { ...ui, logo: ICON, composerIcon: ICON },
  }, null, 2) + "\n");
  local.set(".mcp.json", JSON.stringify({ mcpServers: { amcharts5: { url: "https://mcp.amcharts.com/mcp" } } }, null, 2) + "\n");
  rmSync(OUT_LOCAL, { recursive: true, force: true });
  for (const [rel, contents] of local) {
    const path = join(OUT_LOCAL, rel);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, contents);
  }
  console.log(`Wrote ${relative(ROOT, OUT_LOCAL)}/, the same plugin to try as a local plugin (version ${PLUGIN_VERSION}-local.${filesHash.slice(0, 8)}).`);
  for (const w of warnings) console.warn(`WARNING: ${w}`);
}
