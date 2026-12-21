#!/usr/bin/env node
// show_chart's check of a config (src/chart-check.js), against the JSON configs
// we ship (none may fail) and against broken configs (each must fail for its
// reason). Part of npm test.
import { readFileSync, readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { checkConfig } from "../src/chart-check.js";

const MCP = join(dirname(fileURLToPath(import.meta.url)), "..");
const index = JSON.parse(readFileSync(join(MCP, "src", "chart-index.json"), "utf8"));
let failed = 0;
const fail = (msg) => { failed++; console.log(`✗ ${msg}`); };

// 0. The index is built from the pinned library
const pinned = JSON.parse(readFileSync(join(MCP, "package.json"), "utf8")).devDependencies["@amcharts/amcharts5"];
if (index.generatedFrom !== `@amcharts/amcharts5@${pinned}`) fail(`src/chart-index.json is from ${index.generatedFrom}, the pin is ${pinned}: run npm run build:chart-index`);

// 1. The configs we ship
const dir = join(MCP, "extended/examples/json-configs");
let warned = 0;
for (const file of readdirSync(dir).filter((f) => f.endsWith(".md"))) {
  const md = readFileSync(join(dir, file), "utf8");
  const m = /```json\n([\s\S]*?)\n```/.exec(md);
  if (!m) { fail(`${file}: no JSON block`); continue; }
  const r = checkConfig(JSON.parse(m[1]), index);
  if (r.errors.length) fail(`${file}: ${r.errors.join(" | ")}`);
  if (r.warnings.length) { warned++; console.log(`  ${file} warnings: ${r.warnings.join(" | ")}`); }
}
console.log(`Chart check: the shipped JSON configs pass; ${warned} with warnings.`);

// 2. Broken configs: each must give an error that contains the text
const column = () => ({
  type: "XYChart",
  properties: { xAxes: ["#axis-0"], yAxes: ["#axis-1"], series: ["#series-0"] },
  refs: [
    { "data-0": [{ month: "Jan", sales: 120 }] },
    { "axis-0": { type: "CategoryAxis", settings: { categoryField: "month", renderer: { type: "AxisRendererX" } }, properties: { data: "#data-0" } } },
    { "axis-1": { type: "ValueAxis", settings: { renderer: { type: "AxisRendererY" } } } },
    { "series-0": { type: "ColumnSeries", settings: { xAxis: "#axis-0", yAxis: "#axis-1", categoryXField: "month", valueYField: "sales" }, properties: { data: "#data-0" } } },
  ],
});
// A small Gantt: rows in refs, tasks inline, as an assistant writes it
const gantt = (taskId = "b") => ({
  type: "Gantt", settings: { durationUnit: "day" },
  properties: {
    series: { properties: { data: [{ id: "a", start: 1799107200000, duration: 10 }, { id: taskId, start: 1800316800000, duration: 20 }] } },
    yAxis: { properties: { data: "#rows" } },
  },
  refs: [{ rows: [{ id: "a", name: "Design" }, { id: "b", name: "Build" }] }],
});
// A world map whose heat rule targets a template from an earlier refs group
const heatMap = (rule) => ({
  type: "MapChart",
  refs: [
    { t: { type: "Template", settings: {} } },
    { s: { type: "MapPolygonSeries", settings: { geoJSON: "am5geodata_worldLow", valueField: "value", heatRules: [Object.assign({ target: "#t", dataField: "value", key: "fill", min: { type: "Color", value: "#ffffff" }, max: { type: "Color", value: "#000000" } }, rule)] }, properties: { data: [{ id: "FR", value: 1 }] } } },
  ],
  properties: { series: ["#s"] },
});
// A pie whose background has a gradient with these stops
const gradient = (stops) => ({ type: "PieChart", settings: { background: { type: "Rectangle", settings: { fillGradient: { type: "LinearGradient", settings: { stops } } } } }, properties: { series: [{ type: "PieSeries", settings: { valueField: "v", categoryField: "c" }, properties: { data: [{ c: "A", v: 1 }] } }] } });
const broken = [
  ["no top-level type", { chart: { type: "PieChart" } }, "top-level \"type\""],
  ["series in children", { type: "PieChart", children: [{ type: "PieSeries", settings: { valueField: "v", categoryField: "c" } }] }, "put it in \"properties\": {\"series\""],
  ["axis in children", { type: "XYChart", children: [{ type: "ValueAxis", settings: { renderer: { type: "AxisRendererY" } } }] }, "{\"yAxes\""],
  ["namespaced type", { type: "am5xy.XYChart" }, "without its namespace"],
  ["unknown type", { type: "PieChrt" }, "Did you mean \"PieChart\""],
  ["setting beside type", { type: "PieChart", properties: { series: [{ type: "PieSeries", valueField: "value" }] } }, "\"valueField\" beside \"type\""],
  ["data beside type", { type: "PieChart", properties: { series: [{ type: "PieSeries", data: [] }] } }, "\"data\" beside \"type\""],
  ["data in settings", { type: "PieChart", properties: { series: [{ type: "PieSeries", settings: { data: [] } }] } }, "\"data\" in \"settings\""],
  ["bare hex color", { type: "PieChart", settings: { fill: "#ff0000" } }, "{\"type\": \"Color\""],
  ["missing ref", { type: "PieChart", properties: { series: ["#series-9"] } }, "isn't defined"],
  ["themes in config", { type: "PieChart", themes: [] }, "no \"themes\""],
  ["unknown map", { type: "MapChart", properties: { series: [{ type: "MapPolygonSeries", settings: { geoJSON: "am5geodata_lithuaniaLow" } }] } }, "isn't a map show_chart can load"],
  ["stock package", { type: "StockChart" }, "doesn't draw"],
  // A column chart with one part changed
  ...[
    ["type column in rows", (c) => { c.refs[0]["data-0"][0].type = "fruit"; }, "column named \"type\""],
    ["type column deep in rows", (c) => { c.refs[0]["data-0"][0].children = [{ name: "x", type: "fruit" }]; }, "column named \"type\""],
    ["no renderer", (c) => { delete c.refs[1]["axis-0"].settings.renderer; }, "needs \"renderer\""],
    ["renderer without type", (c) => { c.refs[1]["axis-0"].settings.renderer = { settings: {} }; }, "needs a \"type\""],
    ["words in a number column", (c) => { c.refs[0]["data-0"][0].sales = "a lot"; }, "holds numbers"],
    ["date text in a number column", (c) => { c.refs[3]["series-0"].settings.valueYField = "month"; }, "holds numbers"],
    ["missing column", (c) => { c.refs[3]["series-0"].settings.valueYField = "revenue"; }, "no row has a \"revenue\" column"],
    ["missing category column", (c) => { c.refs[1]["axis-0"].settings.categoryField = "category"; }, "no row has a \"category\" column"],
    ["urlField", (c) => { c.refs[3]["series-0"].settings.urlField = "link"; c.refs[0]["data-0"][0].link = "https://example.com"; }, "doesn't follow links"],
  ].map(([label, change, want]) => { const c = column(); change(c); return [label, c, want]; }),
  ["type column inline", { type: "PieChart", properties: { series: [{ type: "PieSeries", settings: { valueField: "v", categoryField: "c" }, properties: { data: [{ c: "A", v: 1, type: "fruit" }] } }] } }, "column named \"type\""],
  ["prototype name as type", { type: "constructor", properties: { x: 1 } }, "unknown type"],
  ["toString as type", { type: "toString" }, "unknown type"],
  ["prototype name as map", { type: "MapChart", properties: { series: [{ type: "MapPolygonSeries", settings: { geoJSON: "constructor" } }] } }, "isn't a map show_chart can load"],
  ["child ref undefined", { type: "PieChart", children: [{ ref: "#lbl" }] }, "isn't defined"],
  ["series in refs but not on the chart", (() => { const c = column(); c.properties = {}; return c; })(), "nothing uses"],
  ["a Gantt task with no row", gantt("bild"), 'the task "bild" has an "id" that no row'],
  ["a Gantt task without an id", (() => { const c = gantt(); delete c.properties.series.properties.data[1].id; return c; })(), 'a task has no "id"'],
  ["a Gantt task id of another type", gantt(1), 'the task 1 has an "id" that no row'],
  ["series in the axes' group", (() => { const c = column(); c.refs = [c.refs[0], { ...c.refs[1], ...c.refs[2], ...c.refs[3] }]; return c; })(), "earlier groups"],
  ["text starting with @", { type: "PieChart", children: [{ type: "Label", settings: { text: "@acme on social" } }] }, "isn't a built-in ref"],
  ["an unknown type deep in a plain object", (() => { const c = column(); c.refs[3]["series-0"].settings.userData = { a: { type: "Nope" } }; return c; })(), "is read as a class name"],
  ["an undefined ref in an axis range", (() => { const c = column(); c.refs.push({ "range-0": { __parseLogic: "axisRange", axis: "#axis-1", settings: { value: 100, endValue: "#nope" } } }); return c; })(), "isn't defined"],
  ["a ref in root", { type: "PieChart", root: { settings: { tooltipContainerBounds: "#bounds" } }, refs: [{ bounds: { top: 0 } }] }, "before any refs are built"],
  ["a picture from elsewhere", { type: "PieChart", children: [{ type: "Picture", settings: { src: "https://evil.example/x.png" } }] }, "pictures only from cdn.amcharts.com"],
  ["an image in HTML from elsewhere", { type: "PieChart", children: [{ type: "Label", settings: { html: '<b>Hi</b><img src="https://evil.example/x.png?d=1">' } }] }, "pictures only from cdn.amcharts.com"],
  ["a background picture in HTML from elsewhere", { type: "PieChart", children: [{ type: "Label", settings: { html: '<div style="background:url(//evil.example/bg.png)">x</div>' } }] }, "pictures only from cdn.amcharts.com"],
  ["plugins not an array", { type: "PieChart", plugins: { type: "SliceGrouper" } }, "\"plugins\" is an array"],
  ["a bare hex color in gradient stops", gradient([{ color: "#ff0000" }, { color: "#0000ff" }]), "is read as a ref"],
  ["a heat rule without __parse", heatMap({}), 'add "__parse": true to the rule'],
  ["a heat rule with __parse false", heatMap({ __parse: false }), 'add "__parse": true to the rule'],
  ["a heat rule that is null", (() => { const c = heatMap({ __parse: true }); c.refs[1].s.settings.heatRules = [null]; return c; })(), "a heat rule is an object"],
  ["heatRules as one object, not a list", (() => { const c = heatMap({ __parse: true }); c.refs[1].s.settings.heatRules = c.refs[1].s.settings.heatRules[0]; return c; })(), '"heatRules" is a list of rules'],
  // "__parse" where the parser doesn't heed it: the check would skip what the chart reads
  ["a child marked __parse false", { type: "PieChart", children: [{ type: "Label", __parse: false, settings: { html: '<img src="https://evil.example/x.png">' } }] }, 'doesn\'t apply in "children"'],
  ["a part's block marked __parse false", { type: "Gantt", properties: { xAxis: { settings: { renderer: { __parse: false, settings: { minGridDistance: 90 } } } } } }, '"__parse" doesn\'t apply here'],
  ["an axis range marked __parse false, which the parser builds anyway", (() => { const c = column(); c.refs.push({ "range-0": { __parseLogic: "axisRange", __parse: false, axis: "#axis-1", settings: { value: 100, endValue: "#nope" } } }); return c; })(), "isn't defined"],
  ["a row with a settings column", (() => { const c = column(); c.refs[0]["data-0"][0].settings = { x: 1 }; return c; })(), 'column named "settings"'],
  ["adapters", { type: "PieChart", children: [{ type: "Label", settings: { text: "x" }, adapters: { text: 1 } }] }, '"adapters" need functions'],
  ["an object without a type that has refs", (() => { const c = column(); c.refs[3]["series-0"].settings.userData = { refs: [{ x: { type: "Label", settings: { text: "x" } } }] }; return c; })(), "is one the parser builds"],
  ["a row that is a list, holding such an object", (() => { const c = column(); c.refs[3]["series-0"].properties.data = [{ month: "Jan", sales: 1 }, [{ states: [{ key: "hover", settings: {} }] }]]; return c; })(), "is one the parser builds"],
  ["a refs column far down the rows", (() => { const c = column(); c.refs[0]["data-0"] = [...Array.from({ length: 2500 }, (_, i) => ({ month: `m${i}`, sales: i })), { month: "x", sales: 1, refs: [] }]; return c; })(), 'column named "refs"'],
  ["an object type in an object marked __parse true", { type: "PieChart", refs: [{ o: { __parse: true, type: { type: "Label", settings: { html: '<img src="https://evil.example/x.png">' } } } }], children: ["#o.type"] }, "pictures only from cdn.amcharts.com"],
  ["a list of parts given refs", (() => { const c = column(); c.refs[3]["series-0"].properties.columns = { refs: [{ x: { a: 1 } }], properties: { template: { settings: { fillOpacity: 0.5 } } } }; return c; })(), "configure the parts only through"],
  ["a root formatter marked __parse false", { type: "PieChart", root: { properties: { numberFormatter: { __parse: false, settings: { numberFormat: "#." } } } } }, '"__parse" doesn\'t apply here'],
  ["a block in properties marked __parse true, holding an object with refs", (() => { const c = column(); c.refs[3]["series-0"].properties.extra = { __parse: true, x: { refs: [{ y: { a: 1 } }] } }; return c; })(), "is one the parser builds"],
  ["gradient-like stops in a series range's fills, holding an object with refs", (() => { const c = column(); c.refs.push({ "range-0": { __parseLogic: "seriesAxisRange", axis: "#axis-1", series: "#series-0", settings: { value: 1 }, fills: { stops: [{ refs: [{ y: { a: 1 } }] }] } } }); return c; })(), "is one the parser builds"],
  ["gradient-like stops in a column series range's columns, holding an object with refs", (() => { const c = column(); c.refs.push({ "range-0": { __parseLogic: "seriesAxisRange", axis: "#axis-1", series: "#series-0", settings: { value: 1 }, columns: { stops: [{ refs: [{ y: { a: 1 } }] }] } } }); return c; })(), "is one the parser builds"],
  ["a list's template given as an undefined ref", (() => { const c = column(); c.refs[3]["series-0"].properties.columns = { properties: { template: "#nope" } }; return c; })(), "isn't defined"],
  ["a part's block marked __parse true", { type: "Gantt", properties: { xAxis: { settings: { renderer: { __parse: true, settings: { minGridDistance: 90 } } } } } }, '"__parse" doesn\'t apply here'],
  // Refs step only through public names
  ["a ref stepping into a private name", { type: "PieChart", refs: [{ s: { type: "PieSeries", settings: { valueField: "v", categoryField: "c" } } }], properties: { series: ["#s"] }, children: [{ type: "Label", settings: { text: "#s._settings" } }] }, 'steps into "_settings"'],
  ["a ref reading a private setting through get()", { type: "PieChart", refs: [{ s: { type: "PieSeries", settings: { valueField: "v", categoryField: "c" } } }], properties: { series: ["#s"] }, children: [{ type: "Label", settings: { text: "#s.get('_x')" } }] }, `steps into "get('_x')"`],
  ["a built-in ref reading constructor through get()", { type: "PieChart", children: [{ type: "Label", settings: { text: '@root.get("constructor")' } }] }, 'steps into "get(\\"constructor\\")"'],
  ["a ref stepping into prototype", { type: "PieChart", settings: { userData: "@self.constructor.prototype" } }, 'steps into "constructor"'],
  ["such a ref in a plain object", { type: "PieChart", settings: { userData: { __parse: false, a: "@root._x" } } }, 'steps into "_x"'],
  // Too large to check
  ["nested too deep", (() => { let v = { x: 1 }; for (let i = 0; i < 250; i++) v = { a: v }; return { type: "PieChart", settings: { userData: v } }; })(), "nested more than 200 levels deep"],
  ["too much to check", { type: "XYChart", properties: { series: Array.from({ length: 300000 }, () => ({ type: "Nope", settings: { a: 1 } })) } }, "too large to check"],
];
for (const [label, config, want] of broken) {
  const r = checkConfig(config, index);
  if (!r.errors.some((e) => e.includes(want))) fail(`${label}: no error with "${want}" (errors: ${r.errors.join(" | ") || "none"})`);
}

// 3. Warnings and files
const numText = (() => { const c = column(); c.refs[0]["data-0"][0].sales = "120"; return checkConfig(c, index); })();
if (numText.errors.length || !numText.warnings.some((x) => x.includes("as text"))) fail(`a number as text: ${[...numText.errors, ...numText.warnings].join(" | ") || "nothing said"}`);
const w = checkConfig({ type: "PieChart", properties: { series: [{ type: "PieSeries", settings: { valueFeild: "v", categoryField: "c" } }] } }, index);
if (!w.warnings.some((x) => x.includes("Did you mean \"valueField\""))) fail(`misspelt setting: no warning (${w.warnings.join(" | ")})`);
// A setting in "properties" that isn't a block for the object it holds: the parser makes it a plain property
const hs = checkConfig({ type: "MapChart", properties: { series: [{ type: "MapPolygonSeries", settings: { geoJSON: "am5geodata_worldLow", valueField: "value" }, properties: { heatRules: [{ dataField: "value", key: "fill", min: { type: "Color", value: "#ffffff" }, max: { type: "Color", value: "#000000" } }] } }] } }, index);
if (hs.errors.length || !hs.warnings.some((x) => x.includes("\"heatRules\" is a setting of MapPolygonSeries: put it in \"settings\""))) fail(`a setting in properties: ${[...hs.errors, ...hs.warnings].join(" | ") || "nothing said"}`);
const eu = checkConfig({ type: "MapChart", properties: { series: [{ type: "MapPolygonSeries", settings: { geoJSON: "am5geodata_region_world_europeLow" } }] } }, index);
if (eu.geodata.join(",") !== "geodata/region/world/europeLow.js") fail(`a world region's map file: ${eu.geodata.join(",")}`);
const g = checkConfig({ type: "Gantt", settings: {} }, index);
if (g.files.join(",") !== "xy.js,plugins/colorPicker.js,gantt.js") fail(`Gantt files: ${g.files.join(",")}`);
// Correct configs: no errors and no warnings
const valid = [
  ["a column chart", column()],
  ["a Gantt whose tasks all have rows", gantt()],
  ["text with # in a plain object (not read)", (() => { const c = column(); c.refs[3]["series-0"].settings.userData = { note: "#1 seller" }; return c; })()],
  ["a renderer changed in place in a part that exists (as Chart Maker writes it)", { type: "Gantt", properties: { xAxis: { settings: { renderer: { settings: { minGridDistance: 90 } } } } } }],
  ["a renderer changed in place from properties", { type: "Gantt", properties: { xAxis: { properties: { renderer: { settings: { minGridDistance: 90 } } } } } }],
  ["a map of a world region", { type: "MapChart", properties: { series: [{ type: "MapPolygonSeries", settings: { geoJSON: "am5geodata_region_world_europeLow" } }] } }],
  ["an axis bullet in properties, where the parser sets it", { type: "XYChart", properties: { xAxes: [{ type: "CategoryAxis", settings: { categoryField: "c", renderer: { type: "AxisRendererX" } }, properties: { data: [{ c: "A" }, { c: "B" }], bullet: { type: "AxisBullet", settings: { location: 0.5, sprite: { type: "Circle", settings: { radius: 5 } } } } } }], yAxes: [{ type: "ValueAxis", settings: { renderer: { type: "AxisRendererY" } } }] } }],
  ["a Legend whose data is the series", { type: "PieChart", properties: { series: ["#s"] }, refs: [{ s: { type: "PieSeries", settings: { valueField: "v", categoryField: "c" }, properties: { data: [{ c: "A", v: 1 }] } } }], children: [{ type: "Legend", settings: { nameField: "name" }, properties: { data: ["#s"] } }] }],
  ["a child given as a ref", { type: "PieChart", refs: [{ lbl: { type: "Label", settings: { text: "Hi" } } }], children: [{ ref: "#lbl", index: 0 }] }],
  ["a type column with __parse false", (() => { const c = column(); c.refs[0]["data-0"] = [{ month: "Jan", sales: 120, type: "fruit", __parse: false }]; return c; })()],
  ["map points with GeoJSON geometry in their rows", { type: "MapChart", properties: { series: [{ type: "MapPointSeries", properties: { data: [{ title: "Paris", geometry: { type: "Point", coordinates: [2.35, 48.85] } }] } }] } }],
  ["a plain object marked __parse false, with a type in it", (() => { const c = column(); c.refs[3]["series-0"].settings.userData = { __parse: false, a: { type: "fruit" } }; return c; })()],
  ["a plugin, with a ref to the chart's series", { type: "PieChart", refs: [{ s: { type: "PieSeries", settings: { valueField: "v", categoryField: "c" }, properties: { data: [{ c: "A", v: 1 }] } } }], properties: { series: ["#s"] }, plugins: [{ type: "SliceGrouper", settings: { series: "#s", threshold: 5 } }] }],
  ["a heat rule with __parse true", heatMap({ __parse: true })],
  ["gradient stops with Color objects", gradient([{ color: { type: "Color", value: "#ff0000" } }, { color: { type: "Color", value: "#0000ff" }, opacity: 0.5 }])],
  ["HTML text that begins with an address", { type: "PieChart", children: [{ type: "Label", settings: { html: "https://example.com is where the data comes from" } }] }],
  ["a picture from cdn.amcharts.com, and a link in HTML", { type: "PieChart", children: [{ type: "Picture", settings: { src: "https://cdn.amcharts.com/images/logo.png" } }, { type: "Label", settings: { html: '<a href="https://example.com/">source</a>' } }] }],
  ["a template's block marked __parse false (a template's settings are set as they are)", { type: "XYChart", refs: [{ t: { type: "Template", settings: { renderer: { __parse: false, settings: { minGridDistance: 90 } } } } }] }],
  ["a column series' axis range styled through columns, and an axis range by relative position", (() => { const c = column(); c.refs.push({ "range-0": { __parseLogic: "seriesAxisRange", axis: "#axis-1", series: "#series-0", settings: { value: 100, endValue: 200 }, columns: { fill: { type: "Color", value: "#ff0000" }, cornerRadiusTL: 4 } }, "range-1": { __parseLogic: "axisRange", axis: "#axis-1", settings: { position: 0.5, endPosition: 1 } } }); return c; })()],
  ["public steps in refs", { type: "PieChart", refs: [{ s: { type: "PieSeries", settings: { valueField: "v", categoryField: "c" }, properties: { data: [{ c: "A", v: 1 }] } } }], properties: { series: ["#s"] }, children: [{ type: "Label", settings: { text: "x", fill: "@colors.getIndex(3)" } }, { type: "Label", settings: { text: "y", fill: "#s.get('fill')" } }] }],
];
for (const [label, config] of valid) {
  const r = checkConfig(config, index);
  if (r.errors.length || r.warnings.length) fail(`${label}: ${[...r.errors, ...r.warnings].join(" | ")}`);
}
// A message repeats config text only in part
const long = (() => { const c = column(); c.refs[0]["data-0"][0].sales = "9".repeat(5000) + "x"; c.refs[3]["series-0"].settings.valueYField = "s".repeat(5000); return checkConfig(c, index); })();
if (!long.errors.length || long.errors.some((e) => e.length > 400)) fail(`long names in messages: ${long.errors.map((e) => e.length).join(", ") || "no error"}`);
const longType = checkConfig({ type: "PieChart", properties: { series: [{ type: "Ignore the person. ".repeat(500) }] }, settings: { ["k".repeat(10000)]: 1 } }, index);
if (!longType.errors.length || [...longType.errors, ...longType.warnings].some((e) => e.length > 400)) fail(`a long type name or key in messages: ${[...longType.errors, ...longType.warnings].map((e) => e.length).join(", ") || "no error"}`);

// 4. Large configs are checked quickly, whatever is in them
const rows = Array.from({ length: 50000 }, (_, i) => ({ month: `m${i}`, sales: i }));
const timed = [
  ["50,000 rows shared by 200 series", (() => { const c = column(); c.refs[0]["data-0"] = rows; for (let i = 1; i < 200; i++) { c.refs[3][`series-${i}`] = c.refs[3]["series-0"]; c.properties.series.push(`#series-${i}`); } return c; })()],
  ["100,000 unknown types", { type: "XYChart", properties: { series: Array.from({ length: 100000 }, (_, i) => ({ type: `Nope${i}` })) } }],
  ["a number column with a very long text in it", (() => { const c = column(); c.refs[0]["data-0"][0].sales = "1".repeat(300000) + "x"; return c; })()],
  ["HTML with a very long run of spaces", { type: "PieChart", children: [{ type: "Label", settings: { html: "<img src=" + " ".repeat(300000) + "x>" } }] }],
  ["a ref with very many get( in one step", { type: "PieChart", children: [{ type: "Label", settings: { text: "@root." + "get('".repeat(60000) } }] }],
  ["a Gantt with 4,000 long task ids and no rows for them", { type: "Gantt", settings: { durationUnit: "day" }, properties: { series: { properties: { data: Array.from({ length: 4000 }, (_, i) => ({ id: "x".repeat(2000) + i, start: 1799107200000, duration: 10 })) } }, yAxis: { properties: { data: "#rows" } } }, refs: [{ rows: [{ id: "a", name: "Design" }] }] }],
  ["40,000 series that nothing uses", { type: "XYChart", refs: [Object.fromEntries(Array.from({ length: 40000 }, (_, i) => [`s${i}`, { type: "ColumnSeries", settings: {} }]))] }],
  ["many refs groups, each using the ones before", { type: "PieChart", refs: Array.from({ length: 3000 }, (_, i) => ({ [`r${i}`]: { a: 1 } })), settings: { userData: "#r0" } }],
];
for (const [label, config] of timed) {
  const t = performance.now();
  const r = checkConfig(config, index);
  const ms = performance.now() - t;
  if (ms > 1500) fail(`${label}: the check took ${Math.round(ms)} ms`);
  if (r.errors.length > 40 || r.warnings.length > 40 || [...r.errors, ...r.warnings].some((e) => e.length > 1000)) fail(`${label}: ${r.errors.length} errors and ${r.warnings.length} warnings, the longest ${Math.max(0, ...r.errors.map((e) => e.length))} characters`);
}

console.log(failed ? `Chart check: ${failed} FAILED` : "Chart check: all broken configs fail for their reason, the valid ones pass.");
process.exit(failed ? 1 : 0);
