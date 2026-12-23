# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> Entries for versions up to 1.2.0 were reconstructed from git history.

## [1.16.0] - 2026-12-23

### Added
- **amCharts 5.26.0.** The skill covers its AI Kit, for products whose own AI assistant makes and changes charts: a section "AI Kit (an AI assistant in your product)" and a row in "Which reference to read". `get_quick_start("ai kit")` (also "AI assistant", "chatbot", "LLM") returns it, and the server instructions point there. A request that names an assistant and a chart ("chatbot that makes pie charts") gets the chart, with a line pointing to `get_quick_start("ai kit")`.
- **Docs:** the new "AI Kit" page (`ai/ai-kit`) and "Using amCharts 5 with Streamlit" page, and the Integrations page's Streamlit section. Re-imported for 5.26.0: `ai`, `getting-started`, `concepts/security`, `concepts/serializing` (trusted configs, warnings), `concepts/serializing/chart-serializer`, `charts/gantt`, and the pages whose demos now open their tooltips (bullets, radar axes, exporting images, two tutorials). Our copy of the serializing page says which refs warn and which fail the parse (reported to the docs team). cdnjs links stay at 5.25.4 until cdnjs has 5.26.0.
- **`check:chart-page` against an unreleased library:** `LIBRARY_BUILD=<folder>` serves the library's script files from a release build instead of the CDN.

### Changed
- **Version test:** cdnjs links in the docs copy may name an older version than the pin, never a newer one: cdnjs publishes a release later than npm.
- **amCharts 5.26.0.** The skill, the API reference, the JSON configs, `show_chart`'s page and the versioned CDN links the server gives are for amCharts 5.26.0 (cdnjs links in the docs copy follow when cdnjs has it), with react-native 5.0.12. The API reference has pages for the AI Kit (`LiveChart`, `checkConfig`, `getTools`…) and the JSON parser's `onWarning`.
- **JSON configs from others** (`references/json.md`, cursorrules): `properties` configure only lists, templates and chart objects; `root.settings` can't set `tooltipContainerBounds`, `calculateSize` or `renderer`; `onWarning` receives the parser's warnings. A pie config without `percent.js` now fails with the parser's own message.
- **`show_chart`'s check** warns when a config sets an object's own values (`events`, `enableDispose`, `uid`…) in `properties`, or a root setting the page decides, or `sanitizeHTML` as anything but `true`: the parser leaves these out.
- **XY tooltips** (`references/xy.md`, `references/json.md`, cursorrules): a series' tooltip opens only with a cursor, or over the series when it, or its columns template, has `tooltipText`; a bullet's `tooltipText` shows the bullet's own text instead. `show_chart`'s check warns when a series tooltip would never open.
- **`show_chart`'s page** gets the parser's warnings through `onWarning`, so the assistant no longer reads the console's hint about `trusted: true`, which doesn't apply in the chat.

## [1.15.0] - 2026-12-22

### Added
- **Streamlit.** `get_quick_start` with "streamlit" or "python" in the request ("streamlit", "streamlit world map", "python3") returns how to use `streamlit-amcharts`, amCharts' Python package for Streamlit: world maps and Sankey diagrams from a table, and any chart from a JSON config. The skill has a "Streamlit (Python)" section, and the server instructions and `get_quick_start`'s description name Streamlit with the frameworks.
- **Cursor plugin 1.0.1** for the Cursor Marketplace: the Claude plugin's short skill and the hosted server, in `cursor-plugin/`, with `.cursor-plugin/marketplace.json` pointing Cursor at it. `npm run build:cursor` writes both, and `npm test` checks them. Cursor's agent window doesn't show `show_chart`'s page, so its skill has the agent write an HTML page with the chart instead. Not yet submitted.

### Fixed
- **A line starting with `#` inside a code block is code, not a heading.** A Python or shell comment no longer ends a section of the docs or the skill, in `get_section` and in search.

## [1.14.1] - 2026-12-21

### Fixed
- **`show_chart`'s check refuses a heat rule without `"__parse": true`.** Without it the parser leaves the rule's target and colors unread, and the chart failed in the chat. The assistant is now told to add it. A `heatRules` that isn't a list, or a rule that isn't an object, is refused too.
- **`show_chart`'s check reads `"__parse"` where the parser does.** The parser builds every child in `"children"`, changes a part that exists (such as an axis's renderer or the root's formatters) from a block without a `"type"`, and builds axis ranges, whatever `"__parse"` says. The check refuses `"__parse"` in children and in such blocks, and checks axis ranges either way. The parser also builds the `refs`, `states` and `adapters` of any object it reads, so such an object needs a `"type"` or `"__parse": false`, and so does every data row with such a column. `"adapters"` are refused, since they need functions. A list of parts (such as a series' columns) takes only `"properties": {"template": …}`, an object marked `"__parse": true` has its `"type"` read too, a block in `"properties"` marked `"__parse"` is read as a value, and a series axis range's `fills`, `strokes` and `graphics` are read key by key, as the parser reads them. A ref may step only through public names: not ones that start with `_`, nor `constructor` or `prototype`.
- **`show_chart`'s check has limits.** A config nested more than 200 levels deep, or too large to check within a fixed amount of work, gets one short error. Rows that many series share are read once. Long text no longer slows its patterns down. Messages quote names and values from the config only in part, and there are at most 40 errors and 40 warnings.
- **The hosted server limits each request.** `/mcp` takes a body of up to 1 MiB and a batch of up to 5 messages. The legacy `/sse` endpoint takes the same body limit, with or without a Content-Length header, and passes the `agents` library only the headers a client needs.
- **The chart page tells the assistant only short, quoted text from the config.** The title, the parser's notes and error messages are quoted and cut short, and each message is capped. The page loads library files only from cdn.amcharts.com, and its own policy also blocks objects and frames. Asked for a file from elsewhere, it tells the assistant that calling again won't help.
- **Legacy `/sse` sessions leave no empty storage behind.** After a session was deleted, the end of its SSE stream could wake its Durable Object again. The `agents` library then recreated its empty tables without starting the object, so nothing deleted them. The Worker now deletes such an object again.

### Changed
- **amCharts 5.25.4.** The skill, the API reference, the JSON configs, `show_chart`'s page and the versioned CDN links the server gives are for amCharts 5.25.4, with react-native 5.0.11. 5.25.4 fixes a security problem in the JSON parser, which `show_chart`'s page uses.
  - The skill's "New in 5.25.4" list replaces "New in 5.25.2": axis ranges by `position` and `endPosition`, Sankey's `nodeSort`, the default TAB order, and `"columns"` in a column series' axis range in JSON. What the old list alone said (Intl date formats follow the time zone; the deprecated settings) moved to lasting sections.
  - `references/xy.md`: axis ranges by share of the axis, and an axis's own `start` and `end` open it zoomed in with a scrollbar too. `references/json.md`: axis ranges in a config (rule 4), and configs from others need 5.25.4. `references/flow.md`: `nodeSort`. SKILL.md "Accessibility": the default `tabindexOrder` values.
  - `show_chart`'s check reads the `"columns"` of a series' axis range key by key, as the parser does.
  - Docs pages re-imported: axis ranges, Sankey diagram, accessibility, serializing (trusted configs, columns in axis ranges), root element (Content Security Policy), and the new page `concepts/security`. The CDN links in `getting-started` and `ai` are for 5.25.4, and `charts/xy-chart/zoom-and-pan` no longer says to open zoomed in through the scrollbar instead of the axis.
  - The API reference has pages for the JSON parser's internal types, which its typings now declare.
- **Privacy:** README's Privacy section matches the new page [Privacy in the amCharts AI plugins](https://www.amcharts.com/ai-plugin-privacy/) and links to it. It adds the details an app attaches to each call (ignored), how amCharts uses the data, where the chart's data goes in Chart Maker, how to leave out the controls under the chart, and how long usage counts are kept. The contact address in the README and the skill is contact@amcharts.com.
- **The chart page blocks every connection itself** (`connect-src 'none'` in its own security policy), so it can't send data anywhere even in an app that doesn't enforce the resource's declared limits. It makes no connections, so nothing else changes.
- **CI:** the workflows get a read-only token, keep no Git credentials and pin each action to a release's commit (`npm test` checks the pins). Before a deploy, the tests run in a job of their own without the Cloudflare secrets, and the deploy job doesn't use the npm cache. The quick-start test refuses code with the word `import` or that doesn't parse on its own, and runs the rest in a separate context that can't turn text into code, within a time limit. What the code throws is made into text inside that context.
- **The docs importer** writes a page only inside `extended/`, and a demo only into its own folder, under a name made the way the site makes them.
- **Claude and ChatGPT plugins 2.1.1:** their privacy policy link opens that page. They are published apart from the server.

## [1.14.0] - 2026-12-16

### Added
- **Save image under a chart in the chat.** `show_chart`'s page offers the chart as an SVG or PNG image, in apps that save files for the page (`ui/download-file`), such as Claude, which asks the person before saving. The image has a white or dark background to match the chat, so a dark chart stays readable. The exporting plugin loads from the CDN only on a click. In apps that don't save files for the page, the control stays hidden, and Chart Maker's own export is the way to save.

### Changed
- **Docs page re-imported:** `ai/mcp` has its opening paragraph once, and its maps line names the world regions.

## [1.13.1] - 2026-12-16

### Changed
- **Claude and ChatGPT plugins 2.1.0**, both published 2026-12-16. The short skill has a section on charts in the chat: start from a JSON example, copy the person's numbers exactly, then call `show_chart`. Its description also covers a chart the person wants drawn in the chat, when they name no other tool. Both READMEs say what a chart sends and that usage is counted. The ChatGPT listing has the live server's counts, a Sankey prompt and a `show_chart` test case.
- **`show_chart`'s description names the world-region maps** (Europe, Asia and the others) among the maps it draws, as its check already allowed.
- **`show_chart`'s check warns about a setting in "properties"**, such as `heatRules`: the parser makes it a plain property there, so a heat map drew without its colors and nothing said why. A block that changes an object the setting holds, such as an axis's renderer, still passes, and so does an axis's `bullet`, which the parser sets from "properties".
- **Docs pages re-imported:** `ai` and `ai/mcp` have a "Charts in the chat" section, and `ai/mcp` a "Privacy" section. The artifacts section of `ai` is "Charts in artifacts and previews".
- **`show_chart`'s title is "amCharts chart".** Claude's app puts "Show" or "Hide" before it on the row that folds the chart, which read "Show Show a chart".

## [1.13.0] - 2026-12-16

Charts in the chat.

### Added
- **`show_chart`: a chart of the person's data, drawn in the chat.** In apps that show tool pages (MCP Apps), such as Claude and ChatGPT, the assistant passes an amCharts JSON config and the chart appears in the conversation.
  - The config is checked first: its types, settings, refs and data columns. One with errors is refused with what to fix.
  - Under the chart are a folded table of its values and an "Open in Chart Maker" link, which opens it on live.amcharts.com to edit, save or publish. `chartOnly` leaves both out.
  - The page loads amCharts at the pinned version, and its maps, from cdn.amcharts.com. It reads the config as data, never as code, and shows pictures only from cdn.amcharts.com. The check refuses a config that sets a picture from elsewhere.
- **Server instructions** name `show_chart` for a chart the person wants to see rather than code.
- **Checks:** `npm run check:chart-page` runs the Worker locally and draws `show_chart`'s charts in Chromium. `npm test` checks every shipped JSON config against `show_chart`'s check. `npm run build:chart-index` builds the chart index from the pinned packages.

### Changed
- **amCharts 5.25.3.** The skill, the API reference, the JSON configs, `show_chart`'s page and the versioned CDN links the server gives are for amCharts 5.25.3, with react-native 5.0.10.
  - 5.25.3 draws a Gantt chart whose tasks are set before their rows, which is how Claude's app passes a `show_chart` config.
  - 5.25.3 only fixes bugs, so the skill's "New in 5.25.2" list stays. `npm test` lets that list name a release older than the pin; "Latest release covered here" must name the pin.
  - The CDN links in the docs pages `getting-started` and `ai` are for 5.25.3.
- **API reference:** helper functions that the typings mark internal (`@ignore`), such as `am5.time.chooseInterval` and `am5.utils.getEventKey`, say _(internal)_, as class members do.
- **Usage counts are on** on the hosted server: connections and tool calls, by endpoint, tool, result and kind of app. Nothing an app sends is counted. README's "Privacy" section describes them and the charts.

### Removed
- **The tutorial "Auto-wrapping category axis labels"** and its demo, which docs.amcharts.com removed. `get_doc` and the searches answer its address with `autoLabelBehavior: "wrap"` and the long-labels tutorial's section.

## [1.12.0] - 2026-12-15

What builders asked for and tripped over in November and December. Each item was checked in Chromium on amCharts 5.25.2.

### Added
- **`get_quick_start` answers for chart types amCharts has no class for:** histogram, bump, slope, calendar heat map, connected scatter and fan charts. It returns the imports, the setup and a recipe that runs with its sample data. Before, these got "no reference or demo found" or an unrelated chart. "Polar heat map" and "radial heat map" now give the Radar Heat Map demo.
- **Recipes for those charts** in xy.md, "Histogram, bump chart, calendar heat map and other types".
- **More recipes:**
  - Range labels at the top or right edge of the plot, and ranges on an axis whose own labels or grid are hidden (xy.md).
  - A polar heat map with rings of different widths, and a click turned into an angle and a distance (radar.md).
  - Thousands of points on a flat map, painted in one `am5.Graphics` (map.md).
  - Putting the cursor on a value from code, and one tooltip for many lines with `maxTooltipDistance: -1` (xy.md).
  - A gap between stacked segments (xy.md).
