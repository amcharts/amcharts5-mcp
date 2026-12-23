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
// Root settings the page decides: the parser leaves them out of a config
const PAGE_ROOT_SETTINGS = ["tooltipContainerBounds", "calculateSize", "renderer"];
// What every chart object holds that isn't a list, template or chart object,
// so the parser never sets it from "properties"
const OWN_VALUES = new Set(["events", "states", "adapters", "root", "uid", "enableDispose", "inited", "dataItems", "mainDataItems", "minorDataItems", "series", "isOpen", "allColumnsData"]);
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
// Config text a message repeats, cut short and quoted: a message goes back to the assistant
const cut = (x, n = 60) => { const t = String(x); return t.length > n ? t.slice(0, n) + "…" : t; };
const q = (x, n) => JSON.stringify(cut(x, n));
const shown = (x) => (typeof x === "string" ? q(x) : x === null || typeof x !== "object" ? cut(String(x)) : Array.isArray(x) ? "[a list]" : "{an object}");
// A path made of config keys is config text, so it is quoted ("refs" and
// "Gantt" are the check's own labels)
const where = (p) => (p === "refs" || p === "Gantt" ? p : q(p, 160));
// Own keys only: "constructor" or "toString" is no class or map name
const own = (o, k) => o != null && Object.prototype.hasOwnProperty.call(o, k);
// Settings that name a data column, and those whose column holds numbers
const CORE_FIELDS = /^(valueX|valueY|categoryX|categoryY|value|category|openValueX|openValueY|lowValueX|lowValueY|highValueX|highValueY|sourceId|targetId)Field$/;
const NUMBER_FIELDS = /^(valueX|valueY|value|openValueX|openValueY|lowValueX|lowValueY|highValueX|highValueY)Field$/;
const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
// Keys the parser never reads into: a map's shapes
const OPAQUE_KEYS = new Set(["geoJSON", "geometry"]);
// Addresses a picture or medium in HTML loads from
// (Each pattern that reads config text reads a run of spaces or digits only one
// way, so a long string can't make it backtrack for long.)
const LOADS = /(?:\b(?:src|srcset|poster)\s*=\s*(?:["']\s*)?|url\(\s*(?:["']\s*)?)((?:https?:)?\/\/[^"'\s)>,]+)/gi;
// Text that is a number
const NUMERIC = /^\s*[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[-+]?\d+)?\s*$/i;
// A config is text anyone can send, and the hosted check runs on shared
// machines: its nesting and the check's work are capped. A real chart, even
// one with tens of thousands of rows, stays far below both.
const MAX_DEPTH = 200;
const MAX_VALUES = 1_000_000;
const BUDGET = 3_000_000;
const TOO_BIG = Symbol("too big");

