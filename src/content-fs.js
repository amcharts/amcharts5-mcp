// ---------------------------------------------------------------------------
// Node-only disk loader.
//
// Reads raw markdown off the filesystem into the { skillFiles, extendedFiles }
// shape consumed by buildContent(). Used by the stdio server (src/index.js) and
// by the Worker content build script (scripts/build-worker-content.js).
//
// NOTE: imports `fs` — must NOT be imported by the Worker bundle.
// ---------------------------------------------------------------------------

import { readFileSync, readdirSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { buildContent } from "./content.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

// Submodule path (local dev) or content/ fallback (npm install)
const SUBMODULE_DIR = join(ROOT, "amcharts5-skill", "amcharts5-skill");
const CONTENT_DIR = join(ROOT, "content");
const SKILL_DIR = existsSync(SUBMODULE_DIR) ? SUBMODULE_DIR : CONTENT_DIR;
const REFERENCES_DIR = existsSync(join(SKILL_DIR, "references"))
  ? join(SKILL_DIR, "references")
  : SKILL_DIR;
const EXTENDED_DIR = join(ROOT, "extended");
// show_chart's page and class index ship in src/
const SRC_DIR = __dirname;
// Geodata map list (scripts/generate-geodata-index.cjs), served by list_geodata.
const GEODATA_INDEX = join(EXTENDED_DIR, "geodata", "index.json");

/**
 * Read all skill + extended markdown (and the geodata index) into the raw
 * { skillFiles, extendedFiles, geodata } shape that buildContent() expects.
 */
export function readRawFiles() {
  const skillFiles = {};
  const extendedFiles = {};

  // Core SKILL.md
  const skillPath = join(SKILL_DIR, "SKILL.md");
  if (existsSync(skillPath)) {
    skillFiles["SKILL"] = readFileSync(skillPath, "utf-8");
  }

  // Reference files (skip SKILL.md if it lives in the same dir as references)
  if (existsSync(REFERENCES_DIR)) {
    for (const file of readdirSync(REFERENCES_DIR)) {
      if (!file.endsWith(".md") || file === "SKILL.md") continue;
      skillFiles[file.replace(".md", "")] = readFileSync(join(REFERENCES_DIR, file), "utf-8");
    }
  }

  // Extended docs + examples (recursive)
  walkExtended(EXTENDED_DIR, "", extendedFiles);

  const geodata = existsSync(GEODATA_INDEX) ? JSON.parse(readFileSync(GEODATA_INDEX, "utf-8")) : null;

  return { skillFiles, extendedFiles, geodata };
}

function walkExtended(dir, prefix, out) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkExtended(fullPath, prefix ? `${prefix}/${entry.name}` : entry.name, out);
    } else if (entry.name.endsWith(".md")) {
      const key = prefix
        ? `${prefix}/${entry.name.replace(".md", "")}`
        : entry.name.replace(".md", "");
      out[key] = readFileSync(fullPath, "utf-8");
    }
  }
}

/** Read from disk and build the in-memory content structures. */
export function loadContentFromDisk() {
  const content = buildContent(readRawFiles());
  // show_chart's page and the class index its check uses (npm run build:chart-index)
  content.chart = {
    page: readFileSync(join(SRC_DIR, "chart-page.html"), "utf-8"),
    index: JSON.parse(readFileSync(join(SRC_DIR, "chart-index.json"), "utf-8")),
  };
  return content;
}