- **Pitfalls 45 to 48:** "EventDispatcher is disposed" from a reused bullet sprite or a tooltip on `columns.template`; ranges take `forceHidden` and `visible` from the axis; bullets aren't inside their series; a box behind each label needs a background per label.
- **171 tutorials from the docs** (`extended/tutorials/`), each on one task, such as totals on stacked columns, a "no data" message or a watermark, with 192 new demos. Every page was checked against amCharts 5.25.1 and its demos run; what was out of date is corrected in the docs too. Eleven others are gone from the docs, because a setting or another page has replaced them; asked for one of those, the server says what to use instead.
- `get_doc("tutorials")` lists the tutorials by name, for when a search doesn't find one. `charts` and `concepts` list their pages the same way; before, they answered "not found" or with the docs site's "use the navigation menu".
- Docs pages `concepts/exporting/server-side` (rendering charts on a server) and `getting-started/integrations/figma` (the Figma plugins, and amCharts in Figma Make and the Figma agent).

### Changed
- **amCharts 5.25.2.** The skill, the API reference, the JSON configs and the versioned CDN links the server gives are for amCharts 5.25.2, with react-native 5.0.9.
  - SKILL.md's "New in 5.25.2" list replaces the 5.25.1 one: `autoLabelBehavior` for category labels that don't fit, mouse wheel settings for scrolling containers and drag scrolling on touch screens, `maskBullets: "hide"`, `Intl` date formats that follow `utc` and `timezone`, and the settings that are deprecated because they never had an effect.
  - SKILL.md: wheel scrolling of a legend (`wheelSensitivity`, `wheelDuration`, `wheelEasing`); a legend that scrolls takes a swipe that starts on it; `autoLabels` points to `autoLabelBehavior`; `maskBullets` can be `"hide"`; `ChartSerializer` saves a hierarchy's `selectedDataItem` set in code at any depth, and a `ZoomTools` on a hand-made `ZoomableContainer` is off the list of what it doesn't capture; the heat legend's `stepCount` comment; bundle sizes.
  - xy.md: `autoLabelBehavior` with its options; `maskBullets: "hide"` for bullets past the plot edge on a chart that zooms; the bar race says how much room `extraMax` leaves for a value label outside the bar.
  - json.md: a `selectedDataItem` one level down (`"@self.dataItems.0.get('children').1"`). hierarchy.md: `ZoomTools` on a hand-made `ZoomableContainer` round-trips. map.md: `autoSort` of map Sankey bands.
  - Docs pages re-imported for 5.25.2: `charts/xy-chart/axes` and `concepts/responsive-max` (rotating, staggering or wrapping category labels), `concepts/common-elements/bullets` (`maskBullets: "hide"`), `concepts/common-elements/containers` and `concepts/legend` (wheel and touch scrolling), `concepts/formatters/formatting-dates` and `tutorials/formatting-date-time-and-numbers-using-intl-object` (`Intl` dates follow the time zone), `concepts/legend/heat-legend` (the first and last steps), `getting-started` and `ai` (CDN links for 5.25.2), and others with smaller changes. The tutorials on wrapping long category labels and on bullet masking point to the new settings. The docs demo `chart-as-an-html-element` is new; the stock demos load their data from a new address.
- SKILL.md:
  - Rule 15: spread the default colors (`step: 3`) for 2 series that touch too, not only for 3 or more.
  - A dark page that isn't black: `root.interfaceColors.set("background", …)`.
  - A scrollbar that stays on phones: `autoHide: 0` with `pinchZoomX`.
  - Something that keeps moving gets its own `layer`.
  - The axis label adapter example leaves out range labels (`isRange`).
  - Columns, like bullets, have no graphics before the first draw.
  - `tabindexOrder`: the lowest number comes first.
- xy.md: opening zoom on the scrollbar, and `autoZoom: false` for a value or date axis opposite a category, date or duration axis, also for a cursor with `behavior: "zoomXY"`; `DateAxis` rounds dates down to its `baseInterval`; yearly points on a `day` axis; line and fill colors go on the series.
- radar.md: spider charts have their points on the spokes (`grid.template` `location: 0.5`). Gauge labels use `numberFormat` instead of an adapter that also changed the band labels.
- map.md: polygons with no value say "no data" to screen readers too.
- `list_examples` gives the docs pages' demos (`docs-demos`) by name only, as there are over 500.
- Search: on a general question, such as "legend markers", the topic's own page usually comes before the tutorials.
- Claude plugin: a short skill in plain words that has the assistant look things up on the server, instead of a copy of the full skill, and no icon file. Anthropic's plugin directory refuses updates with that much text, with code in changed text, or with new or changed images. The full skill stays in the server and in the amcharts5-skill repository. The plugin now has its own version, starting at 2.0.0, and needs a new one only when its own texts change.
- ChatGPT plugin: the same short skill, instead of the full skill, whose 128 KB SKILL.md ChatGPT loaded whole whenever it used the skill. Its `agents/openai.yaml` declares the server as the skill's dependency. It has its own version too, starting at 2.0.0, and is uploaded only when its own texts change; ChatGPT gets the server's changes by itself. `npm test` fails when its package changed under a version already uploaded (`scripts/openai-plugin-sent.json` records the last upload).
- The install command in the READMEs and the docs pages has the Claude plugin's name in the directory: `amcharts-5`.
- Demos from `get_example` and `get_quick_start`, and the skill's examples from `get_quick_start`, say where their files are on jsDelivr, for pages that block cdn.amcharts.com, such as Claude artifacts. There the chart would stay empty, without an error. The note gives one file's whole address and where the map files are: with a shorter pointer, an assistant left `dist/` out of the addresses and the chart didn't load.
- `get_quick_start`: a request that names one of the references' longer examples, such as "rotating globe with line series" or "bollinger bands", gets that example whole, and one that is a demo's whole title, such as "rotating globe", gets the demo. Before, both got the reference's closest example with a pointer at the top, and a model started from the closest one: a flat US map for a globe. A longer example that matches only one word of the request, such as "globe" in "globe with sankey", comes with a note that it may leave out part of what was asked. Under ES modules the answer is as before. An example written for the skill is no longer called an amCharts demo.
- `list_geodata`: the two time zone maps are labelled "standard time, no daylight saving".
- Demos re-imported: `animated-sankey-diagram` (the first labels fit on a phone) and `maps-and-charts-dashboard` (each axis label on its own box), and ten that now fit a phone: `sankey-diagram`, `carbon-zero-progress`, `waterfall-chart`, `force-directed-adding-links`, `stadium-track-chart`, `linear-process-diagram`, `tag-cloud`, `range-bullet-chart`, `spectrum-chart` and `angled-word-cloud`.
- Docs pages re-imported: `getting-started/root-element` has a section on the logo's position (linked from `getting-started/integrations`), `charts/xy-chart/zoom-and-pan` and `charts/xy-chart/axes/value-axis` say when a pre-zoom needs `autoZoom: false`, `charts/xy-chart/cursor` shows how to place the cursor on a value once the chart is drawn, `charts/xy-chart/axes/axis-ranges` how to extend the scale with a hidden range, `concepts/exporting/exporting-pdf` describes the bundled pdfmake, `concepts/data` and `getting-started/root-element` say which time zone string dates are read in, `concepts/common-elements/containers` when `dx` and `dy` have no effect, `charts/flow-charts/chord-diagram` that a radius in pixels is the diameter, `charts/xy-chart/series` which axes a series can move to, and `ai` and `ai/mcp` describe the short skill in the Claude and ChatGPT plugins.

### Fixed
- wordcloud.md: the example for words on solid boxes drew no boxes.
- flow.md: the Sankey examples cut off the last column's labels, or in a vertical Sankey the last row's. They have `paddingRight` or `paddingBottom` now, and the settings table says what each is for.
- Titles with quotation marks in them were cut off at the first one in lists and search.
- pie.md and the docs copy's pie series page: the example for labels inside the slices left them outside the pie. The one in pie.md also showed all their decimals.
- The docs copy's accessibility page had the `tabindexOrder` order reversed.
- The docs copy's cursor page and its demo `tracking-xycursor-position` read the Y value through the X axis, which gave a wrong value. A date given at midnight put the series' tooltip on the day before.
- The docs copy's zoom page gave the scrollbar the same `start` and `end` as the axis. A vertical scrollbar counts from the top.
- The docs copy's page on hierarchy link bullets said a bullet sits at the link's start by default; it sits in the middle.

## [1.11.3] - 2026-12-11

### Added
- The amcharts.com demo "Stock Chart in Any Time Zone" (`examples/stock/stock-chart-time-zones`): 200,000 one-minute prices shown in New York time with `root.timezone`, and a toolbar dropdown that switches the time zone. The site's other demo edits since 1.11.2 are page text and pictures, not code.