// Names a ref can't step through: private ones and the prototype's
const isPrivateName = (k) => k[0] === "_" || k === "constructor" || k === "prototype";
// The first step of a "#name.a.get('b')" ref, after its name, that reads such
// a name, with the steps split as the parser splits them; or null. A step
// that has get(' or get(" followed by such a name counts, wherever it is in
// the step.
const GETS_PRIVATE = /get\((["'])(?:_|constructor\1\)|prototype\1\))/;
function privateStep(ref) {
  const steps = ref.split(".");
  for (let i = 1; i < steps.length; i++) {
    if (isPrivateName(steps[i]) || GETS_PRIVATE.test(steps[i])) return steps[i];
  }
  return null;
}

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
  const say = (list, path, text) => { if (list.length < 40) list.push(`${path ? where(path) : "(top)"}: ${text}`); };
  // "usable" for "root": it is applied before any refs exist
  const ROOT = new Set();

  if (!isObject(config)) {
    errors.push("The config must be a JSON object with a top-level \"type\", such as {\"type\": \"PieChart\", …}.");
    return { errors, warnings, files: [], geodata: [], chartType: null };
  }
  const tooBig = (why) => ({
    errors: [`The config is too large to check: ${why}. Keep the data to what the chart shows, and the config to the objects it needs.`],
    warnings: [], files: [], geodata: [], chartType: typeof config.type === "string" ? config.type : null,
  });

  // Nesting and size first, without recursion: the walks below recurse
  const stack = [[config, 1]];
  let count = 0;
  while (stack.length) {
    const [v, d] = stack.pop();
    if (d > MAX_DEPTH) return tooBig(`it is nested more than ${MAX_DEPTH} levels deep`);
    for (const item of Object.values(v)) {
      if (++count > MAX_VALUES) return tooBig("it has too many objects, keys or rows");
      if (item !== null && typeof item === "object") stack.push([item, d + 1]);
    }
  }

  // Each step of the walks below spends from one budget
  let work = 0;
  const spend = (n = 1) => { if ((work += n) > BUDGET) throw TOO_BIG; };
  try {
    return check();
  } catch (error) {
    if (error === TOO_BIG) return tooBig("it has too many objects, keys or rows");
    throw error;
  }

  function check() {
  const classNames = Object.keys(index.classes);
  // Whether a class has a setting: its list made a set once
  const settingSets = new Map();
  const hasSetting = (cls, key) => {
    if (!cls?.settings) return false;
    let set = settingSets.get(cls);
    if (!set) settingSets.set(cls, (set = new Set(cls.settings)));
    return set.has(key);
  };
  // Every ref name, with the refs group it is defined in (-1: anywhere above)
  const defined = new Map();
  (function collect(value) {
    spend();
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
  // unless the top row has "__parse": false. It reads a row as an object to
  // build, so "settings", "states", "adapters" and "refs" in it are that
  // object's ("children" holds more rows, as in hierarchy data).
  function rowsTypeColumn(rows, path) {
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (!(isObject(row) || Array.isArray(row)) || row.__parse === false) continue;
      let found = null, key = null;
      (function walk(v) {
        if (found !== null || key !== null) return;
        spend();
        if (Array.isArray(v)) return v.forEach(walk);
        if (!isObject(v) || v.__parse === false) return;
        const asData = v === row && row.__parse === true;
        if (own(v, "type") && !asData && !isClass(v.type)) { found = v.type; return; }
        if (!asData) key = ["settings", "states", "adapters", "refs"].find((k) => own(v, k)) ?? null;
        for (const [k, item] of Object.entries(v)) if (!(k === "type" && typeof item === "string") && !OPAQUE_KEYS.has(k)) walk(item);
      })(row);
      if (found !== null) {
        say(errors, `${path}[${i}]`, `this row has a column named "type" (${shown(found)}), which the parser takes for a class name. Put "__parse": false on each top row, or rename the column.`);
        return;
      }
      if (key !== null) {
        say(errors, `${path}[${i}]`, `this row has a column named "${key}", which the parser reads as an object's ${key}. Put "__parse": false on each top row, or rename the column.`);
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
      spend();
      if (Array.isArray(x)) return x.forEach((item) => walk(item, false));
      if (!isObject(x) || x.__parse === false) return;
      if (own(x, "type") && !top && !(x.__parse === true)) {
        if (!isClass(x.type)) { found = x.type; return; }
        if (own(index.classes, x.type)) packages.add(index.classes[x.type].module);
      }
      for (const [k, item] of Object.entries(x)) if (k !== "type" && !OPAQUE_KEYS.has(k)) walk(item, false);
    })(v, true);
    if (found !== null) say(errors, path, `a "type" inside this object (${shown(found)}) is read as a class name, and there is no such class. Put "__parse": false on the object if it is data.`);
  }

  // A picture or medium from another address: the page doesn't load it
  function pictures(s, path, isSrc) {
    const urls = [...s.matchAll(LOADS)].map((m) => m[1]);
    // A picture's "src" is an address itself
    if (isSrc) { const m = /^\s*((?:https?:)?\/\/\S+)/i.exec(s); if (m) urls.unshift(m[1]); }
    for (const url of urls) {
      if (/^(?:https?:)?\/\/cdn\.amcharts\.com\//i.test(url)) continue;
      say(errors, path, `the chat shows pictures only from cdn.amcharts.com or data: addresses, so ${q(url, 80)} won't show. Leave it out, and give its address in your answer if it matters.`);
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

  // Rows are often shared through a ref by many series: what is learnt from
  // them is kept, so each row is read once
  const rowFacts = new Map();
  function factsOf(rows) {
    if (rowFacts.has(rows)) return rowFacts.get(rows);
    const keys = new Set();
    (function walk(list, depth) {
      for (let r = 0; r < list.length && r < 2000; r++) {
        const row = list[r];
        spend();
        if (!isObject(row)) continue;
        for (const [k, item] of Object.entries(row)) {
          spend();
          keys.add(k);
          if (Array.isArray(item) && depth < 20) walk(item, depth + 1);
        }
      }
    })(rows, 0);
    const facts = { keys, text: new Map() };
    rowFacts.set(rows, facts);
    return facts;
  }
  // The first row whose column holds text, and the first whose text isn't a number
  function textIn(rows, col) {
    const facts = factsOf(rows);
    if (facts.text.has(col)) return facts.text.get(col);
    let text = -1, notNumber = -1;
    for (let r = 0; r < rows.length && notNumber === -1; r++) {
      spend();
      const row = rows[r];
      if (!isObject(row) || typeof row[col] !== "string") continue;
      if (text === -1) text = r;
      if (!NUMERIC.test(row[col])) notNumber = r;
    }
    const found = { text, notNumber };
    facts.text.set(col, found);
    return found;
  }

  // An object's column settings against its rows
  function fields(v, path, name) {
    const rows = rowsOf(v.properties?.data);
    if (!rows || !isObject(v.settings)) return;
    const { keys } = factsOf(rows);
    if (!keys.size) return;
    for (const [key, col] of Object.entries(v.settings)) {
      spend();
      if (!/Field$/.test(key) || typeof col !== "string") continue;
      if (!keys.has(col)) {
        const list = CORE_FIELDS.test(key) ? errors : warnings;
        if (list.length >= 40) continue;
        const have = [];
        for (const k of keys) { if (k !== "__parse") have.push(k); if (have.length === 12) break; }
        say(list, `${path}.settings.${key}`, `no row has a ${q(col)} column, so ${name} ${CORE_FIELDS.test(key) ? "draws nothing" : "doesn't use it"}. The rows have: ${have.map((k) => q(k, 30)).join(", ")}.`);
        continue;
      }
      if (NUMBER_FIELDS.test(key)) {
        const { text: j, notNumber: i } = textIn(rows, col);
        if (i !== -1) say(errors, `${path}.settings.${key}`, `the ${q(col)} column holds numbers, but row ${i} has ${shown(rows[i][col])}. Write numbers without quotes, and dates as timestamps in milliseconds (2024-01-01 is 1704067200000).`);
        else if (j !== -1) say(warnings, `${path}.settings.${key}`, `row ${j} has the number ${shown(rows[j][col])} as text: write numbers without quotes.`);
      }
    }
  }

  // A string the parser reads: "#name…" must be a ref, "@name…" a built-in
  function checkString(s, path, usable) {
    if (s.startsWith("##") || s.startsWith("@@")) return;
    if (s.startsWith("#")) {
      const name = s.slice(1).split(/[.[]/)[0];
      if (usable === ROOT && !HEX.test(s)) {
        say(errors, path, `"root" is applied before any refs are built, so it can't use ${q(s)}: write the value itself.`);
      } else if (HEX.test(s) && !defined.has(name)) {
        say(errors, path, `"${s}" is read as a ref. A color is {"type": "Color", "value": "${s}"}.`);
      } else if (!defined.has(name)) {
        say(errors, path, `ref ${q(s)} isn't defined in any "refs". Text that starts with "#" is written ${q("#" + s)}.`);
      } else if (usable && !usable.has(name)) {
        say(errors, path, `ref ${q(s)} is defined in the same or a later "refs" group. A ref can use only refs from earlier groups: put ${q(name)} in a group before this one.`);
      }
    } else if (s.startsWith("@")) {
      const name = s.slice(1).split(/[.[]/)[0];
      if (!AT_REFS.has(name)) say(errors, path, `${q(s)} isn't a built-in ref (@root, @colors, @series, @axis, @self), so the chart can't draw. Text that starts with "@" is written ${q("@" + s)}.`);
    }
  }

  // Any value the parser reads
  function value(v, path, usable) {
    spend();
    if (typeof v === "string") return checkString(v, path, usable);
    if (Array.isArray(v)) return v.forEach((item, i) => value(item, `${path}[${i}]`, usable));
    if (!isObject(v)) return;
    if (v.__parse === false) return;
    if (v.__parse === true) {
      // An object the parser reads key by key, "type" too
      for (const [k, item] of Object.entries(v)) if (k !== "__parse") value(item, `${path}.${k}`, usable);
      return;
    }
    if (typeof v.type === "string") return typed(v, path, usable);
    if (v.type !== undefined) say(errors, path, `"type" must be a class name.`);
    else if (own(v, "__parseLogic")) axisRange(v, path, usable);
    // A plain value, e.g. baseInterval: the parser passes it as it is and
    // reads none of its strings. With "settings" in it, its "type" is missing.
    else if (own(v, "settings") || own(v, "properties") || own(v, "children")) say(errors, path, `an object with "settings", "properties" or "children" needs a "type", e.g. {"type": "AxisRendererX", "settings": {…}}.`);
    // The parser builds the refs, states and adapters of any object it reads
    else if (own(v, "refs") || own(v, "states") || own(v, "adapters")) say(errors, path, `an object with "refs", "states" or "adapters" is one the parser builds, so it needs a "type". If it is data, add "__parse": false to it.`);
    else plainTypes(v, path);
  }

  // An axis range in refs: its settings are the axis data item's, and its
  // fills, strokes, graphics and columns (a line series' range has fills and
  // strokes, a column series' columns) are settings objects that the parser
  // reads key by key, so their lists hold values ("stops" isn't a gradient's there).
  // The parser reads them whatever "__parse" says.
  const isAxisRange = (v) => isObject(v) && ["axisRange", "seriesAxisRange"].includes(String(v.__parseLogic));
  function axisRange(v, path, usable) {
    for (const [k, item] of Object.entries(v)) {
      if (k === "__parse") continue;
      if (k === "settings") settings(item, `${path}.settings`, null, null, usable);
      else if (["fills", "strokes", "graphics", "columns"].includes(k) && isObject(item)) settings(item, `${path}.${k}`, null, null, usable, false, true);
      else value(item, `${path}.${k}`, usable);
    }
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
      say(errors, path, `"type": ${q(name)}: write the class name without its namespace, ${q(name.replace(/^am5\w*\./, ""))}.`);
      return;
    }
    const cls = own(index.classes, name) ? index.classes[name] : null;
    if (!cls) {
      const hint = errors.length < 40 ? closest(name, classNames) : null;
      say(errors, path, `unknown type ${q(name)}.${hint ? ` Did you mean "${hint}"?` : ""}`);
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
      spend();
      if (OBJECT_KEYS.has(key)) continue;
      if (key === "data") say(errors, path, `"data" beside "type" is ignored: put the rows in "properties": {"data": […]}.`);
      else if (key === "themes") say(errors, path, `a config holds no "themes": the page applies them.`);
      else if ((key === "root" || key === "plugins") && path === "") continue;
      else if (hasSetting(cls, key)) say(errors, path, `${q(key)} beside "type" is ignored: put it in "settings".`);
      else if (key === "adapters") say(errors, path, `"adapters" need functions, which a config can't hold: leave them out.`);
      else say(warnings, path, `${q(key)} isn't a key an object takes (type, settings, properties, children, refs, states); the parser ignores it.`);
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
        if (cls?.properties?.series?.kind === "list" && /Series$/.test(t)) say(errors, `${path}.children[${i}]`, `a ${q(t)} in "children" isn't one of the chart's series, so it draws nothing: put it in "properties": {"series": [ … ]}.`);
        else if (cls?.properties?.xAxes?.kind === "list" && /Axis$/.test(t)) say(errors, `${path}.children[${i}]`, `a ${q(t)} in "children" isn't one of the chart's axes: put it in "properties": {"xAxes": [ … ]} or {"yAxes": [ … ]}.`);
        // The parser builds every child, whatever "__parse" says
        if (isObject(c) && own(c, "__parse")) {
          say(errors, `${path}.children[${i}]`, `"__parse" doesn't apply in "children": the parser builds every child as an object. Leave "__parse" out.`);
          return;
        }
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

  function settings(s, path, cls, name, usable, existing, keyByKey) {
    if (!isObject(s)) { say(errors, path, `"settings" is an object.`); return; }
    for (const [key, v] of Object.entries(s)) {
      spend();
      const at = `${path}.${key}`;
      if (key === "__proto__") continue;
      if (cls?.settings && !hasSetting(cls, key)) {
        const hint = key !== "data" && warnings.length < 40 ? closest(key, cls.settings) : null;
        if (key === "data") say(errors, path, `"data" in "settings" is ignored: put the rows in "properties": {"data": […]}.`);
        else say(warnings, path, `${q(key)} isn't a setting of ${name}; it does nothing.${hint ? ` Did you mean "${hint}"?` : ""}`);
      }
      if (key === "urlField") { say(errors, at, `the chat doesn't follow links from a chart: leave "urlField" out and give the links in your answer.`); continue; }
      if (key === "geoJSON") {
        if (typeof v !== "string") say(errors, at, `"geoJSON" names the map file, e.g. "am5geodata_worldLow".`);
        else if (!own(index.geodata, v)) say(errors, at, `${q(v)} isn't a map show_chart can load. These are: ${Object.keys(index.geodata).join(", ")}.`);
        else geodata.add(v);
        continue;
      }
      if ((key === "src" || /html$/i.test(key)) && typeof v === "string") pictures(v, at, key === "src");
      // Gradient stops and animations are lists of plain objects whose values the parser reads
      if ((key === "stops" || key === "animations") && Array.isArray(v) && !keyByKey) {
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
      // setting's own object (e.g. an axis's renderer) instead of replacing it.
      // The parser does that whatever "__parse" says.
      if (existing && isObject(v) && v.type === undefined && (own(v, "settings") || own(v, "properties") || own(v, "states") || own(v, "adapters"))) {
        if (own(v, "__parse")) { say(errors, at, `"__parse" doesn't apply here: the parser changes the part this block names whatever "__parse" says. Leave "__parse" out.`); continue; }
        block(v, at, null, usable, true);
        continue;
      }
      value(v, at, usable);
    }
  }

  function properties(p, path, cls, name, usable) {
    if (!isObject(p)) { say(errors, path, `"properties" is an object.`); return; }
    for (const [key, v] of Object.entries(p)) {
      spend();
      const at = `${path}.${key}`;
      const part = own(cls?.properties, key) ? cls.properties[key] : undefined;
      if (part?.kind === "value" && OWN_VALUES.has(key)) {
        say(warnings, path, `${q(key)} isn't set from "properties": a config configures only an object's lists, templates and chart objects, not its methods, events or own values.`);
        continue;
      }
      if (cls && !part && !hasSetting(cls, key)) {
        const hint = warnings.length < 40 ? closest(key, Object.keys(cls.properties)) : null;
        say(warnings, path, `${q(key)} isn't a part of ${name}, so it does nothing.${hint ? ` Did you mean "${hint}"?` : ""}`);
      }
      // A setting named here works only as a block that configures the object
      // the setting already holds (an axis's renderer), or as an axis's
      // "bullet", which the parser sets from here; it makes any other value
      // (heatRules, a number, a new object) a plain property
      else if (cls && !part && key !== "bullet" && !(isObject(v) && v.type === undefined && v.__parse === undefined && (own(v, "settings") || own(v, "properties") || own(v, "states") || own(v, "adapters")))) {
        say(warnings, path, `${q(key)} is a setting of ${name}: put it in "settings". From "properties" the parser doesn't set it.`);
      }
      if (key === "data") {
        if (typeof v === "string") checkString(v, at, usable);
        else if (!Array.isArray(v)) say(errors, at, `"data" is an array of rows or a "#ref" to one.`);
        else {
          v.forEach((row, i) => { if (typeof row === "string" || Array.isArray(row) || (isObject(row) && row.__parse === true)) value(row, `${at}[${i}]`, usable); });
          rowsTypeColumn(v, at);
        }
        continue;
      }
      // With "__parse" the parser reads it as a value, whatever it names
      if (Array.isArray(v) || typeof v === "string" || (isObject(v) && (typeof v.type === "string" || own(v, "__parse")))) { value(v, at, usable); continue; }
      if (isObject(v)) {
        // A part that already exists: a template's settings are its class's
        const of = part?.of || null;
        if (part?.kind === "listTemplate" || part?.kind === "template") {
          const t = v.properties?.template;
          const stray = [...Object.keys(v).filter((k) => k !== "properties"), ...(isObject(v.properties) ? Object.keys(v.properties).filter((k) => k !== "template").map((k) => `properties.${k}`) : [])];
          if (stray.length) say(errors, at, `configure the parts only through "properties": {"template": {"settings": {…}}}; leave out ${stray.slice(0, 5).map((k) => q(k, 40)).join(", ")}.`);
          // A template's settings are set as they are: a block there changes no part
          if (isObject(t)) block(t, `${at}.properties.template`, of, usable, false);
          else if (t !== undefined) value(t, `${at}.properties.template`, usable);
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
    spend(outer?.size || 0);
    const usable = new Set(outer || []);
    groups.forEach((g, i) => {
      spend();
      if (!isObject(g)) { say(errors, `${path}[${i}]`, `each refs group is an object of name: value.`); return; }
      for (const [k, v] of Object.entries(g)) {
        if (isAxisRange(v)) { axisRange(v, `${path}[${i}].${k}`, usable); continue; }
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
    if (outer?.add) { spend(usable.size); for (const k of usable) outer.add(k); }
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
      say(warnings, "", `${q(config.type)} at the top: a chart (XYChart, PieChart, MapChart, Gantt…) or a flow or hierarchy series is expected there.`);
    }
  }
  if (config.root !== undefined && !isObject(config.root)) errors.push(`"root" is {"settings": {…}, "properties": {…}}.`);
  else if (isObject(config.root)) {
    const r = config.root;
    for (const k of Object.keys(r)) if (k !== "settings" && k !== "properties") say(warnings, "root", `${q(k)} isn't read: "root" takes "settings" and "properties".`);
    if (isObject(r.settings)) {
      for (const k of PAGE_ROOT_SETTINGS) if (own(r.settings, k)) say(warnings, "root.settings", `${q(k)} isn't set: the page decides it, so the parser leaves it out of a config.`);
      if (own(r.settings, "sanitizeHTML") && r.settings.sanitizeHTML !== true) say(warnings, "root.settings", `"sanitizeHTML" is set only as true: a config can't turn HTML sanitizing off.`);
    }
    if (r.settings !== undefined) settings(r.settings, "root.settings", null, null, ROOT);
    if (isObject(r.properties)) {
      for (const [k, v] of Object.entries(r.properties)) {
        if (!ROOT_PROPERTIES.includes(k)) say(warnings, "root.properties", `${q(k)} isn't set: "root" takes only ${ROOT_PROPERTIES.join(", ")}.`);
        else if (k === "locale") continue;
        // The formatters and interfaceColors exist: the parser changes them
        // with any object given here, whatever "__parse" says
        else if (isObject(v) && own(v, "__parse")) say(errors, `root.properties.${k}`, `"__parse" doesn't apply here: the parser changes the root's ${k} with this object whatever "__parse" says. Leave "__parse" out.`);
        else if (isObject(v) && v.type === undefined) block(v, `root.properties.${k}`, null, ROOT, true);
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
  const at = [];
  (function walk(v) {
    spend();
    if (typeof v === "string") {
      if (v.startsWith("#") && !v.startsWith("##")) used.add(v.slice(1).split(/[.[]/)[0]);
      // Every such string, wherever it is: a ref steps only through public names
      if ((v[0] === "#" || v[0] === "@") && v[1] !== v[0]) {
        const step = privateStep(v);
        if (step !== null) say(errors, at.join(""), `${q(v, 80)} steps into ${q(step, 40)}: a ref may step only through public names, not ones that start with "_" or are "constructor" or "prototype".`);
      }
      return;
    }
    if (Array.isArray(v)) return v.forEach((item, i) => { at.push(`[${i}]`); walk(item); at.pop(); });
    if (isObject(v)) for (const [k, item] of Object.entries(v)) { at.push(`.${k}`); walk(item); at.pop(); }
  })(config);
  for (const [name, v] of defined) {
    if (!used.has(name) && isObject(v) && typeof v.type === "string" && /(Series|Axis)$/.test(v.type) && own(index.classes, v.type)) {
      say(errors, "refs", `${q(name)} is a ${v.type} that nothing uses, so it isn't on the chart. Add ${q("#" + name)} to the chart's "properties": ${/Axis$/.test(v.type) ? '{"xAxes": [ … ]} or {"yAxes": [ … ]}' : '{"series": [ … ]}'}.`);
    }
  }

  // A Gantt task belongs to the row whose id it has: a task with no id, or with
  // an id that no row has (a typo), is left off the chart without a word
  const setting = (o, k) => (isObject(o) && isObject(o.settings) && typeof o.settings[k] === "string" ? o.settings[k] : null);
  (function gantts(v) {
    spend();
    if (Array.isArray(v)) return v.forEach(gantts);
    if (!isObject(v) || v.__parse === false) return;
    const p = v.properties;
    if (v.type === "Gantt" && isObject(p) && isObject(p.yAxis) && isObject(p.series)) {
      const rows = rowsOf(p.yAxis.properties?.data);
      const tasks = rowsOf(p.series.properties?.data);
      const rowKey = setting(p.yAxis, "categoryField") || "id";
      const taskKey = setting(p.series, "categoryYField") || "id";
      if (rows && tasks) {
        spend(rows.length + tasks.length);
        const ids = new Set(rows.filter(isObject).map((r) => r[rowKey]));
        const noId = tasks.filter((t) => isObject(t) && t[taskKey] === undefined).length;
        if (noId) say(errors, "Gantt", `${noId === 1 ? "a task has" : `${noId} tasks have`} no ${q(taskKey)}. Each task's ${q(taskKey)} must match a row's ${q(rowKey)} in the "yAxis" data.`);
        const lost = tasks.filter((t) => isObject(t) && t[taskKey] !== undefined && !ids.has(t[taskKey]));
        if (lost.length) say(errors, "Gantt", `${lost.length === 1 ? "the task" : "the tasks"} ${lost.slice(0, 5).map((t) => shown(t[taskKey])).join(", ")}${lost.length > 5 ? " and more" : ""} ${lost.length === 1 ? "has" : "have"} an ${q(taskKey)} that no row of the "yAxis" data has. Each task's ${q(taskKey)} must match a row's ${q(rowKey)}.`);
      }
    }
    for (const item of Object.values(v)) gantts(item);
  })(config);

  // An XY series' own tooltip opens only with a cursor, or over the series
  // when it, or its columns, strokes or fills template, has tooltipText or
  // tooltipHTML. A bullet's tooltipText opens a plain tooltip with the
  // bullet's own text, not the series' one
  if (config.type === "XYChart" && !(isObject(config.settings) && config.settings.cursor != null)) {
    const hasTip = (s) => isObject(s) && (s.tooltipText != null || s.tooltipHTML != null);
    (function tips(v) {
      spend();
      if (Array.isArray(v)) return v.forEach(tips);
      if (!isObject(v) || v.__parse === false) return;
      const tip = isObject(v.settings) ? v.settings.tooltip : undefined;
      if (typeof v.type === "string" && /Series$/.test(v.type) && index.classes[v.type]?.module === "xy" &&
        isObject(tip) && isObject(tip.settings) && (tip.settings.labelText != null || tip.settings.labelHTML != null)) {
        const p = isObject(v.properties) ? v.properties : {};
        // A list or template given as a ref ("#tpl") isn't looked into: it may have the text
        const templateTip = (part) => {
          if (p[part] === undefined) return false;
          if (!isObject(p[part])) return true;
          const t = isObject(p[part].properties) ? p[part].properties.template : undefined;
          return t !== undefined && (!isObject(t) || hasTip(t.settings));
        };
        if (!hasTip(v.settings) && !["columns", "strokes", "fills"].some(templateTip)) {
          const name = typeof v.settings.name === "string" ? ` ${q(v.settings.name, 40)}` : "";
          const columns = index.classes[v.type]?.properties?.columns?.kind === "listTemplate" ? `, or "tooltipText" to the settings of its columns' template` : "";
          say(warnings, "XYChart", `the tooltip of the ${v.type}${name} never opens: add "cursor": {"type": "XYCursor"} to the chart's "settings"${columns}.`);
        }
      }
      for (const item of Object.values(v)) tips(item);
    })(config);
  }

  const files = new Set();
  for (const p of packages) for (const f of PACKAGE_FILES[p] || []) files.add(f);
  return {
    errors: errors.map((e) => cut(e, 1000)),
    warnings: warnings.map((w) => cut(w, 1000)),
    files: FILE_ORDER.filter((f) => files.has(f)),
    geodata: [...geodata].map((g) => index.geodata[g].file),
    chartType: typeof config.type === "string" ? config.type : null,
  };
  }
}
