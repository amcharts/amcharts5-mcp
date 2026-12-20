// Checks an amCharts JSON config before show_chart's page draws it, the way the
// JSON plugin reads it (see the skill's references/json.md). Static: it never
// runs the config.
//
// checkConfig(config, index) → {
//   errors:   what stops the chart from drawing right (the page doesn't draw it),
//   warnings: what the parser ignores, such as an unknown setting,
//   files:    the library files to load after index.js and plugins/json.js, in order,
//   geodata:  the map files to load,
//   chartType: the top-level class,
// }

// Keys a typed object may have
const OBJECT_KEYS = new Set(["type", "settings", "properties", "children", "refs", "states", "index", "__parse"]);
// Types the parser builds itself
const VALUE_TYPES = new Set(["Color", "Percent", "Template", "GeoRectangle", "GeoCircle"]);
// Built-in "@" refs
const AT_REFS = new Set(["root", "colors", "series", "axis", "self"]);
// What "root" may set in "properties" (the parser refuses the rest)
const ROOT_PROPERTIES = ["locale", "utc", "fps", "tabindex", "numberFormatter", "dateFormatter", "durationFormatter", "interfaceColors"];
// A package's files, in the order they load after index.js and plugins/json.js
const PACKAGE_FILES = {
  xy: ["xy.js"],
  percent: ["percent.js"],
  map: ["map.js"],
  flow: ["flow.js"],
  hierarchy: ["hierarchy.js"],
  radar: ["xy.js", "radar.js"],
  gantt: ["xy.js", "plugins/colorPicker.js", "gantt.js"],
  timeline: ["xy.js", "timeline.js"],
  wc: ["wc.js"],
  venn: ["venn.js"],
  stock: ["xy.js", "stock.js"],
  "plugins/exporting": ["plugins/exporting.js"],
  "plugins/colorPicker": ["plugins/colorPicker.js"],
  "plugins/sliceGrouper": ["plugins/sliceGrouper.js"],
};
const FILE_ORDER = ["xy.js", "percent.js", "map.js", "flow.js", "hierarchy.js", "radar.js", "plugins/colorPicker.js", "gantt.js", "timeline.js", "wc.js", "venn.js", "stock.js", "plugins/exporting.js", "plugins/sliceGrouper.js"];
// Packages show_chart doesn't draw
const LEFT_OUT = new Set(["stock", "plugins/exporting"]);

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
// Own keys only: "constructor" or "toString" is no class or map name
const own = (o, k) => o != null && Object.prototype.hasOwnProperty.call(o, k);
// Settings that name a data column, and those whose column holds numbers
const CORE_FIELDS = /^(valueX|valueY|categoryX|categoryY|value|category|openValueX|openValueY|lowValueX|lowValueY|highValueX|highValueY|sourceId|targetId)Field$/;
const NUMBER_FIELDS = /^(valueX|valueY|value|openValueX|openValueY|lowValueX|lowValueY|highValueX|highValueY)Field$/;
const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
// Keys the parser never reads into: a map's shapes
const OPAQUE_KEYS = new Set(["geoJSON", "geometry"]);
// Addresses a picture or medium in HTML loads from
const LOADS = /(?:\b(?:src|srcset|poster)\s*=\s*["']?\s*|url\(\s*["']?\s*)((?:https?:)?\/\/[^"'\s)>,]+)/gi;

// Close names, for "did you mean"
function closest(name, names) {
  const lower = name.toLowerCase();
  let best = null, score = Infinity;
  for (const n of names) {
    const d = distance(lower, n.toLowerCase());
    if (d < score) { score = d; best = n; }
  }
  return best && score <= Math.max(2, Math.floor(name.length / 4)) ? best : null;
}
function distance(a, b) {
  if (Math.abs(a.length - b.length) > 3) return 99;
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]; row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

