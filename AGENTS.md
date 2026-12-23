# amCharts 5 MCP server: working guide

The amCharts 5 MCP server (npm `@amcharts/amcharts5-mcp`, hosted at https://mcp.amcharts.com/mcp) and the amCharts 5 skill it serves.
- How it's built: `docs/architecture.md`.
- Running your own hosted copy: `cloudflare/DEPLOYMENT.md`.
- Releases (npm, the hosted server, the MCP registry and the plugins) are done by the amCharts team.

## Where things are

| What | Where |
|---|---|
| Tools and search | `src/tools.js`, `src/content.js`, `src/geodata.js`; stdio entry `src/index.js`; `src/content-fs.js` loads the content from disk |
| Hosted server (Cloudflare Worker) | `cloudflare/index.js`, `wrangler.jsonc` |
| The skill | submodule `amcharts5-skill/` (repo amcharts/amcharts5-skill): `amcharts5-skill/SKILL.md`, `amcharts5-skill/references/*.md`, `cursorrules`. Its own rules: `amcharts5-skill/AGENTS.md` |
| Docs pages | `extended/` (imported from docs.amcharts.com, see "The docs copy") |
| API reference | `extended/reference/` (generated: `npm run build:reference`) |
| Examples | `extended/examples/<category>/` (amcharts.com demos), `json-configs/` (generated: `npm run build:json-configs`), `docs-demos/` (the docs pages' demos, written by the docs importer) |
| Geodata index | `extended/geodata/index.json` (generated: `npm run build:geodata`) |
| Charts in the chat (`show_chart`) | `src/show-chart.js` (the tool and its page resource), `src/chart-check.js` (the config check), `src/chart-page.html` (the page), `src/chart-index.json` (generated: `npm run build:chart-index`). See docs/architecture.md, "Charts in the chat" |
| Claude plugin | `plugin/`: a short hand-written skill (`plugin/skills/amcharts5/SKILL.md`) that has the assistant look things up on the server, and a hand-written `plugin/README.md`; `npm run build:plugin` writes the other files. See "The Claude plugin" |
| ChatGPT plugin | `npm run build:openai` builds `dist/openai-plugin-<version>.zip` with the Claude plugin's short skill; its listing is `scripts/openai-listing.json`, its README and icon are `scripts/openai-README.md` and `scripts/openai-icon.png`. See "The ChatGPT plugin" |
| Cursor plugin | `cursor-plugin/` and `.cursor-plugin/marketplace.json`, all written by `npm run build:cursor` from the Claude plugin's short skill, `scripts/cursor-README.md` and `scripts/openai-icon.png`. See "The Cursor plugin" |
| Tests | `npm test`: example, docs-link and chart-config checks, the three plugins' checks, then `test.js` (tool calls against the server). `npm run check:chart-page` draws `show_chart`'s charts in Chromium; `npm run check:storage` checks the Worker's storage |

Don't edit generated files by hand; change the generator or its input and rebuild.

## Rules for what the skill and the server say

These cover the skill (SKILL.md, the references, cursorrules), the Claude plugin's short skill, the tool descriptions, and the notes we add to `extended/`.

- **Describe only the latest amCharts release.**
  - No version history: no "since 5.x", "fixed in", "before 5.x", "older versions", "no longer", and no "(5.21.0)" tags. Users are on the latest version, and history only makes the skill bigger.
  - When a release fixes a bug, its pitfall and any workaround are removed, not annotated.
  - SKILL.md keeps one "New in <version>" list, for the newest release that added settings, because models are trained before new settings exist. A release that adds settings replaces the list instead of adding to it. A release with only fixes leaves it, and "Latest release covered here" names the new release.
  - Version numbers stay only where they decide what code to write: a package's minimum version (e.g. a framework package's peer range), and the CDN path or version pin a page should load.
  - Version pins in what the server serves match the pinned `@amcharts/amcharts5` devDependency (`npm test` checks this). cdnjs links in the docs pages (not the examples) may name an older version: cdnjs publishes a release later, and the docs move them when it has it. Re-import those pages then. The server instructions name no version and tell assistants where to read the newest. A library release doesn't break the server, because the served pins stay valid, but those pins and the skill's "Latest release covered here" lag until the next MCP release.
  - Version history goes in `CHANGELOG.md`. The API reference has its `@since` tags.
- **No workarounds for library bugs.** When a check finds a library bug, report it to the amCharts library team and keep it out of the skill and the docs copy. That covers workarounds and "still broken in x.y" notes alike. Documented behaviour, and recipes built from the public API for things the library has no setting for, belong in the skill.
- **Verify every claim against the released library before writing it.**
  - Settings and types come from the installed typings of the pinned devDependency `@amcharts/amcharts5`. Follow the full `extends` chain before calling a setting missing.
  - Defaults resolve in the library's order: the class's soft defaults (`_setSoft`), theme rules (`*DefaultTheme`), the class's own defaults (`_setDefault`), then the `@default` tag. A `get()` fallback in the code is the default only when none of these sets one. The generated API reference resolves defaults this way.
  - Behaviour claims are checked in a browser against `https://cdn.amcharts.com/lib/version/<version>/`.
  - Changelog prose is not proof.
- **Write plainly.** Short sentences, current behaviour, lists and tables for options and steps. Say what to do, not what changed.

## The docs copy (`extended/`)

- Pages are imported from the docs site's Markdown (`https://docs.amcharts.com/v5/<path>.md`) with `node scripts/import-docs-md.mjs [--write] <path>…`.
  - Without `--write` it only reports.
  - Its report lists the lines our earlier commits added to a page that the new page lacks.
- **Hand notes.** Keep a note we added only if it states current behaviour that neither the page nor the skill has. Write it as a line starting `NOTE `, without version history.
- **Wrong live pages.** If a live page is wrong for the current release, correct our copy and report it to the docs team (repo amcharts/docs).
- **Check each import.** Every code line in the page's source (`src/content/docs/v5/<path>.mdx` in amcharts/docs) must be in our copy.
- **Embedded demos.** The site writes each embedded demo out in full. The importer moves them to `extended/examples/docs-demos/<name>.md` and leaves a `get_example` pointer on the page (`scripts/docs-demos.mjs`).
- **Tutorials** (`extended/tutorials/`). Check a tutorial against the current release before importing it: its demo runs, and no setting does the same job now. One that a setting or another page has replaced is reported to the docs team instead. Once it's gone from the docs, it goes into `src/replaced-tutorials.js` with what to use instead.
- **Old links.** Links to the old `www.amcharts.com/docs/v5/` addresses are rewritten by `scripts/docs-links.cjs`; `npm test` fails on any that remain.

## The amcharts.com demos (`extended/examples/<category>/`)

- **Import.** `npm run build:examples` scrapes every demo listed in amcharts.com's demos sitemap (`/demos/sitemap.xml`), then cleans and checks them.
  - `npm run build:examples -- --changed` scrapes only the demos that are new or whose source changed (the sitemap's `<lastmod>`) after our copy was scraped.
  - `npm run build:examples -- <name>` scrapes one.
- **Folders.** A demo we already have keeps its folder. A new demo's category comes from its page's link to its gallery section; `CATEGORY_NAMES` in `scripts/scrape-demos.js` maps the site's names to our folders.
- **Removed demos.** The import lists examples whose demo is gone from the site; delete them if that is intended.
- **When.** Re-import when demos are added or changed on the site (the website team tells the MCP maintainers), and before each release, so the examples follow the skill's rules and the current library.

## The Claude plugin (`plugin/`)

Anthropic's plugin directory checks every update automatically. It refuses a changed text when the plugin has too much text, or has code, commands, package manager names, settings files, variables, links or web addresses in it, and it refuses new or changed images. So the plugin ships a short skill in plain words, and the server supplies the rest.

- **Keep it short and lasting.** Write what stays true from release to release: when to use amCharts, which tool to call for what, the rules for every chart. Details go into the full skill, which the server has.
- **No code and no addresses.** `npm test` finds most of what the directory refuses, and fails when the texts grow over 12 kB. Only the directory's own scan is proof.
- **True on the live server.** The plugin is published apart from the server, so its texts name only what the live server has. `npm test` checks the names against this branch's server only.
- **Change it rarely.** The plugin has its own version, `PLUGIN_VERSION` in `scripts/build-plugin.js`. Raise it when one of its texts changes; a server release alone needs no new plugin version.
- **The ChatGPT and Cursor plugins share its skill.** A change to `plugin/skills/amcharts5/SKILL.md` is a change to them too.

## The ChatGPT plugin

`npm run build:openai` builds it as a ZIP to upload to OpenAI. It holds the Claude plugin's short skill, without the sentence about Claude's apps (`FOR_CHATGPT` in `scripts/build-openai-plugin.js`), with its own README, listing and icon. `skills/amcharts5/agents/openai.yaml` in the package declares the server as the skill's dependency. OpenAI reviews every new ZIP, but ChatGPT gets the server's changes by itself.

- **Its own version.** `PLUGIN_VERSION` in `scripts/build-openai-plugin.js`. Raise it when the short skill, the README, the listing or the icon changes, and write the listing's release notes for that version. A server release alone needs no new upload.
- **True on the live server**, as for the Claude plugin, the counts in the listing and the README included.
- **Try it before an upload.** The build also writes `dist/openai-plugin-local/`, the same plugin in OpenAI's older layout (`.codex-plugin/plugin.json` and `.mcp.json`). Install that folder as a local plugin in the ChatGPT desktop app: the app connects a local plugin's server only from that layout. A published plugin gets its server through OpenAI's portal, whose tool names carry a prefix (`amcharts_5.`).
- **Uploads.** `scripts/openai-plugin-sent.json` records the last ZIP uploaded. After an upload, run `node scripts/build-openai-plugin.js --sent` and commit the record. `npm test` fails when the package changed under the recorded version.

## The Cursor plugin

`npm run build:cursor` writes `cursor-plugin/` and `.cursor-plugin/marketplace.json`, which points Cursor at that folder. Cursor reads the plugin from this public repository: it is submitted at cursor.com/marketplace/publish, and Cursor reviews each update. It holds the Claude plugin's short skill, without what is only about Claude, and with "A chart to look at" (an HTML page) in place of the charts in the chat, which Cursor doesn't show (`FOR_CURSOR` in `scripts/build-cursor-plugin.js`), with its own README and the ChatGPT plugin's icon. It can't share `plugin/`: the Claude plugin's check refuses any other file there.

- **Its own version.** `PLUGIN_VERSION` in `scripts/build-cursor-plugin.js`. Raise it when one of its files changes: Cursor reads `main`. Locally, `npm test` fails when the files differ from the last fetched `origin/main`'s under the same version.
- **True on the live server**, as for the Claude plugin.
- **Try it before submitting.** Copy `cursor-plugin/` to `~/.cursor/plugins/local/amcharts5`, restart Cursor (or run Developer: Reload Window), check under Customize that the skill and the amcharts5 server are there, and ask for an amCharts chart of some data. The agent should write an HTML page with the chart and not call show_chart: Cursor's agent window doesn't show show_chart's page. Remove the copy afterwards: an installed marketplace copy loads beside it.

## Making changes

- **Setup.** Clone with the submodule, `git clone --recurse-submodules` (or run `git submodule update --init` in a clone), then `npm ci`. Without the submodule the tests and builds fail.
- **Pull** with the submodule: `git pull --recurse-submodules`.
- Work on a release branch (`release-<version>`). A push to `main` deploys the hosted server, so pushing to `main`, here or in the skill repo, and publishing are for the maintainers.
- **Skill edits.** Commit them in the submodule, then commit the new submodule pointer here.
- **Tests.** `npm test` must pass, and a fix to tool behaviour or search ranking gets a test.
- **Charts in the chat.** After a new library pin, run `npm run build:chart-index`. Before each release, and when `show_chart`, its page or its check changes, run `npm run check:chart-page`: it must pass.
- **Review.** Have every change reviewed before release by someone, or an independent agent, other than its author. Give the reviewer the sources of truth: the typings, the library source at the release tag, a browser.
- **Versions.** Suggest the next version when a change is worth one, without waiting to be asked: a patch for fixes and content updates, a minor when the server or skill gains something new (a tool, a tool argument, server instructions, a new kind of answer), a major for a change that breaks existing clients.
- **Commits.** No AI attribution trailers. Stage only the files your change is about, not `git add -A`: local working files and notes don't belong in a commit.
- **Privacy.** When the Worker changes, keep README's "Privacy" section true: `/mcp` keeps no sessions or request content, legacy SSE sessions are deleted after 24 hours, and Workers invocation logs and traces are off. Usage counts (`cloudflare/usage.js`) hold fixed labels only, never anything a client wrote.
- **Hosted costs.** Before each release and at least once a month, check the Worker's usage in Cloudflare: Durable Objects stored data, requests and rows written, log volume, and the invoice.
  - Stored data should stay level. If it keeps growing, objects aren't being deleted.
  - When the Worker or the `agents` package changes, run `npm run check:storage`. It runs the Worker locally and fails if `/mcp` creates a Durable Object or a legacy SSE session leaves storage behind.

## Gotchas

- In Git Bash on Windows, heredocs mangle backslashes, which breaks regexes in inline `node -e` or `node - <<EOF` scripts. Write such scripts to a file.