### Security
- **Dependencies updated in the lock file** (`npm audit fix`, then undici within jsdom's range; `package.json` is unchanged). `npm audit` flagged 12 packages (1 critical, 5 high, 6 moderate) and now flags none.
  - The hosted server bundles zod 4.6.7 (was 4.3.6: GHSA-mrhx-c7xc-m3w5, high) and fast-uri 3.1.9.
  - The MCP SDK's other dependencies: cross-spawn, body-parser, hono, @hono/node-server, qs, fast-uri and ip-address.
  - Tools that build the server and import content: wrangler 4.173.1, with miniflare's ws and undici, and jsdom's undici.
- New npm installs already got the fixed versions, because the published package has no lock file. The skill, the docs copy and the tools are unchanged.

## [1.11.2] - 2026-12-07

amCharts 5.25.1. Checked in Chromium on the 5.25.1 CDN.

### Changed
- **The skill covers amCharts 5.25.1** (SKILL.md, the references, cursorrules). The "New in 5.25.1" list, which also covers 5.24.1 and 5.25.0, replaces 5.24.0's.
  - Exporting: the rebuilt Annotator (opening and closing, saving and restoring `annotations`, pinning, a menu entry; the marker.js settings are deprecated), and the built-in XLSX writer, with `xlsxLib` for SheetJS.
  - Accessibility: SPACE also clicks items that toggle, such as pie slices. `ariaLabel` on elements that aren't focusable. A `hoverOnFocus` tooltip is read as the element's description.
  - The stock `DateRangeSelector`'s own calendars: keyboard use, `am5-datepicker-*` class names, `allowInput`, `disableWeekDays`, `minDate` and `maxDate` (stock.md).
  - ResponsiveMax: more room for task names on Gantt charts 600 px wide or less (SKILL.md, gantt.md).
  - react-native 5.0.8. The npm CDN pins say 5.25.1. The lazy parts in `deps/` are PDF and Excel export and the annotator.
- **Bundling sizes re-measured on 5.25.1** (esbuild 0.28.2, gzip -9, split builds loaded in Chromium). The exporting plugin's lazy parts are about 750 KB (were about 1 MB). A stock chart with the drawing, indicator or settings controls loads about 290 KB split, against 1.2 MB as one file (were 300 KB and 1.4 MB). `stock.js` adds 265 KB (was 278). A one-file build with those parts also takes in the other chart types, through the JSON plugin.
- API reference regenerated from 5.25.1: the Annotator's settings and methods, `xlsxLib`, and the date picker and XLSX writer types. JSON config examples pin 5.25.1.
- The amcharts.com demos were scraped again: no demo's code changed since 1.11.1.
- Docs copy: 7 changed pages re-imported, and their code checked against the docs source: the Annotator, exporting data (the built-in XLSX writer and SheetJS through `xlsxLib`), the date range selector, accessibility (elements that aren't focusable, SPACE on toggles, `hoverOnFocus`), Gantt, ResponsiveMax and getting-started. The `getting-started` and `ai` pages pin 5.25.1 by hand, because the live getting-started page still says 5.22.0. The date range selector demo loads its data from the website's new address.

## [1.11.1] - 2026-11-25

amCharts 5.24.0. Checked in Chromium on the 5.24.0 CDN.

### Changed
- **The skill covers amCharts 5.24.0** (SKILL.md, the references, cursorrules). The "New in 5.24.0" list replaces 5.23.0's.
  - Accessibility: `ariaSummary` and `series.getSummary()`, `ariaDataTable` and `ariaDescription`, in the example and in their own section.
  - Roles: charts, data items and bullets are `"img"` by default. The example no longer sets `role: "figure"`, which JAWS doesn't read.
  - `DateAxis` `baseInterval` is optional, and `baseMainInterval()` returns the interval in use (xy.md).
  - `MapLine` `fillToSurface` (map.md).
  - Root `logoPosition` (License section).
  - The stock toolbar's `.am5stock-control-trigger` element, and its keyboard and screen reader support (stock.md).
  - Gantt keyboard support (gantt.md).
  - Sanitized HTML loses `<style>` elements; inline `style` attributes stay.
  - react-native 5.0.5. The npm CDN pins say 5.24.0.
  - SPACE clicks elements whose `role` setting is button-like; ENTER clicks any focused element.
  - `Pack` is in the hierarchy table's `singleBranchOnly: true` row. Venn series take `ariaSummary` and `ariaDataTable` themselves, like hierarchy, flow and word cloud series.
- **Bundling sizes re-measured on 5.24.0** (SKILL.md, cursorrules). They were from 5.22.0. The method: esbuild, gzip -9, split builds loaded in Chromium.
  - With the drawing, indicator or settings controls, `<am5-chart>`, the JSON plugin or exporting, keep splitting on: a stock chart loads about 300 KB split, against 1.4 MB as one file.
  - Without them, with esbuild one file is smaller: a stock chart is about 160–175 KB as one file, while a split build of any stock chart loads about 300 KB. A line chart is about 135 KB.
  - Script files: `index.js` + `xy.js` 197 KB, + `stock.js` 278 KB.
- API reference regenerated from 5.24.0: the new settings and methods, and `DateAxis` has its description again. JSON config examples pin 5.24.0.
- All 304 amcharts.com demos re-imported. The website updated them for 5.24.0: no `role: "figure"`, no `isMeasured: false` on radar columns, and scrollbar grips after the data in TAB order.
- Docs copy: 82 pages re-imported, with their embedded demos. Among them are the accessibility page (description, data summary, data table, roles, testing with screen readers), the date axis's "Detecting the interval", map lines' "Filling to the surface", and the Gantt and stock toolbar accessibility sections. The layers page keeps our note on SVG renderer layers. The `getting-started` and `ai` pages are corrected to 5.24.0, because the live pages still say 5.22.0 (the docs team was told).

## [1.11.0] - 2026-11-24

### Added
- Hosted server: anonymous usage counts in Workers Analytics Engine, off for now (no `USAGE` binding in `wrangler.jsonc`). When on, they count connections and tool calls by kind of app, tool name and result, kept for three months, with no IP address, session ID, search phrase, chart type or tool argument. `npm run usage` prints them. Tests 189-191.

### Changed
- Privacy text (README and the plugin's README): error and warning messages can include a request's method, full URL and request ID, but not its body or tool arguments. "Keeps no request logs" was too absolute: per-request logs are off, but a warning on a request records that request.
- Hosted `/mcp` has no sessions: each request is answered on its own and no session or request content is kept, so normal use creates no Durable Objects. `GET` and `DELETE` on `/mcp` get 405, and a client still sending an old session ID is answered. The legacy `/sse` endpoint keeps its Durable Object. Tests 183-186 and 192.
- Hosted server: Workers traces are off explicitly, like the invocation logs.
- Hosted server: the legacy `/sse` endpoint's Durable Object class is `AmCharts5MCPSession` (migrations v2 and v3 in `wrangler.jsonc`). The old class `AmCharts5MCP` is deleted with every session it stored, including sessions from before idle cleanup that were never deleted. A new Worker takes all three migrations in its first deploy. A self-hosted Worker deployed from an earlier version needs two deploys: commit 07c1a90 first, then this version, because Cloudflare refuses to move the binding and delete the old class in one deploy. The second deploy deletes the old class's stored sessions.
- Server instructions: CDN URLs with a version in them use one exact version for every file: the one the project or app sets, else the newest from npm, else the one in the served pages. The instructions name no version, so a new library release doesn't make them wrong. Test 187.

### Fixed
- Hosted server: broken JSON sent to the legacy `/sse/message` endpoint gets a 400. It used to crash the request, and the logged error could quote part of the body. Test 176.
- A tool's text argument over 2,000 characters gets a short error. One very long word kept the server busy for seconds and held up other requests. Tests 177-180.
- Hosted server: a request naming an unknown or ended session no longer leaves an empty Durable Object in storage for good. On the legacy SSE routes, a session ID the server never issued gets 404 without waking an object, and every object that wakes has a cleanup. `npm run check:storage` checks that `/mcp` creates no objects and that SSE sessions leave nothing behind. Tests 181-182.
- The `getting-started` and `ai` docs pages and the JSON config examples named amCharts 5.22.0. They name the current release, and `npm test` fails on a version pin that doesn't match it. Test 188.

## [1.10.0] - 2026-11-22

Found by giving agents (Claude Sonnet, with only this server) realistic requests and running what they wrote in Chromium on the 5.23.0 CDN.

### Fixed
- **Gantt progress is `0` to `1`.** gantt.md said `progressField` holds 0–100, and its examples used `progress: 100` and `60`, so the progress circles read "10000" and "6000". The table, the examples and cursorrules use `0`–`1` now (`0.6` = 60%), as the library and its docs do. The `linkTo` row says which way a link runs.
- **`get_quick_start` with a chart type its reference has no example of** ("stacked column", "candlestick", "waterfall", "bubble", "scatter", "clustered column", "heat map", "bar chart race", "drill down map", …) returned the reference's first example, a plain column chart or a world map. It returns the amCharts demo of that name: one word must be the whole title but for "chart" and the like, two must start it, three or more may be anywhere in it, and generic words ("legend", "axis", "network") name no demo. With `format: "esm"` it names the demo above the reference's example. A type no reference has ("dumbbell", "lollipop", "box plot", "pareto", "spline") gets its demo too. A longer request gets the reference's example with the most of its words, a chart type's word counting most ("funnel chart with legend", "map with markers", "real-time line chart with a date axis"), and the note says it is the closest; a demo named by the chart it starts with counts too ("bubble chart with legend"). A request that starts with a name of several words is that chart ("bubble map of earthquakes", "project timeline for a release"). A word in every example's title and a place don't pick the example: "us map of sales" and "world map of population" get the choropleth, "world map with markers" the markers, and "tree map of sales" the treemap.

### Added
- **MCP server instructions** (about 890 characters, for tasks that use amCharts 5): where to start, and three mistakes agents made. Agents that skipped the tools or went straight to one example wrote crashing or broken pages. In a small test with an earlier version of the text in the prompt, 5 of 5 pages worked with it and 2 of 5 without. `get_quick_start`'s description says what it returns: an example, a demo, or a framework's guidance.
- **Frameworks as a chart type:** `get_quick_start("react")` (also `get_chart_reference`, and Next.js, Vue, Nuxt, Angular, Svelte, React Native) returns SKILL.md's Frameworks section and the framework's docs page, instead of "No reference found".
- **Only some export formats:** SKILL.md's Exporting section and cursorrules show the menu's `items` (`exporting.get("menu").set("items", [...])`), or `<format>Options: { disabled: true }`, and that data formats (XLSX, CSV, JSON, HTML, PDF data) need `dataSource`. An agent asked for "PNG, PDF and XLSX only" wrote an amCharts 4-like `menuItems` filter, whose error stopped the rest of the page. The locale comment says what follows `root.locale` (number separators, month names, the export menu's labels).
- `get_section` takes `chartType` as well as `file` (`chartType: "treemap"` is the hierarchy reference). `get_example` takes `name` as well as `path`, and a demo's name in words ("stacked column"); for a name no demo has, it suggests the `search_all` call, or `list_examples` for a category. `get_api_reference` takes `name` as well as `className`. `list_examples` takes `type` as well as `category`, and a word of a category ("gauge" is `gauges`, "pie" is `pie-donut`).
- `list_geodata`: matches past the first 25 are listed a line each (up to 75 more), so "usa counties" lists every state. "county" and "counties" also find Alaska's boroughs, Louisiana's parishes and the District of Columbia.
- **What to watch for when adapting an example:** `get_quick_start` and `get_example` end with three mistakes agents made with a working example in hand: a `Label` with `{placeholders}` needs `populateText: true`, `"#,###"` doesn't round, and `template.events.on()` goes before `data.setAll()`. SKILL.md's "Set data last" rule and cursorrules say which elements a later listener never reaches (pie and funnel slices, hierarchy and flow nodes, map polygons).
- xy.md and cursorrules: a labelled line at a value and a marker at a date, with the labels in the plot (`inside: true` alone leaves a range's label over the axis).
- flow.md and cursorrules: a click on a flow node hides it and lays the diagram out again by default, so a click handler of your own needs `toggleKey: "none"`. radar.md and cursorrules: a value in the middle of a gauge goes in `chart.radarContainer`; `chart.seriesContainer` is masked to the ring.
- hierarchy.md: the `BreadcrumbBar` goes above the chart with `container.children.unshift()`; the one-level click's comment says that selecting the open node again opens its parent.
- 54 tests (174): `get_quick_start` "stacked column" (html and esm), "candlestick", "dumbbell", "react"; `get_section(chartType: "treemap")`; `list_geodata("usa counties")`; `get_example(name:)` by words, with hyphens, and not found; a 5,000-character chart type isn't repeated back; `list_examples` by `type`, by a word, and with no such category; words that name no demo; the closest example; "county"; blank arguments; a framework with its version; `get_api_reference(name:)`; "tree map" and "time line"; longer requests; the closest note; a category in `get_example`; the example with the most of the words; a family named after the preposition; a name of several words at the start; maps and treemaps with a place or a topic in the request; a request starting with a name every JavaScript object has ("constructor"). Test 99 asks "column with line", which no example or demo is named for.
- Docs copy, Vue page: the code for a chart without the package was under "License"; it is under "Without the package", which ended on a colon (the live page has the same slip).

### Changed
- The stock price recipe drops `extraTooltipPrecision: 2` from the price axis (stock.md's core setup and Example 1, cursorrules). With it, the axis tooltip ran past the chart's right edge: 15 px at 400 and 360 px wide, 3 px at 1100 px. Without it, the tooltip shows the labels' decimals and fits. `preferredDecimals: [0, 2]` and the `"#,###.00##"` number format stay. SKILL.md's "Value axis decimals" says the tooltip shows the labels' decimals instead of naming `extraTooltipPrecision`. Checked in Chromium on the 5.23.0 CDN.
- Example `examples/gauges/world-clock` re-imported: `secondHandMove` sets the second hands to tick (a step each second; after the page was in the background they go straight to the time), move smoothly (30 times a second) or hide.
- The 10 stock demos re-imported: the root `numberFormat` is `"#,###.00##"`, the price axis has `preferredDecimals: [0, 2]` with no `numberFormat` or `extraTooltipPrecision`, and the nine with a toolbar have a rule for containers up to 400 px wide.
- All 304 amcharts.com demos re-imported: each has keyboard and screen reader support (a label for the chart, and in 266 of them groups of elements stepped through with the arrow keys). The examples are about 9% larger.

## [1.9.8] - 2026-11-19

### Added
- **License guidance in the skill**, only when it's relevant: when the user asks about the logo, licensing, pricing or branding, or the chart is for a commercial product, and only what was asked. amCharts 5 is free in any project, commercial included, with a small logo on each chart; a commercial license key removes it; which license fits, when asked (Basic, SaaS, OEM, Extended OEM; Charts, Maps, Stock Chart and Gantt licensed separately); and the informational page https://www.amcharts.com/pricing/licenses-explained/. No prices or store links. SKILL.md "License and the amCharts logo", and cursorrules.
- The skill doesn't write code that hides the logo (code, CSS, cropping, editing the library): it says the free license requires the logo and points to a license key.
- Example `examples/gauges/world-clock`, new on amcharts.com: four live analog clocks (yours, New York, London, Tokyo) with the time in digits, the offset from yours and a dark face at night, and an optional dotted world map (`PixelMapSeries`) with each city in its clock's color.
- 12 new tests (120): docs demos don't call `am5.addLicense()`, and no served file carries a key-shaped string (109); `get_quick_start("map sankey")`, `("globe")`, `("map sankey oil")` and `("bollinger band")` name the moved examples (110–113); `get_quick_start("world map")` and `("World Map charts")` serve the map reference's first example without a "No example" note (114, 115); plural chart types: `get_chart_reference("stocks")`, `get_quick_start("word clouds")`, `("funnels")`, `("globes")` and `("bubble maps")` (116–120).

### Changed
- **amCharts 5.23.0.** The skill covers 5.23.0 and react-native 5.0.4; the pinned `@amcharts/amcharts5` devDependency and the npm CDN pins in the skill are 5.23.0. All checked in Chromium on the 5.23.0 CDN:
  - `root.touchGestures` (`"chart"`, `"tap"`, `"auto"`): ResponsiveMax sets `"auto"`, so a vertical swipe over a chart scrolls the page; with ResponsiveMax, code doesn't set `tapToActivate`. SKILL.md "Responsive rules", "Touch".
  - `ValueAxis` `preferredDecimals`. stock.md's core setup and Example 1 use the price recipe: `numberFormat` `"#,###.00##"`, and `preferredDecimals: [0, 2]` with `extraTooltipPrecision: 2` on the price axis. Example 1's legend has its series, so it shows the cursor's prices (it had no data).
  - `StockToolbar` `autoFit`, and ResponsiveMax on charts 400 px wide or less (horizontal scrollbars hide, stock charts get less padding).
  - Number formats without decimals drop floating-point noise: the Number formats table, pitfall 44 and cursorrules show `6,708.044`. The note that a value-axis format ending in `.` repeats labels on fractional steps is removed: 5.23.0 doesn't.
  - "New in 5.23.0" replaces 5.22.0's list. Its items that are still worth knowing moved: `zoomToGeoBounds()` across the date line, GeoJSON properties as data and `exclude` over `include` to map.md; the heat-rule `logarithmic` row and out-of-range values to "Heat rules"; font names with spaces to the text notes. map.md says `zoomToGeoBounds()` and `zoomToGeoPoint()` called before the map is drawn zoom once it is.
  - xy.md: the `groupIntervals` workaround (re-set the data) is removed, as 5.23.0 regroups when it changes; the large-data load times are 5.23.0's (a series of 250,000 points opens in about 0.3 s, 2.4–3.7 s on 5.22.0).
- API reference generated from 5.23.0 (`preferredDecimals`, `touchGestures`, `StockToolbar` `autoFit`, …). The generator also reads defaults made by `_setDefaultFn` and `_setDefaultTagged`: the ConfirmButton's "Confirm" label, and the backgrounds of `Button`, `Tooltip`, `EditableLabel` and `EditableAxisLabel`.
- Docs re-imported for 5.23.0: root-element (touch options, tap to activate) and responsive-max.
- License placeholders are `"YOUR-AMCHARTS-LICENSE-KEY"` instead of `"AM5C-…"`, and the skill never writes or invents a key.
- gantt.md's XY example is "Gantt-like timeline with an XY chart" instead of "Simulated Gantt with XY chart (no Gantt license needed)", with a line on when `am5gantt.Gantt` is the better choice (editable tasks, task links, progress bars, the task list with editable names and collapsible groups).
- **The skill is smaller**, so that the Claude plugin directory's automated policy review reads all of it (it held 1.9.7, which has about 486 KB of text, with "Files the policy review couldn't cover"; 1.9.4, about 443 KB, went through). The four longest complete examples are MCP examples now, checked in a browser on 5.22.0, and the references list them under "More examples":
  - map.md's globe with an animated flight path, and its two Map Sankeys: `examples/maps/globe-with-animated-flight-path`, `examples/maps/map-sankey-coffee-supply-chain`, `examples/maps/map-sankey-oil-export-flows`;
  - stock.md's chart with a volume panel and Bollinger Bands: `examples/stock/stock-chart-with-volume-and-bollinger-bands`.
  The plugin's text is 444 KB instead of 486 KB. Each reference keeps the examples `get_quick_start` serves; `get_quick_start` lists the moved ones too, and names the one asked for: by the whole phrase ("map sankey" → the coffee Map Sankey), or by a chart-type word in it, the example with the most of the asked words winning ("rotating globe", "bollinger band", "map sankey oil"). "globe" and "bollinger" are new chart-type words for map and stock. map.md's Waypoints note says each waypoint is `{ longitude, latitude }`, which the oil example's text said before.
- `get_chart_reference` and `get_quick_start` take plural chart types: "stocks", "word clouds", "us maps" and "hierarchies" reach the reference their singular does, and "funnels" or "globes" name the funnel or globe example. They returned "No reference found" before. "bubble maps" is a map like "bubble map", not an XY bubble chart.
- Examples: five map demos re-imported after amcharts.com changed them: the heat legends of `trumps-reciprocal-tariffs-map`, `location-sensitive-map` and `us-heat-map` run horizontally under the map; `map-timeline`'s title wraps at the chart's width; `solar-eclipse-map` has no chart padding.
- Examples: 38 demos re-imported after amcharts.com shortened their leads (the text under the title, which opens each example), and `day-and-night-world-map`, whose note on the page's own controls names "City clocks" instead of "Night opacity".
- Docs re-imported: getting-started, map-chart, ai and react-native after the docs' geodata-on-jsDelivr fix went live (same content as 1.9.7's corrections); nuxt (license placeholder `YOUR-AMCHARTS-LICENSE-KEY`) and the pages with the cleaned demos (flow-chart bullets, step-line series, value axis) after the docs' license fix.

### Fixed
- **Five docs demos called `am5.addLicense()` with made-up keys**, so a chart copied from them could hide the logo without a license. The docs-demo import drops license lines (`scripts/docs-demos.mjs`), and the five demos are cleaned. Reported to the docs team.
- `get_quick_start("world map")` said no example in the map reference shows a world map, above its World Choropleth Map example; so did a family's own word with a trailing "s" or "chart" ("world maps", "World Map chart").

## [1.9.7] - 2026-11-17

### Fixed
- **The Claude plugin passes the plugin directory's policy check.** The directory refused 1.9.5 and 1.9.6 with "Package registry redirected" (`LAUNCHER_REGISTRY_REDIRECT`) on SKILL.md, naming no line. The rule reads the word "npm" in a paragraph that also sets a config with `=` (`element.config = {…}`) as an npm registry setting. Three SKILL.md paragraphs had that: they, and for consistency pitfall 41 and the "Maps and locales" serializer note, now say "ES module imports" or "in a bundled app" instead of "npm". The rule is newer than 1.9.4's check: 1.9.4's own SKILL.md is refused today. The jsDelivr `<script>` block that 1.9.6 turned into a sentence was not the cause. Found by scanning test versions of SKILL.md on a test branch the directory tracked; the portal's Validate and `claude plugin validate` don't run this check.
- SKILL.md's Frameworks section names the packages to install instead of giving an `npm install` command.

### Changed
- **Maps load from jsDelivr too.** jsDelivr now serves `@amcharts/amcharts5-geodata`, at the same paths as unpkg. The skill (SKILL.md "Maps", pitfall 21 and the New list, map.md, cursorrules), the geodata index's npm-CDN base and `list_geodata` give the jsDelivr address, with unpkg as the alternative, and no longer say jsDelivr refuses the package. Our copy of four docs pages (getting-started, map-chart, ai, React Native) says the same; the docs team is publishing the same fix on docs.amcharts.com.

### Added
- 1 new test (108): `list_geodata` gives the jsDelivr base.

## [1.9.6] - 2026-11-17

### Added
- **The docs pages' demos are examples of their own.** The docs site's Markdown writes each embedded demo out in full after its "Example:" link, which would be half of the docs text: the clustered point series page would be 207,000 characters, 196,000 of them demo code. The 332 demos (354 embeds; some pages share one) are now examples in the new `docs-demos` category: `get_example(path: "examples/docs-demos/<name>")`, each with its JavaScript, HTML, the chart's CSS and its scripts, and the docs page it comes from. A page keeps the link and points to the example. Moving them out keeps the docs copy at 1.9 MB instead of 3.7 MB.
  - `get_example` takes a demo's embed address (`https://docs.amcharts.com/embeds/v5/<name>/`), and so do the pasted-link pointers.
  - A name shared with an amcharts.com demo (`sankey-diagram`) still means the amcharts.com demo.
  - In search, the docs demos rank below the amcharts.com demos and the skill on shared words, but first when searched by name.
  - `scripts/import-docs-md.mjs` moves the demos out on import (`scripts/docs-demos.mjs`).
  - The docs keep their demos to the setting they show, so most load only `Animated`. Each docs demo says that a chart built from it starts with `Animated` and `ResponsiveMax`.
- **The amcharts.com demos are current**: all 303 re-imported. They use `ResponsiveMax`, as the site's demos now do, and there is one new demo, "London's Busiest Roads" (`examples/maps/london-traffic-map`). Our two hand-written examples (column chart with patterns, Map Sankey) use `ResponsiveMax` too.
  - `npm run build:examples` takes the demo list from the site's demos sitemap instead of a list in the scraper, so new demos are found. With `-- --changed` it scrapes only the demos changed on the site since our copy, and it reports examples whose demo is gone.
- **A maintainer guide:** `AGENTS.md`, with the rules for what the skill and the server say, the docs copy and how to make changes, and `docs/architecture.md`, with how the server is built. `CLAUDE.md` imports `AGENTS.md`, and the skill repo has its own `AGENTS.md`.
- **Methods in the API reference.** A class page lists its own public methods with their signatures, descriptions, parameters and return values, its static methods (`Color.fromHex()`, `JSONParser.parse()`…), and its inherited methods by name, per declaring class: e.g. `ValueAxis` has `zoomToValues(start, end, duration?)`. The reference grows from 2.1 to 2.5 MB.
- `scripts/generate-reference.cjs --defaults-json <file>` also writes every class's resolved setting defaults (class, theme, `@default` or code fallback, with the theme rule each came from) as JSON, for other generators such as the docs site's class reference; `--defaults-only` writes just that file.
- 8 new tests (107).

### Changed
- **The skill describes only the latest release.** Version history is out of the skill, the references and the cursorrules copy: "since 5.x" and "fixed in" notes, "(5.21.0)" tags, the release blocks from 5.20.6 to 5.21.5, pitfalls for fixed bugs and workarounds no longer needed. What those blocks described and still holds is in the body as current behaviour. One "New in 5.22.0" list stays. Version numbers remain only where they decide what code to write: the framework packages' minimum versions and the CDN pins. SKILL.md is 14% smaller.
  - Critical rule 16 no longer has a caveat for versions before 5.22.0: every chart gets `Animated` and `ResponsiveMax`.
  - JSON: palette colors in a data row are references, read when the row and the object holding them are marked `"__parse": true`, which the serializer writes and a hand-written config needs.
  - `root.timezone` is in "Root element setup".
  - The candlestick-on-a-`ValueAxis` wick workaround is out: it is a library bug, reported to the library team.
- **The docs copy is from the live site.** The 136 pages left from the October HTML scrape are re-imported from docs.amcharts.com's Markdown: code in fenced, labelled TypeScript and JavaScript blocks instead of two unlabelled copies run into the text (121 pages had that). Every code line of the docs source is present. Our hand-added notes stay only where they state current behaviour that the page and the skill lack, without version history. Two live statements that are wrong for 5.22.0 are corrected in our copy and reported: string dates without `dateFormat`, and SVG in the amCharts 4 migration guide.
- **Search hits name their parent section.** Long skill sections are searched by their subsections (since 1.9.5): json.md's "The rules" and map.md's "Series types". A hit on one of those subsections now shows the section it belongs to, e.g. "JSON Configs — Writing a Chart as JSON → The rules → 7. Bullets" instead of "… → 7. Bullets". This applies to `search_all` and `search_docs`. The `get_section` call in the hit still takes the subsection heading alone.

### Fixed
- `search_docs` no longer ends the title of a section without a heading (SKILL.md's opening) with a bare "→".
- **Claude plugin: SKILL.md's jsDelivr `<script src>` block is a sentence.** The plugin directory refused 1.9.5 with "Package registry redirected" on SKILL.md, without naming a line. The directory's validation passes once the block is a sentence, so SKILL.md now gives the same jsDelivr folder and file names in one, as the references do. The guidance is unchanged.

## [1.9.5] - 2026-11-16

### Added
- **amCharts 5.22.0 and geodata 5.2.0** (both released 2026-11-16). The skill, the API reference (1,394 pages), the 62 JSON configs and the geodata index are generated from or checked against them:
  - **ResponsiveMax on every chart.** Every code example starts with `Animated` and `ResponsiveMax`, with a palette or `Dark` after them, and so do the answers `get_quick_start` builds from the examples. A new critical rule says so, with its exceptions: a `Micro` sparkline keeps `Micro` alone, and before 5.22.0 the theme is left out (in React Native, before react-native 5.0.3, which loads 5.22.0). `<am5-chart>` and the framework packages' theme lists include it.
  - **New settings:** `autoLabels` on axis renderers and series, `autoFit` on legends, `autoHide` on chart scrollbars, and `keepInView` on axis labels.
  - **Right-to-left charts in one setting:** `am5.Root.new("chartdiv", { direction: "rtl" })` draws text right to left and lays out legends from the right. It can also be set in a JSON config's `root` section. Containers take `direction` too.
  - **JSON configs are read as data:** what refs and properties can reach, the `root` section, and `trusted: true` for your own configs. This covers the framework packages' `config` prop too.
  - **Script files on npm CDNs:** the npm package has them in `dist/`, so jsDelivr and unpkg serve them where only npm CDNs are allowed, e.g. AI chat sandboxes and strict CSPs. Geodata 5.2.0's maps and globe images are on unpkg only, not jsDelivr. `list_geodata` and `get_quick_start` give these paths.
  - **The "New in 5.22.0" list,** including Gantt speed, pie, pyramid and pictorial labels, and the fixes that retire two pitfalls: `LinearGradient` rotation and an empty `ColorSet`.
- **amCharts 5.21.5:**
  - `renderToSVG()` for design tools, with `includeNonExportable`;
  - theme colors saved as references in JSON data;
  - a bare `import "@amcharts/amcharts5/element"` works with esbuild;
  - react-native 5.0.2.
- **More from the skill,** from a blind benchmark of AI agents and from user suggestions, checked on 5.21.5:
  - legend values without a cursor and number formats;
  - performance: no animation, streams, large data, large scatter plots;
  - loading and bundling sizes, re-measured on 5.22.0;
  - series colors, stock chart styling and a bar chart race;
  - treemap group headers and one-level clicks;
  - Sankey link colors and highlighting;
  - heat legend labels and placement;
  - map live updates, textures, no-data tooltips and screen/geo coordinates.
- **Search:**
  - Long skill sections are searched by their `###` subsections.
  - `search_all` and `search_docs` quote the best-matching lines past the excerpt.
  - Results limited to the skill point to `search_all`.
- **Tools,** from an audit of every skill example and tool:
  - `get_quick_start` returns a runnable example from the chart's reference, picked by the asked type, with ES module imports for `esm`. It notes when no example shows that type, and handles JSON and UI-element requests.
  - `list_geodata` finds short file names (`usaLow`, `ukLow`) as that one map, and puts an exact name first.
  - `get_api_reference` takes names like `am5xy.XYChart`.
  - `get_section` finds bold lead-ins.
  - `get_chart_reference` trims its input and takes names of several words, e.g. " Word Cloud ".
- **Docs:** 34 pages re-imported from docs.amcharts.com as Markdown, with their code fences. Two of them are new: the ResponsiveMax theme and Responsive charts. The AI pages now offer the ChatGPT plugin. `scripts/import-docs-md.mjs` does the import and lists the hand-added lines a new page may lack.
- **README:**
  - the amCharts 5 plugins for Claude and for ChatGPT, each bundling this server and the skill;
  - Install in VS Code and Add to Cursor buttons.
- 28 new tests (99).

### Changed
- Gantt loads `plugins/colorPicker.js` before `gantt.js`: gantt.md Example 1, the module map and the pitfall.
- The OpenAI plugin's `mcp.json` declares the server's auth type (none), which OpenAI's portal now requires.
- The plugin README links the licenses page at amcharts.com/pricing/.

### Fixed
- **Tools:**
  - `get_core_reference` states SKILL.md's real size.
  - `maxResults` is kept within 1 to 50.
  - `list_examples` takes categories in any casing.
  - `get_doc` and `get_example` print the page title once.
- **Skill,** from two audits of its 5.22.0 claims:
  - the `(#,###s)` format;
  - drill-down with `worldSeries.zoomToDataItem`;
  - pie colors from `series.get("colors")`;
  - `zoomToGeoPoint()` centering;
  - GeoJSON properties need `valueField`;
  - scrollbar margins by direction;
  - `autoLabels` on every axis renderer.
- **Skill: `keepContrast`** can move Adaptive's `baseColor` and `baseColor2`, so the first color is then not exactly the brand color. In Monochrome it moves the end of the shades nearest the background.
- **Docs copies:**
  - treemap padding;
  - `interpolationDuration` and `stateAnimationDuration` are in milliseconds;
  - `#,###` gives `1,000`, and a negative `(-1,000)`;
  - four reference anchors;
  - a dropped animations note.

## [1.9.4] - 2026-10-25

### Added
- **The server describes itself.** Its info now has a title ("amCharts 5"), a description, a website (the MCP docs page) and an icon, besides the name and version (fields of the MCP 2025-11-25 spec). Clients that read them can show them on a connector's card.
  - The hosted server serves the icon at https://mcp.amcharts.com/icon.png (256×256). `server.json` uses it too, so the MCP registry no longer loads the icon from the old WordPress theme folder.
- **Pasted amcharts.com links lead to their content.** Figma, for one, invites users to paste "a link from amCharts" as context. A model may try such a link in any tool, so each one points to the call that returns it:
  - `search_all` and `search_docs`: a demo address answers with its `get_example` call; a docs address with its `get_doc` call, or with `get_section` when the link names a section (new `#date-formats` or old `#Date_formats`); a reference address with its `get_api_reference` call. Words besides the link are searched as usual, under the pointer.
  - `get_doc` with a demo address returns the demo's example. `get_example` with a docs address points to `get_doc`.
  - An amCharts 4 demo address says so, and names the amCharts 5 example of the same name if there is one. An amCharts 4 docs address says so too.
  - A docs address the server has no page for says so, instead of searching for the address's words. The docs home (`https://docs.amcharts.com/v5/`) points to `get_core_reference`.
  - Other amcharts.com addresses (e.g. the CDN's) are passed over: the first demo or docs link in the text counts. A link in backticks, bold or Markdown link brackets is read without them.
  - The tool descriptions say that addresses work.
  - Every v5 demo on amcharts.com now resolves: 302 of 302.
- **9 new examples,** the demos added to amcharts.com since the last import: Flame Chart, Network Waterfall Chart, Time Zones & Daylight Saving, CPU and Memory Timeline, Rotating Moon, Saturn and Its Rings, Jupiter and Its Moons, Mars Landing Sites, Radial Ridgeline Chart.
- README: how to add the server in Figma Make and the Figma agent.
- 9 new tests (71).

### Fixed
- Two docs sections that 1.9.3 treated as gone were only renamed on the new site. Links to them now open the section again: the stock chart's "Adding panels" (now `#panels`, in 12 links in the stock examples) and the axis ranges page's "Bullet" (`#Bulltet` on the old site, a typo; in the images page). `scripts/docs-links.cjs` keeps them in a hand-made table, which `npm run map:docs-anchors` doesn't overwrite.

## [1.9.3] - 2026-10-25

### Changed
- **Docs links point at docs.amcharts.com.** The amCharts docs moved there from www.amcharts.com/docs/v5/. The old addresses redirect, but the redirect drops the section anchor, and the new site writes its anchors differently (`#Global_events` became `#global-events`).
  - About 5,700 links in about 1,800 files are rewritten: the docs, the examples, the API reference, the skill, both plugins' metadata, `server.json` and the OpenAI listing.
  - All 2,122 distinct links were checked against the live site. Each page answers without a redirect, and each anchor exists on its page.
    - Most anchors take the new site's usual form. 143 needed the page's actual id. 11 point at sections that no longer exist, so those links open the page.
    - 20 old paths that the new site redirects now link straight to the new path, e.g. `concepts/states/` → `concepts/settings/states/` and `getting-started/hierarchy/` → `charts/hierarchy/`.
  - Pages the new site has no redirect for are mapped by hand:
    - `charts/stock-chart/` → `charts/stock/`
    - `charts/timeline-chart/` → `charts/timeline/`
    - `concepts/using-formatters/` → `concepts/formatters/`
    - `concepts/common-elements/polygon/` → `…/graphics/`
    - and, from the library's typings and examples: `themes/`, `concepts/cors/` and `tutorials/creating-translations/`.
    - `reference/datalist/` → `reference/listdata/`: the data page's "full class reference" link had a typo, and no DataList class exists. The docs have fixed it the same way.
  - Seven of the docs' own pages linked to four pages the docs site doesn't have. The docs have fixed them, and our copies follow:
    - the three formatting pages: `concepts/formatters/in-line/` → `concepts/formatters/text-styling/`;
    - `charts/percent-charts/percent-series/`: the percent charts page now links to pie series; the sliced chart page links to the Data page for setting data and to funnel series for slice colors;
    - the value axis page: `retaining-y-axis-zoom-after-data-update/` → `tutorials/retaining-y-axis-zoom-after-data-update/`;
    - the net load page: `tutorials/advanced-use-of-net-load-utility/` → its own "Specifying data user" section.
  - Still dead: the `source:` of about 160 internal classes in the API reference. The docs site doesn't document those classes.
  - `scripts/docs-links.cjs` does the rewrite. `npm run map:docs-anchors` rebuilds its anchor and redirect tables from the live pages, and can scan another repo too; the library used it for its own links. The reference generator uses it for the typings' `@see` links, which still point at the old address in amCharts 5.21.4.
  - `npm test` now fails if an old docs link comes back (`scripts/check-docs-links.js`).
- **`get_doc`, `get_section` and `get_api_reference` take docs.amcharts.com addresses:** a page (`https://docs.amcharts.com/v5/concepts/events/#adding-a-handler`), its Markdown (`…/concepts/events.md`) or a site path (`/v5/concepts/events`). The old www.amcharts.com/docs addresses still work. 3 new tests (62).
- `scripts/scrape-docs.js` is marked out of date: it reads the old WordPress HTML. The new site serves each page as Markdown and lists them in `docs.amcharts.com/v5/llms.txt`.

## [1.9.2] - 2026-10-23

### Added
- **amCharts 5.21.4, and the framework packages' new versions** (react 5.0.1, vue 5.0.2, angular 5.0.1, svelte 5.0.3, react-native 5.0.1; the web ones need amCharts `^5.21.4`). Skill and `cursorrules`:
  - `resources` gives a JSON config the geodata and locales it names when they aren't globals (npm imports). It works in `JsonParser.parse()`, `ChartSerializer`, `<am5-chart>` (`element.resources`) and the packages' `resources` prop.
  - Without `resources`, `ChartSerializer` copies a pack into the config whole (about 250 KB for worldLow).
  - Themes with settings: `[am5themes_Adaptive, { baseColor: "#4150a0" }]`, also as JSON in the element's `themes` attribute.
  - A "New in 5.21.4" entry in Recent API changes.
  - Common pitfall 43: a JSON-config map that draws nothing with npm imports.

  Each was checked against the published 5.21.4 packages:
  - with npm imports: esbuild bundles of React, Vue and Svelte, the element, a locale, and a serialize/parse round trip;
  - with the CDN script version.
- **The API reference is generated from 5.21.4.** That adds `resources` to the parse settings, the ChartSerializer settings and `ChartElement`, plus two new pages, `ChartElementTheme` and `IChartElementThemeClass`. The 62 JSON configs also come from 5.21.4.

### Changed
- **`<am5-chart>` with npm: call `defineChartElement()`.** The skill and the element's docs page now recommend `import { defineChartElement } from "@amcharts/amcharts5/element"; defineChartElement();`. esbuild drops a bare `import "@amcharts/amcharts5/element"`: it doesn't read the brace pattern the package's `sideEffects` uses, so the element was never defined. The call does nothing if the element already exists.
- The `LinearGradient` rotation and empty-`ColorSet` notes now say "still in 5.21.4"; that code didn't change.

## [1.9.1] - 2026-10-23

### Added
- **`plugin/`: an amCharts plugin for Anthropic's plugin directory.** It bundles the amCharts 5 skill with the hosted MCP server (`.mcp.json` → `https://mcp.amcharts.com/mcp`). The README is provider-neutral and summarizes the Privacy section.
  - `npm run build:plugin` generates it from the skill submodule and package.json: `plugin.json` (version = package version), `.mcp.json`, `skills/amcharts5/` and `LICENSE`. `README.md` and `icon.png` are handwritten.
  - `npm test` fails if the copy is stale.
  - `claude plugin validate ./plugin --strict` passes.
  - Not part of the npm package.
- **`npm run build:openai`: the same plugin for OpenAI's plugin directory** (ChatGPT, Codex), in the portable Agent Plugins format.
  - It writes `dist/openai-plugin/` and `dist/openai-plugin-<version>.zip` for the upload. dist/ is gitignored.
  - Contents: a root `plugin.json`, `mcp.json` (streamable HTTP), the skill, README, LICENSE and `assets/icon.png`.
  - `plugin.json` carries the listing (`extensions["com.openai"].interface`), the review test cases (5 positive, 3 negative) and the release notes. All of it comes from `scripts/openai-listing.json`.
  - The script fails if a listing field breaks OpenAI's limits, a test case is incomplete, or a listing URL doesn't answer 200. It warns while the review's demo video URL is missing.
  - Both manifests validate against the Agent Plugins 1.0.0 schemas.

- **JSON configs: a new skill reference.** `references/json.md` (`get_chart_reference("json")`) teaches the exact JsonParser format:
  - `type` / `settings` / `properties` / `children` / `refs`, templates, data, `#refs` and escaping, colors, percents and layouts, `@root` / `@colors`, bullets, maps (geodata globals, `projectionName`, heat rules), root and locales;
  - what a config can't hold, and a table of common mistakes;
  - one complete config each for XY, pie, Sankey and treemap, each built in the browser on 5.21.3 and opened in Chart Maker;
  - with npm, the geodata and the locale a config names go in `resources` from amCharts 5.21.4 (the parser, `<am5-chart>` and the framework packages), or in a global before 5.21.4;
  - a "Maps" section (`get_section("json", "Maps")`): a world map colored by value, and a few countries highlighted through their data rows or with a second series using `include`. Each map config was also built through `<am5-chart>`;
  - delivery: `<am5-chart>`, Chart Maker links (also `gz.`), the framework packages' `config` prop.

  It comes from a test where an assistant using the plugin invented `{ "chart": …, "series": … }`, which Chart Maker rejected. SKILL.md, every chart reference and `cursorrules` (a compact section) point to it. The `<am5-chart>` element page points to its complete configs and maps.
- **Patterns per column.** These came from an eval where a model set `templateField` on the series, and from a ChatGPT answer whose stripes matched the column color:
  - `references/xy.md` "Different pattern per column": a pattern per data row through `templateField` on `series.columns.template`, plus the pitfalls, each checked in a browser on 5.21.3:
    - pattern color vs. what shows in the gaps;
    - no `color` draws black;
    - `angle`, not `rotation`, for LinePattern lines;
    - patterns made in adapters;
    - the JSON row form.
  - A new example, `column-bar/column-chart-with-patterns`.
  - SKILL.md Common pitfall 42: `templateField` goes on the template, not on the series.
- **The npm package's 62 JSON configs, served as examples** (`list_examples("json-configs")`, `get_example("json-configs/flow-sankey")`).
  - `npm run build:json-configs` makes one page per config from the pinned `@amcharts/amcharts5` (`examples/<name>/config.json`), listing the CDN scripts it needs. Gantt needs `xy.js` and `plugins/colorPicker.js`, which the npm index doesn't list.
  - All 62 parse in the browser from only their listed scripts.
  - `check-examples` checks that each is valid JSON with a top-level `type`.
- **README: Claude users can add amCharts 5 from the Connectors Directory** (https://claude.ai/directory/amcharts), and the amCharts 5 docs are also on Context7 (`/amcharts/amcharts5`).
- **README: ChatGPT setup through Plugins** (chatgpt.com/plugins → + → Add custom MCP server, no authentication, Create as a plugin), which also works on the Free plan.
- **amCharts.com addresses work in the path-taking tools:**
  - `get_doc`, `get_section` and `get_api_reference` take a docs URL (`https://www.amcharts.com/docs/v5/concepts/events/#…`) or a site path (`/docs/v5/…`);
  - `get_example` takes a demo page URL (`https://www.amcharts.com/demos/sankey-diagram/`), a path without `examples/`, or a unique example name.

### Changed
- **Long references come as an overview first.** In an eval, the references were half of all the input tokens an answer used, because every later step re-reads them.
  - `get_chart_reference` and `get_core_reference` answer a file longer than 12,000 characters with its first parts, in order, up to 12,000 characters, then a list of the other parts with their sizes. Today these files are SKILL.md, map, xy, json, stock, pie, hierarchy, radar, flow, wordcloud, timeline and gantt. SKILL.md goes from 104k to 13k characters, and map from 95k to 13k.
  - A part is a `##` section or, in a section over 6,000 characters, one of its `###` subsections. The worked examples are always listed, not shown.
  - `full: true` returns the whole file, as before.
  - `get_section` now also takes a `###` subsection heading and returns just that subsection. An exact `##` heading comes first, then an exact `###` heading in a section the overviews split, then the old substring match on `##` headings, then on `###`.
  - `get_api_reference` is unchanged: only 2 of 854 classes pass 12,000 characters, and their settings table can't be split.
- **Search indexes a JSON config page by its description, tags and class names, not by the config.** The configs repeat setting names dozens of times, and the boilerplate every config page shares would outrank the skill's JSON reference. Each page is still returned whole. Tests check that `search_all("amCharts JSON config")` finds the reference first and that setting searches still reach the API reference.
- **Tool titles are also in `annotations.title`.** Claude's directory portal reads them from there. Each tool keeps its top-level `title`, written once through a `registerTool()` wrapper. The tools/list test requires both. Deployed to the hosted server on 2026-10-22.
- **Tool and parameter descriptions state facts, with no instructions to the model,** as Claude's connector review criteria ask. The imperative cross-tool lines ("use X first", "read this first", "prefer …", "omit to …") and the all-caps emphasis are reworded, with the same meaning. Deployed to the hosted server on 2026-10-22.
- **The `maps/map-with-patterns` example draws its line patterns with `angle`, not `rotation`.** `rotation` turned the whole pattern tile, and its seams showed as broken lines.

## [1.9.0] - 2026-10-22

### Added
- **amCharts' framework packages** (`@amcharts/amcharts5-react`, `-vue`, `-angular`, `-svelte` and `-react-native`, 5.0.0, released 2026-10-22):
  - **Skill:** a new "Frameworks" section in `SKILL.md` and `cursorrules` replaces the old disposal snippets. It covers:
    - each package's API, for a chart in code and a chart from a JSON config;
    - deps versus updating data through `result`, and the SVG renderer;
    - where the license key goes, and server rendering (Next.js, Nuxt, SvelteKit, Angular SSR, React Router and Astro, Remix 3);
    - unit tests, and React Native's string code, `data` and `post()`;
    - a fallback for apps without a package.

    The "Disposal" section of each chart reference now points to it.
  - **Verification:** the React, Vue and Svelte snippets were bundled with the published packages and run in Chromium. They draw; new data updates the chart without making it again; deps and `watch` rebuild it; teardown disposes it. The Angular and React Native APIs were checked against the packages' typings.
  - **Docs:** the integration pages were re-scraped:
    - Integrations, React, Vue, Angular, Next.js, Nuxt, SvelteKit, React Router (Remix 2), Jest, Cypress, Ember.js and `<am5-chart>`;
    - two new pages, React Native and Remix 3;
    - the SvelteKit and Remix pages moved to the site's new paths, `getting-started/integrations/sveltekit` and `getting-started/integrations/remix`.
  - **`get_quick_start(format: "esm")`** ends with a note on putting the chart code in the framework package's setup function.
- **amCharts 5.21.3** (2026-10-21):
  - **Skill:**
    - ColorSet `repeatLightness`: repeat rounds 10% lighter in the themes that reuse their colors, and how to turn it off;
    - `"@colors.getIndex(n)"` in JSON configs;
    - per-item data-item loops in the serializer;
    - the map projection fixes.
  - **API reference** regenerated from 5.21.3.
  - **Verification:** every new claim was run in a browser against the 5.21.3 CDN.
- **Tool titles and annotations, for the agent directories** (Claude Connectors, OpenAI). Every one of the 12 tools now has a human-readable `title`, e.g. "Search docs", "Get core reference (setup, themes, pitfalls)" or "List geodata (map files)". Each also carries `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true` and `openWorldHint: false`: every tool only reads the bundled content, with no writes and no network calls. Tools are registered with `server.registerTool()`, so `title` is top-level in `tools/list`. The Worker shares the same registration.
- **MCP registry entry:** `server.json` lists the hosted server (`remotes`: streamable HTTP at `https://mcp.amcharts.com/mcp`) next to the npm stdio package. It also gains a display `title` ("amCharts 5"), a `websiteUrl` (the amCharts MCP docs page) and an icon (the amcharts.com tile, 558×558 PNG).

### Changed
- **`scripts/scrape-docs.js` keeps code blocks and tables:**
  - The docs site writes code as `<pre class="wp-block-code code-TypeScript">` with no `<code>` inside, so the scraper turned every code block into escaped prose (`import \* as am5`). Code blocks are now fenced, with their language.
  - Tables are now markdown tables (a `colspan` cell is padded with empty cells); each cell used to land on its own line.
  - `scripts/clean-all.js` now closes a code block only on a fence as long as the one that opened it. The scraper writes 4+ backticks for code that contains ```. The split is unchanged on all 1,848 existing files.
  - Only the integration pages are re-scraped in this release. Many other pages carry hand-written version notes that the live site lacks, so a full re-scrape needs a three-way merge.
- Two skill notes were checked against 5.21.3 and still hold: the `LinearGradient` `rotation` bug and the empty-`ColorSet` crash.

- **Hosted server: idle sessions are deleted.**
  - A session's Durable Object storage is deleted 24 hours after its last request. This covers the stored MCP initialize message (the AI app's name and version) and stream bookkeeping.
  - Until now, it was deleted only when the app ended the session.
  - The cleanup ends the session the way a client's `DELETE` does, so its ID gets 404 at once. Each request re-arms it.
  - The `IDLE_TTL_SECONDS` var overrides the 24 hours, e.g. for tests.
  - Tested with `wrangler dev`: busy sessions stay; idle ones answer 404 and their storage is empty.
- **Hosted server: Workers invocation logs are off.** The `agents` library forwards each MCP request body to the Durable Object in the `cf-mcp-message` header, so per-request logs could hold tool arguments. Console output (errors and warnings) is still logged. A malformed legacy SSE message is now rejected (400) before the library would log its parse error, which can name fields from the request body.
- **README:** a new "Privacy" section on what the hosted server keeps, and for how long; the Security section matches it.

### Note
- 1.8.1 (the tool titles, annotations and registry entry above) was never published; it ships in 1.9.0.

## [1.8.0] - 2026-10-18

### Added
- **amCharts 5.21.1 and 5.21.2** (2026-10-13 and 2026-10-14) in `SKILL.md`, `cursorrules`, the chart references, the served docs and the API reference. Every new skill snippet was run in a browser against the 5.21.2 CDN.
  - **New API:**
    - the `warning` interface color;
    - `am5.Color.interpolateColors()`, for scales through any number of colors;
    - heat-rule `stops` and HeatLegend `colors`;
    - the Adaptive/Monochrome settings `interleave`, `mapShade` and `keepContrast`;
    - the ColorSet `step` fix for themes that reuse their colors.
  - **5.21.1 fixes that change what code should do:** `root.timezone` speed and daylight-saving fixes. Also: string dates in `dateFields` without a `dateFormat` were all read as 1 January 1970 before 5.21.1; PeriodSelector/DateRangeSelector now follow `root.timezone`; and fixes for charts in CSS-scaled containers, a `zoomLevel` set before the map loads, MapSankeySeries `linkColorMode`, and `RadialGradient`.
- **`list_geodata(filter?)` tool (12 tools).** It finds map files by name, with each map's CDN path, global name, ES import and Low/High/Ultra variants. It covers 671 maps, including the region packs and all four US congressional packs (`congressional`, `congressional2022`, `congressional2025` and `congressional120`).
  - `npm run build:geodata` builds the index (`extended/geodata/index.json`) from `@amcharts/amcharts5-geodata` 5.1.6. The script fetches the package on demand; it is not a devDependency, because it unpacks to 355 MB.
- **22 suggestions in the skill**, each verified against the 5.21.2 source or in a browser first. Among them:
  - pie and XY data items redraw from `valueWorking` / `valueXWorking`, so to move a point set those too, or use `data.setIndex()`;
  - `dataItem.bullets` is a property, not a setting;
  - a Label needs `populateText: true` for `{placeholders}`;
  - a state's `"default"` keeps the value it first replaced;
  - `LinearGradient` `rotation` only renders correctly from 0 to 90, which is a library bug; reverse the stops instead;
  - `goHome()` on a globe needs `homeRotationX` / `homeRotationY`, and `autoHome` needs `homeZoomLevel`;
  - `zoomStep` is a multiplier, and wheel zoom uses it;
  - `zoomToValues()` right after changing `min` / `max` uses the old range;
  - the candlestick wick on a ValueAxis X;
  - the equal-scale XY pattern;
  - map lines carry a height per coordinate;
  - where a raised map point lands on screen;
  - day and night on the Moon;
  - the corrected US congressional geodata paths.
- **New example:** `maps/globe-with-raised-parallels` (294 examples).
- **API reference** generated from 5.21.2. The `Color` page now lists its static methods, including `interpolateColors`.

### Changed
- **Search ranking rewritten.** `search_docs` and `search_all` now share one ranking:
  - rare terms weigh more than common words;
  - identifiers in example code are indexed (`strokeSettings`, `createAxisRange`, …);
  - a title that matches most of the query lifts its page or example;
  - long sections no longer win on length, and one page can't take every slot;
  - `search_docs(scope: "all")` now includes examples.

  For example, the exact strokeSettings example moved from rank 36 to 1, "stacked column chart" from 32 to 1, and "template fields" from 55 to 1. A search takes 1–6 ms after a one-time index build.
- **Examples refreshed from amcharts.com.** About 40 demos changed upstream.
- **Docs:** the heat rules and heat legend pages were refreshed, with notes for the 5.21.2 colors and themes and the 5.21.1 timezone changes.
- **Dev tooling:** wrangler `^4.151.1` and agents `^0.28.1`. `npm audit` now reports 0 vulnerabilities, dev included. The Worker was tested locally over `/mcp` and `/sse`.
- **Removed:** the unused `extended/reference-generated/` and its mentions.

### Fixed
- **Skill settings audit.** Every setting the skill uses was checked mechanically against the generated reference; 2,396 uses were checked and 11 real problems fixed:
  - **Never drew:** the timeline milestone bullet passed `children` as a setting.
  - **Wrong example:** the "CORRECT" `XYChartScrollbar` example passed axes the scrollbar has no settings for.
  - **Settings that don't exist:** corner radii on radar `Slice` and timeline `Polygon` columns.
  - **Wrong defaults:** Gantt `excludeWeekends` is `true`, SpiralChart radii are 20% / 60%, PieSeries angles are −90 / 270, FunnelSeries `bottomRatio` is 0 (and its meaning was inverted), and FunnelSeries `orientation` has a default.
  - **False claim:** that MapChart has no `colors` setting.
- **Skill:** a series-level `fillGradient` only reaches bullets, so the area/column example is rewritten to use `fills.template`.
- **Docs:**
  - String dates without `dateFormat` are parsed by the browser's `Date` (the upstream text said otherwise).
  - The congressional-map example loaded a file that does not exist.
  - The interface-colors table lacked `primaryButtonDisabled` and `primaryButtonTextDisabled`.

### Not adopted
- **Two suggestions dropped as false on 5.21.x:** "`visible: false` on a map bullet doesn't stick", and "don't combine `clickZoom` with `toggleKey`".
- **On hold until published:** the framework packages (React, Vue, Angular, Svelte, React Native).

## [1.7.1] - 2026-10-08

### Security
- **`@modelcontextprotocol/sdk` raised to `^1.32.1`** (was `^1.12.1`). Security scanners judge a package by the oldest version its range allows, and 1.12.1 has four high advisories: GHSA-345p-7cg4-v4c7, GHSA-w48q-cv73-mx4w, GHSA-8r9q-7v3j-jr4g and GHSA-6qxp-vccf-f47h. 1.32.1 has none.
- **The Worker uses the same SDK.** An npm `overrides` entry makes the Worker's `agents` dependency, which pins the SDK exactly, use 1.32.1 too. Tested locally with `wrangler dev`: all 11 tools and the SSE endpoint behave as on 1.29.0.
- **Smaller runtime surface:**
  - `jsdom` and `turndown` moved to devDependencies, since only the maintainer scrapers use them.
  - `zod`, imported by the server but previously not declared, is now declared (`^3.25 || ^4.0`, as the SDK requires).
  - The runtime dependencies are now just the SDK and `zod`; `npm audit --omit=dev` reports 0 vulnerabilities.
- **`generate-reference.cjs` no longer takes `--force`.** It never deletes a file it did not write, and stops if the output folder holds one.

### Added
- **A "Security" section in the README:**
  - every tool is read-only;
  - the hosted endpoint has no authentication by design: public documentation, no accounts or user data;
  - what the Worker keeps: Durable Object session state, and Cloudflare request logs;
  - the local package makes no network requests;
  - the scripts are not shipped;
  - where to report a vulnerability.

### Fixed
- **README:** the tools table now lists `get_api_reference`, and its counts are current.
- **Skill:** the PatternSet note says "elements after the 17th got no pattern" again, which was exact. 1.7.0 had changed it wrongly.

## [1.7.0] - 2026-10-08

### Added
- **amCharts 5.21.0** (2026-10-08) in `SKILL.md`, `cursorrules`, the chart references, the served docs and the API reference. Every identifier was checked against the 5.21.0 source and typings, and every new skill snippet was run in a browser against the 5.21.0 CDN.
  - **Rendering and export:**
    - SVG rendering: `renderer: am5.SVGRenderer` and `am5.Root.defaultRenderer`; canvas stays the default and some blend modes are canvas-only.
    - `am5.renderToSVG(root | element)`; the ExportingMenu SVG item.
    - The `<am5-chart>` HTML element.
  - **Maps:**
    - `MapRasterSeries` (satellite images, day/night), `NightSeries` and `getSunPosition()`.
    - `PixelMapSeries`, including `pixelHeight`, `columnHeight` and the pixel budget.
    - MapLine `altitude`; MapPointSeries `altitudeField` and `surfaceBullets`; MapChart `autoHome`; MapPolygonSeries `clickZoom`.
  - **Core:**
    - `autoAppear` / `appearDuration` / `appearDelay`, which put the opening animation in JSON configs.
    - Root `forcedColors`, plus the keyboard and ARIA changes (`ariaExpanded`, Modal `ariaLabel`).
    - Scrollbar `outsideAxes`.
    - Serializer `@root.interfaceColors` references.
  - **Behavior changes:** a "Behavior changes (5.21.0)" list covers the Changed section and the fixes that change what code should do:
    - hidden elements no longer take space;
    - `emptyAs` leaves `0` / `false` alone;
    - Label `fillOpacity: 0`, `strokeWidth: 0` and `shadowOpacity: 0` now hide what they should;
    - heat rule `minValue` / `maxValue: 0` are honored;
    - Sunburst ignores `singleBranchOnly`;
    - StockToolbar `focusable` now defaults to `true`;
    - and others.
- **25 new docs pages.** Six cover 5.21.0: map raster, night and pixel series, SVG export, `<am5-chart>`, and the AI page. The other 19 were found in the site's sitemap and had never been scraped: the MCP page, the JSON editor, MapSankeySeries, the stock toolbar and its 12 tools, PieSeries, the category-date axis and modal popups. 27 existing pages were re-scraped: those with earlier hand edits were merged three-way, keeping every hand-added section. 9 more got hand-written 5.21.0 notes, each checked in the source.
- **9 new examples:**
  - `pixel-map`, `satellite-image-globe`, `globe-with-raised-arcs`, `globe-with-surface-bullets`, `globe-with-projected-circles`, `sankey-map-with-waypoints` and `star-atlas`;
  - `shaped-word-cloud` and `angled-word-cloud`.
- **API reference generated from the release's typings.** `npm run build:reference` (`scripts/generate-reference.cjs`) writes all 1,386 pages from the installed `@amcharts/amcharts5` package in about 10 s.
  - **Settings and defaults:** every own setting is listed. Defaults follow the library's real precedence: `_setSoft`, then theme rules (chart themes only for their own classes), then class defaults, then JSDoc `@default`, then the code fallback. Inherited settings are listed in full where the class changes their default, and by name otherwise.
  - **Also on each page:** `@since`, the import line, and pages for functions (`renderToSVG`, `getSunPosition`, `ease.*`).
  - **Facts the typings lack:** these are kept in `scripts/reference-notes.md`.
  - **Pre-existing errors corrected:**
    - 22 wrong defaults, e.g. Sankey `nodeAlign` is `"justify"`, Chord `sort` is `"none"`, Funnel `bottomRatio` is `0`, and ForceDirected strengths;
    - settings that were missing, including ISpriteSettings `y` and every 5.21.0 setting;
    - leftover raw text that sat at the top of the interface pages.
  - **Search:** it skips the names-only inherited lists, so a setting's own page ranks first.
- `npm test` gains 4 reference tests, 32 in total.

### Changed
- **All 292 demo-based examples were refreshed.** amcharts.com has rewritten its demos with a comment on almost every setting. Each demo description now has "Good for" / "Think twice when" guidance and the one-line prompt the demo answers, which helps search match requests. The one hand-written example, `maps/map-sankey-series`, is unchanged.
- **`scripts/scrape-demos.js`** reads the redesigned demo pages: the `demo-config` JSON plus `#code-out`, with HTML entities decoded. If a demo's resource list leaves out a script its code uses, the scraper adds it in load order. Five demos omitted `themes/Responsive.js`.
- **`npm run check:examples`** also fails when the code uses an amCharts global (`am5themes_X`, `am5geodata_X`, …) whose script isn't listed. The shared mapping lives in `scripts/am5-scripts.js`.
- **`scripts/scrape-docs.js`** scrapes 166 URLs, up from 142, and takes an optional list of pages to refresh only those.
- **Removed:** `scripts/scrape-reference.js`, `clean-reference.js` and `add-inheritance-notes.js`, replaced by the generator.
- **New devDependencies:** `typescript` and `@amcharts/amcharts5`, pinned to exact versions for the generator. Nothing is added to the published package.

### Fixed
- **Skill and docs claims disproved at runtime on 5.20.8 and 5.21.0:**
  - a bullet heat rule never broke `ChartSerializer`, so that caveat is removed;
  - Venn slice hover states do round-trip, and only `hoverGraphics` is lost;
  - a `ZoomableContainer`'s contents are saved since 5.21.0, but its `ZoomTools` then targets a copy.
- **Serializer notes updated for 5.21.0:** endless data-item loops, hidden series, plot-container elements, `Date` values and a series placed straight in `root.container` are now saved.

### Security
- **Lockfile updates:** `proxy-addr` 2.0.8 (GHSA-jqcg-44mw-7w3h, critical) and `source-map-js` 1.2.2 (GHSA-68fv-2mgg-jv7q), both runtime dependencies.
- **`@modelcontextprotocol/sdk` left at 1.29.0 in the lockfile.** GHSA-6qxp-vccf-f47h affects the SDK's OAuth client, which this server does not use. The Worker's `agents` dependency pins the SDK exactly (0.16.2 needs 1.29.0, and the latest 0.27 needs 1.30.0), so bumping the SDK alone would split it into two copies inside the Worker. npm installs are unaffected, because the published package declares `^1.12.1` and fresh installs get the latest SDK.
- **Remaining dev-only advisories** (`sharp` and `sprintf-js` via wrangler/miniflare and `agents`) need breaking upgrades of those tools and are not part of this release.

## [1.6.0] - 2026-09-29

### Fixed
- **36 of the 284 examples served JavaScript that did not parse** (e.g. `candlestick-ohlc/candlestick-chart`, most stacked-area and sankey demos, `timeline/infinity-timeline`): `get_example` returned code that threw a `SyntaxError` before the chart was created. `scripts/clean-examples2.js` unescaped the demo code a second time after `JSON.parse` had already decoded it, turning `\n` and `\"` inside string literals into raw line breaks and bare quotes. The code is now used as parsed, and every example was re-scraped and re-cleaned. All 284 parse, and all run in headless Chromium against the amCharts 5.20.8 CDN except three whose upstream demos are broken on amcharts.com too (two load data from a dead `s.cdpn.io` bucket, one uses an undefined `homeButton`).
- **Example descriptions:** inline `<style>` / `<svg>` markup from demo pages leaked CSS into six map examples; HTML entities (`&nbsp;`, `&rarr;`, numeric) were left undecoded while `&amp;lt;` was decoded twice; indented lines rendered as markdown code blocks.
- `maps/map-sankey-series` had no HTML, CSS or "Required resources" section, so it did not say which scripts to load.
- **Pre-existing errors in the docs and reference:**
  - The phantom `ChartSerializer` setting `includeProjection` is removed; it does not exist.
  - `includeStates` / `includeAdapters` default to `true`, not `false`.
  - Projections set by name or with a bundled `am5map.geoXxx()` factory do round-trip; the docs listed all projections as unsupported.
  - `am5.ease.pow` was listed as a plain easing, but it is `pow(t, e)` and returns `NaN` without an exponent.
  - A plain `Serializer`'s `functionsAs` defaults to `"string"`.
  - Missing defaults were added for `clipFront`, `stateAnimationDuration` and `stateAnimationEasing`.
  - `latitudeField` was described as longitude.
  - A missing `to` row was added to `AnimationOptions`.
  - An unterminated string was fixed in the serializer's custom-label sample.
- **Security:** `npm audit fix` cleared 19 advisories (11 high, e.g. `fast-uri`, `undici`, `hono`) in transitive dependencies of the MCP SDK and `wrangler`. This changes only the lockfile.

### Changed
- **Examples refreshed from amcharts.com (2026-09-29).** Besides the 36 fixes, about 80 demos that amCharts has rewritten since the March scrape now show current 5.20.x code: `SerialChartContainer` for hierarchy / flow / venn / word cloud, `colorByDataItem`, map points on lines as data rows, and declared `animations`.

### Added
- **amCharts 5.20.6 – 5.20.8** (2026-09-16 to 2026-09-23) in `SKILL.md`, `cursorrules`, the chart references, the served docs and the API reference. Everything was verified against the 5.20.8 source and npm typings, and the new snippets were run in a browser:
  - **New API:**
    - The `animations` setting on every element: animations described as data, which round-trip through JSON. It is new page `reference/ideclaredanimation`.
    - `ChartSerializer` / `Serializer` `runningAnimations`.
    - `am5.ease.byName()` / `easingInfo()`, with new page `reference/ieasinginfo`.
    - Series links: `urlField` / `linkTarget` / `openUrl()` and the data item's `url`.
    - `MapPointSeries` `lineIdField` / `positionOnLineField` / `autoRotateField` / `autoRotateAngleField`, so points on lines can be plain data rows.
    - An auto-rotating point turns to face its travel direction.
  - **Version-tag note:** the 5.20.8 additions carry `@since 5.21.0` in the typings and in the live API reference, but ship in 5.20.8. They are documented as 5.20.8.
  - **Behavior changes:**
    - Series data no longer has to follow `CategoryAxis` order.
    - Log axis labels use round powers of ten.
    - `axisHeader` content added later gets room.
    - A `Container` `background` `templateField` reads the data item.
    - `CSVParser.parse("")` no longer hangs. It returns `[{}]` by default and `[]` with `useColumnNames: true`.
    - `JsonParser` resolves forward references, so a legend inside an `axisHeader` round-trips.
    - User `themeTags` are serialized.
    - Map data rows drop geodata properties.
- **Example tooling:**
  - `npm run build:examples [-- slug …]` scrapes, cleans and checks.
    - Cleaning always runs, even when some demos failed to scrape, and the exit code reports any failure.
  - `npm run clean:examples` runs the cleaning passes on their own.
  - `npm run check:examples` checks every example for a JavaScript block that parses, a "Required resources" list and no raw `demoData` left over.
  - `npm test` now runs `check:examples` first, so CI and the deploy workflow reject a broken example.
  - `scripts/scrape-demos.js` takes demo slugs, rejects unknown ones and stamps the real scrape date.
  - `scripts/clean-examples2.js` reads `demoData` from the JavaScript section. It no longer "repairs" invalid JSON, which could rewrite the code inside it; such a file is left raw and fails the check. This makes `scripts/clean-examples.js` redundant, so it is removed.
  - `scripts/clean-all.js` takes a directory. It never rewrites fenced code, and no longer glues text onto a following fence when it strips an empty image link.

## [1.5.0] - 2026-09-14

### Added
Brought the skill and served docs up to date with **amCharts 5.20.2 – 5.20.5** (2026-08-13 to 2026-09-03). Every new setting was verified against the library source (`@since 5.20.x` tags, default themes and `_setRawDefault` calls), not the changelog text — which mattered twice: `MapChart.boxZoom` is an enum naming the modifier key, not a boolean, and `updateTargets` is an option of `JsonParser.parse()`, not a parser setting.

- **New API (5.20.2–5.20.4)** in `SKILL.md`, `cursorrules` and the served reference: `MapChart.doubleClickZoom` (default **true** — a behavior change) and `boxZoom` / `boxZoomSelection`; `MapLineSeries` `pointIds` data field with `pointSeries` / `pointIdsField`; column series `colorByDataItem` + `colors`; `Scrollbar.opposite`; `Root.fontFamily` / `fontSize` / `fontWeight`; `ChartSerializer.includeRoot` and the top-level `root` config section; `JsonParser.parse(config, { updateTargets })`; `Entity.once()` / `onceDebounced()`; and the new `am5.SerialChartContainer` (with its `zoomTools` setting and `zoomableContainer` property) — new served pages `reference/serialchartcontainer`, `iserialchartcontainersettings` and `iparsesettings`.
- **Serialization guide** — a new "Serializing to JSON" section in `SKILL.md` and expanded `concepts/serializing*` docs: only user-set settings are serialized (5.20.3), Gantt is now supported, adapters never round-trip (skipped on parse since 5.20.4; crashed the chart before), serialize the top container child rather than a bare series (`selectedDataItem` cycles), and what `ChartSerializer` still does not capture as of 5.20.5 (`ZoomableContainer` contents, Venn `hoverGraphics` / slice states).
- **Behavior changes (5.20.2)** — bullets on flow nodes, `ArcDiagram` nodes and funnel/pyramid slices are now positioned properly; an unpainted bullet takes its own slice/node color and is therefore invisible unless styled. Noted in `SKILL.md`, `references/flow.md` and a new "Bullets on slices" section in `references/pie.md`.
- **Gotchas surfaced by editor tooling**, each verified at runtime or in source: custom GeoJSON needs **clockwise** exterior rings or the map floods (`references/map.md` + pitfall #34, with a rewind snippet and `zoomToGeoBounds`); `axis.dispose()` does not remove an axis from `chart.xAxes`/`yAxes` — use `removeValue()` (pitfall #35, `references/xy.md`); `DateAxis` format maps need `markDirtySize()` and `groupIntervals` needs the data re-set to take effect live; heat rules on bullets need `valueField` + `calculateAggregates` and a `Template` target, with the serializer crash explained; a `ColorSet` must hold ≥1 color; HeatLegend segments are styled through `markers.template` with a width/height-by-orientation thickness rule; the "shared vs per-sprite tooltip" model with the correct `tooltipText` target per chart type; WordCloud parser settings re-parse `text` since 5.20.0.
- **"Settings that already equal the default — omit them"** — a verified cheat-sheet in `SKILL.md` (hierarchy depth/branch settings, percent `alignLabels`, `maskBullets` **true**, `connect`, `noRisers`, …) so generated code stops restating defaults.
- Every `series.bullets.push(...)` example in the skill and `cursorrules` now uses the `function(root, series, dataItem)` signature (24 call sites), which is what JSON round-trips require; pitfall #36 states the rule.

### Fixed
- **Phantom `MapChart` settings removed** from an in-progress `SKILL.md` edit: `keyboardNavigation`, `keyboardRotateStep` and `keyboardPanStep` do not exist in 5.20.5 (no such identifiers anywhere in the library source or changelog).
- **`get_section` now accepts the source label search results print** (`skill/SKILL.md`, `skill/xy`, `extended/concepts/events`, `reference/xycursor`, with or without `.md` / prefixes) and reaches extended docs as well as skill files. Previously every form of the printed label was rejected with `File "skill/SKILL.md" not found`, so a truncated result could not be expanded.
- **`search_docs` truncation no longer loses the answer.** Excerpts still cut at 2,000 characters (6,000 when only one or two sections match), but a truncated excerpt now ends with the exact `get_section(...)` call that returns the full section and quotes up to eight query-matching lines that fell beyond the cut. Re-querying with wording from the truncated line previously returned the same excerpt cut at the same point.
- **`get_doc` exposes the skill corpus** under `skill/<name>` and lists `skill` among the available sections; `get_section` / `get_doc` responses carry a `(source: …)` line that is itself a valid identifier.
- `package-lock.json` root version was stale at 1.3.2; now tracks `package.json`.

### Added
- Four regression tests (28 total): `get_section` with a search-result label and with an extended path, `get_doc('skill/SKILL.md')`, and a truncated `search_docs` excerpt carrying the fetch hint and matching lines.

## [1.4.0] - 2026-08-05

### Added
Brought the skill and served docs up to date with **amCharts 5.20.0** (2026-07-22) and **5.20.1** (2026-08-03). Everything below was verified against the `@amcharts/amcharts5@5.20.1` type definitions and default themes, not the changelog text alone.

- **Themes** — documented the ~20 themes added in 5.20.0: new palettes (`Midnight`, `Ember`, `Nord`, `Pastel`, `Petroleum`, `Savanna`, `Colorblind`, `Patterns`) and dark variants (`DatavizDark`, `FrozenDark`, `KellyDark`, `MaterialDark`, `MoonriseDark`, `SpiritedDark`, `NordDark`, `PastelDark`, `ColorblindDark`, `PatternsDark`). The old flat list in `SKILL.md` was replaced with a categorized table.
- **Parameterized themes** — `Monochrome` and `Adaptive` ship as **factory functions**, not classes, and take a settings object (`color`/`accent`/`count`/`dark`, `baseColor`/`baseColor2`/`count`/`dark`). Documented in `SKILL.md`, `cursorrules`, and `extended/concepts/themes.md` with full option defaults.
- **Patterns** — new `StarPattern` and `TrianglePattern` classes (`extended/reference/starpattern.md`, `trianglepattern.md`, plus their settings interfaces) and the `rotateShapes` setting on `RectanglePattern`/`StarPattern`/`TrianglePattern`, including why it should be preferred over a whole-pattern `rotation`.
- **WordCloud shape support** (5.20.1) — `svgPath`, `maskByShape`, `shapeTolerance`, plus `randomizeAngles` and `allowNesting`, with worked examples in `references/wordcloud.md`. Also documented the `series.shape` element (style `fill`/`stroke` only — geometry and `forceHidden` are series-managed).
- **XY** — `XYChart.strokeWidths` / `strokeDasharrays` (cycled across line series like `colors`), `XYCursor.clickTolerance`, `Series.fillGradient` / `strokeGradient`, bullet paint inheritance, and post-creation changes to series value fields and `xAxis`/`yAxis`.
- **Events** — `globalpointerdown` added to `extended/concepts/events.md`, alongside the previously undocumented `globalpointermove`/`globalpointerup`.
- **Stock** — a table of the 5.19.0–5.20.0 indicator behavior changes (Volume Profile distribution, `MACross` default periods, Williams %R lookback, Momentum first value, RSI flat-market result, Acceleration Bands `factor` scaling and band order, CCI typical price), plus the new `scale`/`maxValue`/`step` properties on `IIndicatorEditableSetting`.
- **Root/security** — `sanitizeHTML` and export `escapeFormulas` (5.19.0), `ariaLabel` on the focusable-element container, and `MapChart.projectionName` (5.19.0).

### Fixed
- **`extended/reference-generated/` is no longer loaded, served, or published.** `src/content-fs.js` walked all of `extended/` with no exclusions, so the work-in-progress generated reference (1,311 files) loaded alongside the served `extended/reference/`. This made `search_all` / `search_docs(scope:'all')` return every class twice, and `get_doc`'s not-found message advertise an unfinished section. It also shipped: `files: ["extended/"]` packs from the filesystem, not from git, so untracked did not mean unpublished — the tarball was 2,845 files / 11.6 MB unpacked (now 1,534 / 4.9 MB). Excluded in three places, since any one alone is insufficient: `EXTENDED_SKIP_DIRS` in the loader, `.gitignore`, and a `!extended/reference-generated/` negation in `files`.
- **`npm test` now exits non-zero when a test fails.** `test.js` printed ✗ for failures but called `process.exit(0)` unconditionally, so a fully red suite reported success to any caller.
- **`MapPointSeries` pitfall corrected** in `SKILL.md`, `cursorrules` and `references/map.md`. It claimed points "silently won't appear" unless `latitudeField`/`longitudeField` are declared, which contradicted the same file's note that these became defaults in 5.16.1. Verified against 5.20.1 (`MapPointSeries.js` calls `_setRawDefault("longitudeField", "longitude")` and the latitude equivalent): data using exactly `latitude`/`longitude` needs no declaration; only other field names do.
- `server.json` version bumped to match `package.json` — it was left at 1.3.2.

### Added
- CI test workflow (`.github/workflows/test.yml`) running the suite on every push and PR, plus a tarball check that fails the build if `reference-generated/` would ship. The Cloudflare deploy workflow now runs the tests before deploying, so a failing build cannot reach the hosted server.
- Two regression tests (24 total, was 22): `get_doc` with a bad path must return a graceful error listing no work-in-progress sections, and `search_all` must not return duplicates from a stray reference set.

### Changed
- **`WordCloud` breaking change in 5.20.1 is called out explicitly** in `SKILL.md`, `cursorrules`, `references/wordcloud.md` and the served `iwordcloudsettings` reference: the layout is now computed synchronously in one pass, `dataItem.get("ghostLabel")` no longer exists, and code walking `series.children` for labels must use `series.labels` / `dataItem.get("label")` instead.
- `references/stock.md` now uses `maType` rather than the deprecated `type` in its Moving Average example.
- `references/wordcloud.md` no longer claims WordCloud cannot render words into a shape — that became false in 5.20.1.
- Corrected several WordCloud defaults in the served reference against `WordCloudDefaultTheme`: `maxFontSize` 15%, `minFontSize` 2%, `angles` `[0, -90]`, `step` 15, and `autoFit` **true** (the typings' `@default false` is stale).
- Regenerated `extended/reference-generated/` from `@amcharts/amcharts5@5.20.1` (1311 files, was 1282 at 5.19.1).

## [1.3.2] - 2026-06-29

### Fixed
- **Audited every documented setting against the installed `@amcharts/amcharts5@5.19.1` type definitions and runtime, and corrected settings that don't exist on the class they were documented under** (amCharts silently ignores unknown settings, so these failed silently):
  - **Timeline** (`references/timeline.md`, `cursorrules`): removed the phantom `yAxisInnerRadius` (Serpentine/Spiral) and chart-level `inversed` (Spiral). Kept the real `yAxisRadius` (a `Percent`, default 50%) and documented that curve band radius lives on the chart for Serpentine/Spiral, or on `AxisRendererCurveY.axisLength` for a plain `CurveChart`.
  - **XY** (`references/xy.md`): `arrangeFields` → the real `arrangeTooltips`.
  - **Stock** (`references/stock.md`): indicator class `MovingAverageCross` → `MACross`; the `periodselected` event fires on `PeriodSelector`, not `stockChart`.
  - **UI elements** (`references/ui-elements.md`): `Button` has no `togglable` setting or `isActive()` method → use `toggleKey: "active"` and `.get("active")`.
  - **Word cloud** (`references/wordcloud.md`): corrected defaults (`maxFontSize` 100, `minFontSize` 10, `angles` [0], `randomness` 0).
  - **Gantt** (`references/gantt.md`): `childCellSize` default 0.8 (was 0.7); `excludeWeekends` default false; `sidebarWidth` is `number | Percent`, default 30%.
- Added the missing `yAxisRadius` property to the scraped `ISerpentineChartSettings` / `ISpiralChartSettings` reference (`extended/reference/`), which the API reference served as incomplete.

## [1.3.1] - 2026-06-29

### Security
- Updated build/dev dependencies in the `agents` / `wrangler` tree to clear 7 advisories (hono, fast-uri, ip-address, path-to-regexp, qs, @hono/node-server). These are transitive devDependencies; no change to the stdio/npm or Worker runtime behavior.

### Changed
- Deduplicated the content build step in the Cloudflare deploy workflow (it previously ran `build:worker` twice per deploy).

## [1.3.0] - 2026-06-19

### Added
- **Self-hostable remote MCP server on Cloudflare Workers.** The server can now
  be deployed as a public HTTPS endpoint and connected by URL — no install
  required — in addition to the existing npm/stdio usage.
  - Streamable HTTP transport at `/mcp` and legacy SSE at `/sse`
    (`cloudflare/index.js`, via `McpAgent` + a SQLite-backed Durable Object).
  - Build step that bundles all skill + extended content into the Worker
    (`scripts/build-worker-content.js`, `npm run build:worker`).
  - One-push auto-deploy via GitHub Actions
    (`.github/workflows/deploy.yml`) — every push to `main` rebuilds and deploys.
  - `wrangler.jsonc` config and `dev:worker` / `deploy` npm scripts.
  - `cloudflare/DEPLOYMENT.md` with one-time setup instructions.
- `npm test` script wired to the existing `test.js` suite.

### Changed
- Refactored content loading and tool registration into shared, transport-agnostic
  modules (`src/content.js`, `src/content-fs.js`, `src/tools.js`) so the stdio
  server and the Worker run identical logic from a single source. **No change to
  stdio/npm behavior** (verified: all 22 tests pass).

### Fixed
- `test.js` no longer hard-codes a local absolute path; it resolves the project
  directory relative to itself.

## [1.2.0]

### Changed
- Updated documentation for amCharts 5.16.2–5.18.0 API changes.

### Added
- `MapSankeySeries` example in the extended examples.

## [1.1.9]

### Added
- `get_api_reference` tool for per-class API + settings/defaults lookup.
- `scope` parameter on `search_docs` to optionally include the extended docs.
- Real ES-module imports in `get_quick_start` (distinct from the CDN/HTML form).
- Server version now sourced from `package.json`.

## [1.1.8]

### Fixed
- Skill submodule: `MapSankeySeries` data timing; added a further example.

## [1.1.6]

### Fixed
- Skill submodule: corrected `mapCircles` to `nodes.mapPolygons`.

## [1.1.5]

### Fixed
- Cursor line hiding now uses `forceHidden` instead of `visible: false`.

## [1.1.4]

### Added
- MIT `LICENSE` file.

## [1.1.3]

### Added
- MCP Registry metadata (`server.json`).

## [1.1.0]

### Added
- Extended documentation, code examples, and per-class API reference with
  inheritance notes.

## [1.0.0]

### Added
- Initial release of the amCharts 5 MCP server (stdio): chart references,
  core skill docs, search, quick-start templates, and examples.