export function checkConfig(config, index) {
  const errors = [];
  const warnings = [];
  const packages = new Set();
  const geodata = new Set();
  const say = (list, path, text) => { if (list.length < 40) list.push(`${path || "(top)"}: ${text}`); };
  // "usable" for "root": it is applied before any refs exist
  const ROOT = new Set();

  if (!isObject(config)) {
    errors.push("The config must be a JSON object with a top-level \"type\", such as {\"type\": \"PieChart\", …}.");
    return { errors, warnings, files: [], geodata: [], chartType: null };
  }

  // Every ref name, with the refs group it is defined in (-1: anywhere above)
  const defined = new Map();
  (function collect(value) {
    if (Array.isArray(value)) return value.forEach(collect);
    if (!isObject(value) || value.__parse === true || value.__parse === false) return;
    if (value.refs !== undefined) {
      const groups = Array.isArray(value.refs) ? value.refs : [value.refs];
      groups.forEach((g) => { if (isObject(g)) for (const k of Object.keys(g)) if (!defined.has(k)) defined.set(k, g[k]); });
    }
    for (const v of Object.values(value)) collect(v);
  })(config);

  const isClass = (t) => typeof t === "string" && (own(index.classes, t) || VALUE_TYPES.has(t));

  // Data rows: the parser takes a "type" in them for a class, at any depth,
  // unless the top row has "__parse": false
  function rowsTypeColumn(rows, path) {
    for (let i = 0; i < rows.length && i < 2000; i++) {
      const row = rows[i];
      if (!isObject(row) || row.__parse === false) continue;
      let found = null;
      (function walk(v) {
        if (found) return;
        if (Array.isArray(v)) return v.forEach(walk);
        if (!isObject(v) || v.__parse === false) return;
        if (own(v, "type") && !(v === row && row.__parse === true) && !isClass(v.type)) found = v.type;
        for (const [k, item] of Object.entries(v)) if (k !== "type" && !OPAQUE_KEYS.has(k)) walk(item);
      })(row);
      if (found !== null) {
        say(errors, `${path}[${i}]`, `this row has a column named "type" (${JSON.stringify(found)}), which the parser takes for a class name. Put "__parse": false on each top row, or rename the column.`);
        return;
      }
    }
  }

  // A plain object: the parser loads every "type" in it, at any depth, as a
  // class (but none in an object marked "__parse": false)
  function plainTypes(v, path) {
    let found = null;
    (function walk(x, top) {
      if (found !== null) return;
      if (Array.isArray(x)) return x.forEach((item) => walk(item, false));
      if (!isObject(x) || x.__parse === false) return;
      if (own(x, "type") && !top && !(x.__parse === true)) {
        if (!isClass(x.type)) { found = x.type; return; }
        if (own(index.classes, x.type)) packages.add(index.classes[x.type].module);
      }
      for (const [k, item] of Object.entries(x)) if (k !== "type" && !OPAQUE_KEYS.has(k)) walk(item, false);
    })(v, true);
    if (found !== null) say(errors, path, `a "type" inside this object (${JSON.stringify(found)}) is read as a class name, and there is no such class. Put "__parse": false on the object if it is data.`);
  }

  // A picture or medium from another address: the page doesn't load it
  function pictures(s, path, isSrc) {
    const urls = [...s.matchAll(LOADS)].map((m) => m[1]);
    // A picture's "src" is an address itself
    if (isSrc) { const m = /^\s*((?:https?:)?\/\/\S+)/i.exec(s); if (m) urls.unshift(m[1]); }
    for (const url of urls) {
      if (/^(?:https?:)?\/\/cdn\.amcharts\.com\//i.test(url)) continue;
      say(errors, path, `the chat shows pictures only from cdn.amcharts.com or data: addresses, so ${url.slice(0, 80)} won't show. Leave it out, and give its address in your answer if it matters.`);
      return;
    }
  }

  // The rows "data" gives: inline, or a "#name" ref to them
  function rowsOf(data) {
    if (Array.isArray(data)) return data;
    if (typeof data === "string" && data.startsWith("#") && !data.startsWith("##")) {
      const r = defined.get(data.slice(1));
      if (Array.isArray(r)) return r;
    }
    return null;
  }

  // An object's column settings against its rows
  function fields(v, path, name) {
    const rows = rowsOf(v.properties?.data);
    if (!rows || !rows.some(isObject) || !isObject(v.settings)) return;
    const keys = new Set();
    (function walk(list, depth) {
      for (const row of list.slice(0, 2000)) {
        if (!isObject(row)) continue;
        for (const [k, item] of Object.entries(row)) {
          keys.add(k);
          if (Array.isArray(item) && depth < 20) walk(item, depth + 1);
        }
      }
    })(rows, 0);
    for (const [key, col] of Object.entries(v.settings)) {
      if (!/Field$/.test(key) || typeof col !== "string") continue;
      if (!keys.has(col)) {
        const have = [...keys].filter((k) => k !== "__parse").slice(0, 12).join(", ");
        say(CORE_FIELDS.test(key) ? errors : warnings, `${path}.settings.${key}`, `no row has a "${col}" column, so ${name} ${CORE_FIELDS.test(key) ? "draws nothing" : "doesn't use it"}. The rows have: ${have}.`);
        continue;
      }
      if (NUMBER_FIELDS.test(key)) {
        const text = (t) => typeof t === "string";
        const numeric = (t) => /^\s*[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?\s*$/i.test(t);
        const i = rows.findIndex((row) => isObject(row) && text(row[col]) && !numeric(row[col]));
        const j = rows.findIndex((row) => isObject(row) && text(row[col]));
        if (i !== -1) say(errors, `${path}.settings.${key}`, `the "${col}" column holds numbers, but row ${i} has ${JSON.stringify(rows[i][col])}. Write numbers without quotes, and dates as timestamps in milliseconds (2024-01-01 is 1704067200000).`);
        else if (j !== -1) say(warnings, `${path}.settings.${key}`, `row ${j} has the number ${JSON.stringify(rows[j][col])} as text: write numbers without quotes.`);
      }
    }
  }

  // A string the parser reads: "#name…" must be a ref, "@name…" a built-in
  function checkString(s, path, usable) {
    if (s.startsWith("##") || s.startsWith("@@")) return;
    if (s.startsWith("#")) {
      const name = s.slice(1).split(/[.[]/)[0];
      if (usable === ROOT && !HEX.test(s)) {
        say(errors, path, `"root" is applied before any refs are built, so it can't use "${s}": write the value itself.`);
      } else if (HEX.test(s) && !defined.has(name)) {
        say(errors, path, `"${s}" is read as a ref. A color is {"type": "Color", "value": "${s}"}.`);
      } else if (!defined.has(name)) {
        say(errors, path, `ref "${s}" isn't defined in any "refs". Text that starts with "#" is written "#${s}".`);
      } else if (usable && !usable.has(name)) {
        say(errors, path, `ref "${s}" is defined in the same or a later "refs" group. A ref can use only refs from earlier groups: put "${name}" in a group before this one.`);
      }
    } else if (s.startsWith("@")) {
      const name = s.slice(1).split(/[.[]/)[0];
      if (!AT_REFS.has(name)) say(errors, path, `"${s}" isn't a built-in ref (@root, @colors, @series, @axis, @self), so the chart can't draw. Text that starts with "@" is written "@${s}".`);
    }
  }

  // Any value the parser reads
  function value(v, path, usable) {
    if (typeof v === "string") return checkString(v, path, usable);
    if (Array.isArray(v)) return v.forEach((item, i) => value(item, `${path}[${i}]`, usable));
    if (!isObject(v)) return;
    if (v.__parse === false) return;
    if (v.__parse === true) {
      // A data row the parser reads: only its strings and objects
      for (const [k, item] of Object.entries(v)) if (k !== "__parse" && k !== "type") value(item, `${path}.${k}`, usable);
      return;
    }
    if (typeof v.type === "string") return typed(v, path, usable);
    if (v.type !== undefined) say(errors, path, `"type" must be a class name.`);
    // An axis range in refs: its settings are the axis data item's, and its
    // fills, strokes and graphics are settings objects
    else if (own(v, "__parseLogic")) {
      for (const [k, item] of Object.entries(v)) {
        if (k === "settings") settings(item, `${path}.settings`, null, null, usable);
        else if (["fills", "strokes", "graphics"].includes(k) && isObject(item)) settings(item, `${path}.${k}`, null, null, usable);
        else value(item, `${path}.${k}`, usable);
      }
    }
    // A plain value, e.g. baseInterval: the parser passes it as it is and
    // reads none of its strings. With "settings" in it, its "type" is missing.
    else if (own(v, "settings") || own(v, "properties") || own(v, "children")) say(errors, path, `an object with "settings", "properties" or "children" needs a "type", e.g. {"type": "AxisRendererX", "settings": {…}}.`);
    else plainTypes(v, path);
  }

  // An object with a "type"
  function typed(v, path, usable) {
    const name = v.type;
    if (name === "Color") {
      if (typeof v.value !== "string" && typeof v.value !== "number") say(errors, path, `a Color needs "value", e.g. {"type": "Color", "value": "#e05a47"}.`);
      return;
    }
    if (name === "Percent") {
      if (typeof v.value !== "number") say(errors, path, `a Percent needs a number "value", e.g. {"type": "Percent", "value": 50}.`);
      return;
    }
    // A shape's arguments (north, east…) are plain numbers
    if (name === "GeoRectangle" || name === "GeoCircle") return;
    if (VALUE_TYPES.has(name)) return block(v, path, null, usable);
    if (/^am5\w*\./.test(name)) {
      say(errors, path, `"type": "${name}": write the class name without its namespace, "${name.replace(/^am5\w*\./, "")}".`);
      return;
    }
    const cls = own(index.classes, name) ? index.classes[name] : null;
    if (!cls) {
      const hint = closest(name, Object.keys(index.classes));
      say(errors, path, `unknown type "${name}".${hint ? ` Did you mean "${hint}"?` : ""}`);
      return;
    }
    if (LEFT_OUT.has(cls.module)) say(errors, path, `"${name}" is in a package show_chart doesn't draw (${cls.module}).`);
    packages.add(cls.module);
    // An axis draws nothing without its renderer
    if (/Axis$/.test(name) && cls.settings?.includes("renderer") && !(isObject(v.settings) && own(v.settings, "renderer"))) {
      say(errors, path, `a ${name} needs "renderer" in its "settings": {"type": "AxisRendererX"} on an x axis, {"type": "AxisRendererY"} on a y axis (in a RadarChart, AxisRendererCircular and AxisRendererRadial).`);
    }
    block(v, path, name, usable);
    if (isObject(v.properties) && v.properties.data !== undefined) fields(v, path, name);
  }

  // The keys of an object, typed or a part that already exists (cls may be
  // null). "existing": the object configures a part the chart already has.
  function block(v, path, name, usable, existing) {
    const cls = name && own(index.classes, name) ? index.classes[name] : null;
    for (const key of Object.keys(v)) {
      if (OBJECT_KEYS.has(key)) continue;
      if (key === "data") say(errors, path, `"data" beside "type" is ignored: put the rows in "properties": {"data": […]}.`);
      else if (key === "themes") say(errors, path, `a config holds no "themes": the page applies them.`);
      else if ((key === "root" || key === "plugins") && path === "") continue;
      else if (cls?.settings?.includes(key)) say(errors, path, `"${key}" beside "type" is ignored: put it in "settings".`);
      else say(warnings, path, `"${key}" isn't a key an object takes (type, settings, properties, children, refs, states); the parser ignores it.`);
    }
    if (v.refs !== undefined) refs(v.refs, `${path}.refs`, usable);
    if (v.settings !== undefined) settings(v.settings, `${path}.settings`, cls, name, usable, existing);
    // Applied after the refs are all built, so any ref can be used there
    if (v.properties !== undefined) properties(v.properties, `${path}.properties`, cls, name, null);
    if (v.children !== undefined) {
      if (!Array.isArray(v.children)) say(errors, `${path}.children`, `"children" is an array.`);
      else v.children.forEach((c, i) => {
        // A chart's series and axes in "children" are only placed, not drawn as such
        const t = isObject(c) && typeof c.type === "string" ? c.type : "";
        if (cls?.properties?.series?.kind === "list" && /Series$/.test(t)) say(errors, `${path}.children[${i}]`, `a "${t}" in "children" isn't one of the chart's series, so it draws nothing: put it in "properties": {"series": [ … ]}.`);
        else if (cls?.properties?.xAxes?.kind === "list" && /Axis$/.test(t)) say(errors, `${path}.children[${i}]`, `a "${t}" in "children" isn't one of the chart's axes: put it in "properties": {"xAxes": [ … ]} or {"yAxes": [ … ]}.`);
        // A child given as {"ref": "#name", "index": 0}
        if (isObject(c) && c.type === undefined && c.ref != null) {
          if (typeof c.ref === "string") checkString(c.ref, `${path}.children[${i}].ref`, null);
          else say(errors, `${path}.children[${i}].ref`, `"ref" is a "#name" string.`);
          return;
        }
        value(c, `${path}.children[${i}]`, null);
      });
    }
    if (v.states !== undefined) {
      if (!Array.isArray(v.states)) say(errors, `${path}.states`, `"states" is an array: [{"key": "hover", "settings": {…}}].`);
      else v.states.forEach((s, i) => {
        if (!isObject(s) || typeof s.key !== "string") say(errors, `${path}.states[${i}]`, `a state is {"key": "hover", "settings": {…}}.`);
        else if (s.settings !== undefined) settings(s.settings, `${path}.states[${i}].settings`, cls, name, usable);
      });
    }
  }

  function settings(s, path, cls, name, usable, existing) {
    if (!isObject(s)) { say(errors, path, `"settings" is an object.`); return; }
    for (const [key, v] of Object.entries(s)) {
      const at = `${path}.${key}`;
      if (key === "__proto__") continue;
      if (cls?.settings && !cls.settings.includes(key)) {
        const hint = closest(key, cls.settings);
        if (key === "data") say(errors, path, `"data" in "settings" is ignored: put the rows in "properties": {"data": […]}.`);
        else say(warnings, path, `"${key}" isn't a setting of ${name}; it does nothing.${hint ? ` Did you mean "${hint}"?` : ""}`);
      }
      if (key === "urlField") { say(errors, at, `the chat doesn't follow links from a chart: leave "urlField" out and give the links in your answer.`); continue; }
      if (key === "geoJSON") {
        if (typeof v !== "string") say(errors, at, `"geoJSON" names the map file, e.g. "am5geodata_worldLow".`);
        else if (!own(index.geodata, v)) say(errors, at, `"${v}" isn't a map show_chart can load. These are: ${Object.keys(index.geodata).join(", ")}.`);
        else geodata.add(v);
        continue;
      }
      if ((key === "src" || /html$/i.test(key)) && typeof v === "string") pictures(v, at, key === "src");
      // Gradient stops and animations are lists of plain objects whose values the parser reads
      if ((key === "stops" || key === "animations") && Array.isArray(v)) {
        v.forEach((item, i) => {
          if (isObject(item)) for (const [k, x] of Object.entries(item)) value(x, `${at}[${i}].${k}`, usable);
          else value(item, `${at}[${i}]`, usable);
        });
        continue;
      }
      // A heat rule is a plain object: without "__parse": true the parser leaves its
      // "target" a string and its colors unread, and the chart throws
      if (key === "heatRules" && !(typeof v === "string" && v.startsWith("#"))) {
        if (!Array.isArray(v)) { say(errors, at, `"heatRules" is a list of rules: [{"target": …, "dataField": …, "key": …, "__parse": true}].`); continue; }
        v.forEach((rule, i) => {
          if (typeof rule === "string" && rule.startsWith("#")) value(rule, `${at}[${i}]`, usable);
          else if (!isObject(rule)) say(errors, `${at}[${i}]`, `a heat rule is an object: {"target": …, "dataField": …, "key": …, "__parse": true}.`);
          else if (rule.__parse !== true) say(errors, `${at}[${i}]`, `the parser doesn't read inside a heat rule without "__parse": true, so its "target" stays text and the chart fails: add "__parse": true to the rule.`);
          else value(rule, `${at}[${i}]`, usable);
        });
        continue;
      }
      if (key === "layout" && ["horizontal", "vertical", "grid"].includes(v)) continue;
      if (key === "projection") { say(errors, at, `a projection is named in "projectionName", e.g. "geoNaturalEarth1".`); continue; }
      // In a part that exists, {"settings": {…}} without a type changes the
      // setting's own object (e.g. an axis's renderer) instead of replacing it
      if (existing && isObject(v) && v.type === undefined && v.__parse === undefined && (own(v, "settings") || own(v, "properties") || own(v, "states"))) {
        block(v, at, null, usable, true);
        continue;
      }
      value(v, at, usable);
    }
  }

  function properties(p, path, cls, name, usable) {
    if (!isObject(p)) { say(errors, path, `"properties" is an object.`); return; }
    for (const [key, v] of Object.entries(p)) {
      const at = `${path}.${key}`;
      const part = own(cls?.properties, key) ? cls.properties[key] : undefined;
      if (cls && !part && !cls.settings?.includes(key)) {
        const hint = closest(key, Object.keys(cls.properties));
        say(warnings, path, `"${key}" isn't a part of ${name}; the parser leaves it out.${hint ? ` Did you mean "${hint}"?` : ""}`);
      }
      // A setting named here works only as a block that configures the object
      // the setting already holds (an axis's renderer), or as an axis's
      // "bullet", which the parser sets from here; it makes any other value
      // (heatRules, a number, a new object) a plain property
      else if (cls && !part && key !== "bullet" && !(isObject(v) && v.type === undefined && v.__parse === undefined && (own(v, "settings") || own(v, "properties") || own(v, "states")))) {
        say(warnings, path, `"${key}" is a setting of ${name}: put it in "settings". From "properties" the parser doesn't set it.`);
      }
      if (key === "data") {
        if (typeof v === "string") checkString(v, at, usable);
        else if (!Array.isArray(v)) say(errors, at, `"data" is an array of rows or a "#ref" to one.`);
        else {
          v.forEach((row, i) => { if (typeof row === "string" || (isObject(row) && row.__parse === true)) value(row, `${at}[${i}]`, usable); });
          rowsTypeColumn(v, at);
        }
        continue;
      }
      if (Array.isArray(v) || typeof v === "string" || (isObject(v) && typeof v.type === "string")) { value(v, at, usable); continue; }
      if (isObject(v)) {
        // A part that already exists: a template's settings are its class's
        const of = part?.of || null;
        if (part?.kind === "listTemplate" || part?.kind === "template") {
          const t = v.properties?.template;
          for (const k of Object.keys(v)) if (k !== "properties") say(warnings, at, `configure the parts through "properties": {"template": {"settings": {…}}}.`);
          if (isObject(t)) block(t, `${at}.properties.template`, of, usable, true);
        } else {
          block(v, at, part?.kind === "object" ? of : null, usable, true);
        }
        continue;
      }
      value(v, at, usable);
    }
  }

  function refs(r, path, outer) {
    const groups = Array.isArray(r) ? r : [r];
    if (!Array.isArray(r)) say(warnings, path, `"refs" is an array of groups, one ref per group in the order they use each other. As one object, a ref can't use the others in it.`);
    const usable = new Set(outer || []);
    groups.forEach((g, i) => {
      if (!isObject(g)) { say(errors, `${path}[${i}]`, `each refs group is an object of name: value.`); return; }
      for (const [k, v] of Object.entries(g)) {
        // Rows: the parser reads only a "type" in them (and rows marked "__parse": true)
        if (Array.isArray(v) && v.length && v.every(isObject) && !v.every((row) => isClass(row.type))) {
          rowsTypeColumn(v, `${path}[${i}].${k}`);
          v.forEach((row, j) => { if (row.__parse === true) value(row, `${path}[${i}].${k}[${j}]`, usable); });
          continue;
        }
        value(v, `${path}[${i}].${k}`, usable);
      }
      for (const k of Object.keys(g)) usable.add(k);
    });
    // What the object's own settings and properties can use: every group
    for (const k of usable) outer?.add?.(k);
  }

  // The top level
  if (typeof config.type !== "string") {
    errors.push(`The config needs a top-level "type": the chart (XYChart, PieChart, MapChart, Gantt…) or, for flow and hierarchy charts, the series (Sankey, Treemap…). Wrap the rest in it: {"type": "PieChart", "properties": {"series": […]}}.`);
  } else {
    const top = new Set();
    // Refs at the top are usable in its own settings and properties
    typed(config, "", top);
    const cls = own(index.classes, config.type) ? index.classes[config.type] : null;
    if (cls && !/Chart$|^Gantt$|^Sankey$|^Chord|^ArcDiagram$|^Treemap$|^Sunburst$|^ForceDirected$|^Pack$|^Partition$|^Tree$|^VoronoiTreemap$|^WordCloud$|^Venn$|^Container$/.test(config.type)) {
      say(warnings, "", `"${config.type}" at the top: a chart (XYChart, PieChart, MapChart, Gantt…) or a flow or hierarchy series is expected there.`);
    }
  }
  if (config.root !== undefined && !isObject(config.root)) errors.push(`"root" is {"settings": {…}, "properties": {…}}.`);
  else if (isObject(config.root)) {
    const r = config.root;
    for (const k of Object.keys(r)) if (k !== "settings" && k !== "properties") say(warnings, "root", `"${k}" isn't read: "root" takes "settings" and "properties".`);
    if (r.settings !== undefined) settings(r.settings, "root.settings", null, null, ROOT);
    if (isObject(r.properties)) {
      for (const [k, v] of Object.entries(r.properties)) {
        if (!ROOT_PROPERTIES.includes(k)) say(warnings, "root.properties", `"${k}" isn't set: "root" takes only ${ROOT_PROPERTIES.join(", ")}.`);
        else if (k === "locale") continue;
        // The formatters and interfaceColors exist: {"settings": {…}} changes them
        else if (isObject(v) && v.type === undefined && (own(v, "settings") || own(v, "properties"))) block(v, `root.properties.${k}`, null, ROOT, true);
        else value(v, `root.properties.${k}`, ROOT);
      }
    } else if (r.properties !== undefined) say(errors, "root.properties", `"properties" is an object.`);
  }
  // Plugins are built after the chart; one whose class doesn't load is left out
  if (config.plugins !== undefined) {
    if (!Array.isArray(config.plugins)) errors.push(`"plugins" is an array of plugin objects, e.g. [{"type": "SliceGrouper", "settings": {…}}].`);
    else config.plugins.forEach((p, i) => {
      if (!isObject(p) || typeof p.type !== "string") say(warnings, `plugins[${i}]`, `a plugin is an object with a "type"; the parser leaves this one out.`);
      else typed(p, `plugins[${i}]`, null);
    });
  }

  // A series or axis made in refs but used nowhere isn't on the chart, and the
  // chart throws while it draws
  const used = new Set();
  (function walk(v) {
    if (typeof v === "string") { if (v.startsWith("#") && !v.startsWith("##")) used.add(v.slice(1).split(/[.[]/)[0]); return; }
    if (Array.isArray(v)) return v.forEach(walk);
    if (isObject(v)) for (const item of Object.values(v)) walk(item);
  })(config);
  for (const [name, v] of defined) {
    if (!used.has(name) && isObject(v) && typeof v.type === "string" && /(Series|Axis)$/.test(v.type) && own(index.classes, v.type)) {
      errors.push(`refs: "${name}" is a ${v.type} that nothing uses, so it isn't on the chart. Add "#${name}" to the chart's "properties": ${/Axis$/.test(v.type) ? '{"xAxes": [ … ]} or {"yAxes": [ … ]}' : '{"series": [ … ]}'}.`);
    }
  }

  // A Gantt task belongs to the row whose id it has: a task with no id, or with
  // an id that no row has (a typo), is left off the chart without a word
  const setting = (o, k) => (isObject(o) && isObject(o.settings) && typeof o.settings[k] === "string" ? o.settings[k] : null);
  (function gantts(v) {
    if (Array.isArray(v)) return v.forEach(gantts);
    if (!isObject(v) || v.__parse === false) return;
    const p = v.properties;
    if (v.type === "Gantt" && isObject(p) && isObject(p.yAxis) && isObject(p.series)) {
      const rows = rowsOf(p.yAxis.properties?.data);
      const tasks = rowsOf(p.series.properties?.data);
      const rowKey = setting(p.yAxis, "categoryField") || "id";
      const taskKey = setting(p.series, "categoryYField") || "id";
      if (rows && tasks) {
        const ids = new Set(rows.filter(isObject).map((r) => r[rowKey]));
        const noId = tasks.filter((t) => isObject(t) && t[taskKey] === undefined).length;
        if (noId) errors.push(`Gantt: ${noId === 1 ? "a task has" : `${noId} tasks have`} no "${taskKey}". Each task's "${taskKey}" must match a row's "${rowKey}" in the "yAxis" data.`);
        const lost = tasks.filter((t) => isObject(t) && t[taskKey] !== undefined && !ids.has(t[taskKey])).map((t) => JSON.stringify(t[taskKey]));
        if (lost.length) errors.push(`Gantt: ${lost.length === 1 ? "the task" : "the tasks"} ${lost.slice(0, 5).join(", ")}${lost.length > 5 ? " and more" : ""} ${lost.length === 1 ? "has" : "have"} an "${taskKey}" that no row of the "yAxis" data has. Each task's "${taskKey}" must match a row's "${rowKey}".`);
      }
    }
    for (const item of Object.values(v)) gantts(item);
  })(config);

  const files = new Set();
  for (const p of packages) for (const f of PACKAGE_FILES[p] || []) files.add(f);
  return {
    errors,
    warnings,
    files: FILE_ORDER.filter((f) => files.has(f)),
    geodata: [...geodata].map((g) => index.geodata[g].file),
    chartType: typeof config.type === "string" ? config.type : null,
  };
}
