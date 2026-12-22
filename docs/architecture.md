# Architecture

## Summary

- The server answers AI assistants' questions about amCharts 5 from content in this repo: the skill, the docs pages, the API reference, examples and a geodata index. It answers from that content only and calls no other service. The hosted `/mcp` keeps no sessions and no request content (see "Hosted server").
- It also draws charts in the chat: `show_chart` checks an amCharts JSON config, and a page it serves draws it in apps that show tool pages (see "Charts in the chat").
- One codebase runs two ways:
  - **npm package**, stdio: `src/index.js`, run with `npx @amcharts/amcharts5-mcp`;
  - **hosted Cloudflare Worker**, Streamable HTTP and SSE: `cloudflare/index.js`, at https://mcp.amcharts.com/mcp.

  Both use `src/content.js` (content and search) and `src/tools.js` (the tools), so they behave the same.
- Most content is generated from a pinned amCharts release. The skill is the curated layer on top.

## Content

| Content | Source | Built by |
|---|---|---|
| Skill: SKILL.md and the references | repo amcharts/amcharts5-skill (submodule `amcharts5-skill/`); its `cursorrules` copy is for Cursor users and isn't served | written by hand |
| Docs pages (`extended/<path>.md`) | docs.amcharts.com, each page's Markdown | `scripts/import-docs-md.mjs`, page by page |
| Docs demos (`extended/examples/docs-demos/`) | the demos embedded in docs pages | the same importer (`scripts/docs-demos.mjs`) |
| amcharts.com demos (`extended/examples/<category>/`) | amcharts.com/demos | `scripts/build-examples.js` |
| JSON configs (`extended/examples/json-configs/`) | the npm package's `examples/<name>/config.json` | `npm run build:json-configs` |
| API reference (`extended/reference/`) | the npm package's typings (TypeScript compiler API), with defaults resolved from theme rules | `npm run build:reference` (`scripts/generate-reference.cjs`; facts the typings lack go in `scripts/reference-notes.md`) |
| Geodata index (`extended/geodata/index.json`) | `@amcharts/amcharts5-geodata` at `GEODATA_VERSION` | `npm run build:geodata` |
| Chart index (`src/chart-index.json`), for `show_chart` | the npm package's classes, their settings and the file each is in, and the geodata package's maps | `npm run build:chart-index` (`scripts/build-chart-index.cjs`) |

Links in the content point at docs.amcharts.com: `scripts/docs-links.cjs` rewrites old `www.amcharts.com/docs/v5/` links when pages are imported and the reference is generated.

The npm package ships `src/`, `extended/` and the skill files (copied into `content/` on publish). `src/content-fs.js` loads them from disk, from the submodule or from `content/`. The Worker gets everything bundled into `cloudflare/content.generated.js` (`npm run build:worker`, run by the deploy job; about 10 MB raw, 2 MB compressed).

## Tools

- **Skill:**
  - `get_core_reference`: SKILL.md;
  - `get_chart_reference`: one reference;
  - `list_chart_types`;
  - `get_section`: one section of any doc.

  A reference over `OVERVIEW_CAP` (12,000 characters) comes as an overview: its first sections, and a list of the rest for `get_section`.
- **Docs and reference:**
  - `get_doc`: a docs page or a skill file. A section with no page of its own (`tutorials`, `charts`), or only a stub (`concepts`), gives the names of its pages, so an assistant can find a tutorial whose words a search doesn't share;
  - `get_api_reference`: one class or interface.
- **Examples:**
  - `list_examples`, `get_example`: by path, by name, or by amcharts.com demo or docs embed address;
  - `get_quick_start`: a runnable example from the chart's reference. For a type amCharts has no class for, such as a histogram, the recipe from `xy.md` (`CHART_RECIPES` in `src/content.js`) with the imports and the setup.
- **Maps:** `list_geodata`, with each map's CDN path, global name and import.
- **Charts in the chat:** `show_chart`, with an amCharts JSON config.
- **Search:**
  - `search_all`: everything, meaning the skill, the docs pages, the API reference and the examples;
  - `search_docs`: the skill. With `scope: "all"` it covers everything, like `search_all`.
- **Pasted links.**
  - `search_all`, `search_docs`, `get_doc` and `get_example` answer an amcharts.com demo, docs or reference address in their input with the call that returns it (`linkPointer()` in `src/tools.js`).
  - `get_api_reference` takes a reference address.

## Search

`rankContent()` in `src/content.js`, shared by both search tools.
- **Ranking:** BM25 over word tokens. Identifiers are split into words (`strokeSettings` also indexes as `stroke` and `settings`), so a rare API name pins the pages that use it.
- **Titles:** they weigh more than body text, and a unit whose titles cover most of the query is boosted.
- **Coverage:** a unit's score is scaled by the share of the query it matches.
- **Length:** normalised per kind (skill, docs, examples).
- **Units:**
  - A skill section is one unit. A section over `SPLIT_OVER` (6,000 characters) is searched by its `###` subsections, and a hit names its parent section.
  - Docs demos rank at half weight, so they don't crowd out the skill and the amcharts.com demos on shared words. They still come first when searched by name.
  - A tutorial (`extended/tutorials/`) has a long title that names one task. Its title counts by the share of it that the query covers (rare words weigh more), and the page ranks at 0.9 of a docs page's weight, so a general question gets the topic's own page first.
- **Order:** the skill gets a small boost on near-ties. Further sections of the same doc count a little less each, so one page can't fill the results.

## Charts in the chat

`show_chart` (`src/show-chart.js`) shows a chart of the person's data in chat apps that show tool pages (MCP Apps), such as Claude and ChatGPT.
- **The tool** checks the config (`src/chart-check.js`, against `src/chart-index.json`): its types, settings, refs and data columns, the rules in `json.md`. A config with errors is refused with what to fix. The check's work is capped (200 levels of nesting, a million values, a fixed budget of steps, 40 errors and 40 warnings), so a config anyone sends can't hold the hosted server's CPU for long. One that passes gets, in `_meta`, the amCharts files and maps its page must load.
- **The page** (`src/chart-page.html`) is served as the resource `ui://amcharts/chart-v1.html`. It loads amCharts at the pinned version from cdn.amcharts.com, and the maps from `cdn.amcharts.com/lib/5/geodata/`, which serves the newest geodata release (the CDN has no versioned path for maps). It parses the config as data, never as trusted code, and draws it again when the app's theme changes. Under the chart are a folded table of the values, "Save image" (SVG or PNG) and a link that opens the chart in Chart Maker (live.amcharts.com) through the app. `chartOnly` leaves all three out.
  - **Save image** shows only when the app says it saves files (`hostCapabilities.downloadFile`), as Claude does, and not on ChatGPT's older `window.openai` bridge. On a click the page loads the exporting plugin from the CDN, makes the image on a white or dark background to match the chat, and sends it inline with `ui/download-file`. Claude asks the person before saving. The file name is the chart's title, without characters file names can't have or direction marks.
- **What it may load:** the resource declares cdn.amcharts.com as the only address to load from and none to connect to; apps that enforce it hold the page to that. The page's own policy also blocks every connection (`connect-src 'none'`), limits pictures to cdn.amcharts.com and `data:` and allows no media, objects or frames, for apps that don't, and the check refuses a config with pictures from elsewhere. The page loads library files only from cdn.amcharts.com, whatever the tool result names; asked for another, it draws nothing and tells the assistant that calling again won't help. Links leave only through the app, and only to Chart Maker.
- **What it tells the assistant** (`ui/update-model-context`): when a chart fails or the parser leaves something out. Text from the config (the title, the parser's notes, error messages) goes in quoted and cut short, and each message is capped.
- **Checks:**
  - `npm test` runs `scripts/check-chart-config.mjs` (every JSON config we ship passes, broken ones fail for their reason, the index matches the pin) and the tool calls in `test.js`.
  - `npm run check:chart-page` runs the Worker locally and plays the chat app in Chromium: the charts draw, nothing loads from elsewhere (pictures included, without the app's policy), the page can't connect anywhere, no script in a config runs, no link leaves the frame, a config's HTML can't stand in for the page's controls, and a theme change redraws the chart. It needs Playwright's Chromium (`npx playwright install chromium`).
- **When the library changes:** `npm run build:chart-index` after a new pin; the page loads the version the index was built from.

## Hosted server

- **What runs it:** `cloudflare/index.js` serves the same tools on two routes.
  - `/mcp` builds a server for each request (`cloudflare/stateless-mcp.js`): no sessions, no request content kept. A request's body is at most 1 MiB, and a batch at most 5 messages.
  - The legacy `/sse` needs a connection that spans requests, so it uses an `McpAgent` (Cloudflare's `agents` package), one Durable Object per session. `cloudflare/sse-guard.js` reads a message's body up to the same 1 MiB and passes the library only the headers a client needs: the library reads some headers of its own.
- **Privacy:**
  - SSE sessions are deleted 24 hours after their last request.
  - Deleting resets the object, so a later event builds it again and the library recreates its tables. A WebSocket error on a closing socket doesn't start the object, so no cleanup is armed; the class's `webSocketError` deletes such an object again. `npm run check:storage` can't show this case: locally `destroy()` doesn't reset the object.
  - Workers invocation logs and traces are off, so only error and warning messages are logged.
  - Usage counts (`cloudflare/usage.js`, Workers Analytics Engine, the `USAGE` binding in `wrangler.jsonc`) hold fixed labels only: endpoint, kind of app, connection or tool call, tool name, result. `npm run usage` prints them.
  - README's "Privacy" section describes this and must stay true.
- **Deploying:** a push to `main` runs the tests and deploys (`.github/workflows/deploy.yml`, wrangler). The tests run in a job of their own, without the Cloudflare secrets; the deploy job doesn't use the npm cache, and the actions are pinned to release commits (`npm test` checks the pins).
- **Checks:** `npm run check:storage` runs the Worker locally: `/mcp` creates no Durable Object, every SSE session is deleted, and requests over the limits, or with the library's own headers, are refused or have no effect.

## Plugins and listings

- **Claude plugin:** `plugin/`, a short skill that uses the server. Anthropic's plugin directory follows the branch `plugin-release`, not `main`.
- **ChatGPT plugin:** `npm run build:openai` builds a ZIP that is uploaded on platform.openai.com, with the Claude plugin's short skill. Its listing text is `scripts/openai-listing.json`; `scripts/openai-plugin-sent.json` records the last upload.
- **Cursor plugin:** `cursor-plugin/`, written by `npm run build:cursor` with the same short skill, and `.cursor-plugin/marketplace.json`, which points Cursor at it. Cursor reads both from this repository.
- **MCP registry:** `server.json`, published as `io.github.amcharts/amcharts5`.

The amCharts team publishes each release to the MCP registry. Each plugin has its own version and is published only when its own texts change.
