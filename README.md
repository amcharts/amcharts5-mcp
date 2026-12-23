# amCharts 5 MCP Server

> **Using Claude?** Install the [amCharts 5 plugin](https://claude.ai/customize/plugins/id/88417dfb-479c-409d-8571-796c3a299aac%40anthropic-plugin-directory): it bundles this server and a short skill that uses it. In Claude Code: `/plugin install amcharts-5@anthropic-plugin-directory`.
>
> **Using ChatGPT?** Install the [amCharts 5 plugin](https://chatgpt.com/plugins/plugin_asdk_app_6ada25db53b4819184e6dc760cb5daf5): it bundles this server and a short skill that uses it.

An [MCP (Model Context Protocol)](https://modelcontextprotocol.io) server that gives AI assistants on-demand access to the complete amCharts 5 knowledge base: **340+ documentation pages** (170+ of them tutorials), **890+ code examples** (including 60+ complete JSON configs and 520+ demos from the docs pages), and **1,400+ API reference pages**.

Works with **Claude Code**, **Claude Desktop**, **Cursor**, **Windsurf**, **VS Code + GitHub Copilot**, and any other MCP-compatible AI tool.

Building an AI assistant into your own product? That is the [amCharts AI Kit](https://docs.amcharts.com/v5/ai/ai-kit/), part of the library, not this server. The MCP server and the plugins help AI write amCharts code. The AI Kit lets your product's own assistant draw charts for your users.

## Why?

Instead of loading the entire amCharts reference into the AI's context window, the MCP server lets the AI **query exactly what it needs** — a specific chart type reference, a code example, or an API lookup. This means better answers with less context waste.

## Quick Start

The easiest way is the **hosted server** — no install, just add one URL. Prefer to
run it yourself? See [Local install](#local-install-npx) below.

### Hosted (no install) — recommended

Point your AI client at:

```
https://mcp.amcharts.com/mcp
```

[![Install in VS Code](https://img.shields.io/badge/VS_Code-Install_Server-0098FF?style=flat-square)](https://insiders.vscode.dev/redirect/mcp/install?name=amcharts5&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.amcharts.com%2Fmcp%22%7D) [![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=amcharts5&config=eyJ1cmwiOiJodHRwczovL21jcC5hbWNoYXJ0cy5jb20vbWNwIn0%3D)

The amCharts 5 docs are also on [Context7](https://context7.com/amcharts/amcharts5) as `/amcharts/amcharts5`.

**Claude Code**

```bash
claude mcp add --transport http amcharts5 https://mcp.amcharts.com/mcp
```

**Claude (claude.ai, Desktop)** — add amCharts 5 from the [Connectors Directory](https://claude.ai/directory/amcharts). Or Settings → Connectors → **Add custom connector**, then paste `https://mcp.amcharts.com/mcp`.

**Cursor** — `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "amcharts5": {
      "url": "https://mcp.amcharts.com/mcp"
    }
  }
}
```

**VS Code + GitHub Copilot** — `.vscode/mcp.json`:

```json
{
  "servers": {
    "amcharts5": {
      "type": "http",
      "url": "https://mcp.amcharts.com/mcp"
    }
  }
}
```

**Windsurf** — `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "amcharts5": {
      "serverUrl": "https://mcp.amcharts.com/mcp"
    }
  }
}
```

**ChatGPT** — install the [amCharts 5 plugin](https://chatgpt.com/plugins/plugin_asdk_app_6ada25db53b4819184e6dc760cb5daf5), which bundles this server and a short skill that uses it. To add the server yourself (also on the Free plan), open [Plugins](https://chatgpt.com/plugins) → **+** → **Add custom MCP server**. Name it `amCharts`, set the URL to `https://mcp.amcharts.com/mcp` and Authentication to **No authentication**, then **Create as a plugin**. In a chat, type **@amCharts** to use it.

**Figma Make and the Figma agent** (paid Figma plans) — in the chat, open **Add context** → **Connectors** → **Manage** → **Create**. Name it `amCharts`, set the URL to `https://mcp.amcharts.com/mcp` with no authentication, and set its tools to **Always run**. Then name amCharts in the prompt (Make picks Recharts otherwise), e.g. "Build a sales dashboard with amCharts: a world map colored by revenue and a line chart of monthly sales". Make installs `@amcharts/amcharts5` and looks up the code through the server. A pasted amcharts.com demo or docs link works as context too.

**Cline** (VS Code extension) — open the **MCP Servers** panel → **Remote Servers**, paste `https://mcp.amcharts.com/mcp`, or add to its MCP settings JSON:

```json
{
  "mcpServers": {
    "amcharts5": {
      "type": "streamableHttp",
      "url": "https://mcp.amcharts.com/mcp"
    }
  }
}
```

**Clients that only support local (stdio) servers** (e.g. Zed, Continue, Amazon Q Developer) — bridge to the hosted URL with [`mcp-remote`](https://www.npmjs.com/package/mcp-remote). Use this as the server's run command in the client's config:

```bash
npx mcp-remote https://mcp.amcharts.com/mcp
```

For example, in a `command`/`args` style config:

```json
{
  "mcpServers": {
    "amcharts5": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.amcharts.com/mcp"]
    }
  }
}
```

Any other MCP client that accepts a remote server URL works too — use the `/mcp`
endpoint (Streamable HTTP) or `/sse` (legacy SSE). For URL-only clients that still
expect a command, use the `mcp-remote` bridge shown above.

## Local install (npx)

Prefer running it yourself? The server is also published to npm and runs over stdio.

### Claude Code

For **all projects** (global, recommended):

```bash
claude mcp add -s user amcharts5 -- npx -y @amcharts/amcharts5-mcp
```

For **current project only**:

```bash
claude mcp add amcharts5 -- npx -y @amcharts/amcharts5-mcp
```

### Claude Desktop

Add to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "amcharts5": {
      "command": "npx",
      "args": ["-y", "@amcharts/amcharts5-mcp"]
    }
  }
}
```

### Cursor

Create or edit `.cursor/mcp.json` in your project root (or `~/.cursor/mcp.json` for global):

```json
{
  "mcpServers": {
    "amcharts5": {
      "command": "npx",
      "args": ["-y", "@amcharts/amcharts5-mcp"]
    }
  }
}
```

### Windsurf

Edit `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "amcharts5": {
      "command": "npx",
      "args": ["-y", "@amcharts/amcharts5-mcp"]
    }
  }
}
```

### VS Code + GitHub Copilot

Create or edit `.vscode/mcp.json` in your workspace:

```json
{
  "servers": {
    "amcharts5": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@amcharts/amcharts5-mcp"]
    }
  }
}
```

### Other MCP-compatible tools

For any other tool that supports MCP (Cline, Continue, Amazon Q, Zed, etc.), configure it to run:

```bash
npx -y @amcharts/amcharts5-mcp
```

### Run locally (for development)

```bash
git clone https://github.com/amcharts/amcharts5-mcp.git
cd amcharts5-mcp
npm install
npm start
```

## Available Tools

| Tool | Description |
|------|-------------|
| `get_core_reference` | Get core amCharts 5 docs — setup, themes, colors, events, common pitfalls. An overview: its first sections, up to 12,000 characters, and a list of the others; `full: true` for the whole file |
| `get_chart_reference` | Get the reference for a chart type (e.g. "pie", "sankey", "xy"). One longer than 12,000 characters comes as an overview with the rest listed for `get_section`; `full: true` for the whole file |
| `list_chart_types` | List all available chart types and their keywords |
| `search_docs` | Search the skill reference docs by keyword (`scope: "all"` adds the full docs, API reference and examples) |
| `search_all` | Search across **everything** — skill docs, full documentation, and code examples |
| `get_doc` | Get a full documentation page by its path (e.g. "charts/xy-chart/axes", "concepts/events") or its docs.amcharts.com address. "tutorials", "concepts" or "charts" lists that section's pages |
| `get_section` | Get a specific section from a reference file by heading (a `###` subsection heading returns just that subsection) |
| `get_quick_start` | Get a minimal working template for any chart type |
| `list_examples` | Browse all 890+ examples, optionally filtered by category |
| `get_example` | Get the full code for a specific example, by its path or its amcharts.com demo address |
| `get_api_reference` | Get the API reference for a class, interface or function — settings with their defaults, events, inheritance and the import line |
| `list_geodata` | Find map (geodata) files — world, continents, countries, regional packs and the per-Congress US congressional district packs — with each file's CDN path (and its jsDelivr or unpkg address, for pages limited to npm CDNs), script global and ES import |
| `show_chart` | Draw a chart of your data in the chat, from an amCharts JSON config, in apps that show tool pages (Claude, ChatGPT). Under the chart: a folded table of its values, Save image (SVG or PNG, in apps that save files, such as Claude) and a link that opens it in Chart Maker to edit, save or publish |

## Example Usage

Once connected, your AI assistant can:

- **"Build me a pie chart"** → AI calls `get_quick_start("pie")` and adapts the template
- **"How do I format date axis labels?"** → AI calls `search_all("date axis label format")`
- **"Show me the Sankey diagram example"** → AI calls `get_example("examples/flow/sankey-diagram")`
- **"What settings does XYChart support?"** → AI calls `get_doc("reference/xychart")`
- **"How do I integrate with React?"** → AI calls `get_doc("getting-started/integrations/react")`, which covers the `@amcharts/amcharts5-react` package
- **"What chart types are available?"** → AI calls `list_chart_types()`
- **"Map the current US congressional districts"** → AI calls `list_geodata("congressional whole country")`
- **"Chart these monthly sales"** (in Claude or ChatGPT) → AI calls `show_chart` with a JSON config of the data, and the chart appears in the chat
- **A pasted amcharts.com link**, e.g. "make one like https://www.amcharts.com/demos/sankey-diagram/" → whichever tool the AI tries with it (a search, `get_doc`, `get_example`) points to the call that returns that demo's code or that docs page or section

## Content

The server includes **2,500+ documents**:

- **340+ documentation pages** — 170+ tutorials, each on one task, getting started, chart guides, concepts (themes, events, adapters, data binding, animations, accessibility, etc.), and framework integration guides for amCharts' React, Vue, Angular, Svelte and React Native packages (with Next.js, Nuxt, SvelteKit, React Router and Remix 3)
- **890+ code examples** — 300+ working demos across 16 categories including column/bar, line/area, pie/donut, maps, hierarchy, flow, radar/polar, stock, gauges, Gantt, timeline, and more, plus 60+ complete JSON configs from the amCharts npm package and 520+ demos embedded in the docs pages (each page links its demos)
- **1,400+ API reference pages** — every class, interface and function in the amCharts 5 library, generated from the release's typings: settings with their real defaults (theme rules included), methods, events, properties, data item fields, the inheritance chain and the import line
- **670+ geodata entries** — every map in `@amcharts/amcharts5-geodata`, for `list_geodata`
- **Curated skill reference** — quick-start templates, chart-specific guides and a guide to writing JSON configs, from the [amCharts 5 AI Skill](https://github.com/amcharts/amcharts5-skill)

## Security

- **Read-only tools.** Every tool reads the bundled amCharts documentation and returns text. No tool writes files, runs commands or fetches URLs.
- **The hosted endpoint has no authentication, by design.** `https://mcp.amcharts.com/mcp` serves the same public documentation as amcharts.com. There are no accounts, API keys, user data or write operations behind it.
  - It runs on Cloudflare Workers.
  - `/mcp` has no sessions and keeps no request content. The older `/sse` endpoint keeps a small session record in a Durable Object, deleted 24 hours after its last request.
  - Per-request logs (Workers invocation logs) are off. Only error and warning messages are logged, and they hold no request body or tool arguments. See "Privacy" below.
- **Local install.** The npm package runs over stdio on your machine and reads only the content bundled in it; it makes no network requests. Its only runtime dependencies are `@modelcontextprotocol/sdk` and `zod`.
- **Maintainer scripts.** The scripts in `scripts/` (the demo and docs scrapers, the API reference generator) are not part of the npm package and never run in the server.
- **Reporting a vulnerability:** https://www.amcharts.com/report-vulnerability/

## Privacy

Neither the hosted server nor the npm package needs an account or asks for personal data.

- **Hosted server** (`https://mcp.amcharts.com/mcp`):
  - **What your AI app sends:** a search phrase, a chart type, a doc path or an example name, and for `show_chart` the chart's config with the data to draw and an optional title. These are used only to build the answer, and are not logged or stored. Your AI app may add its own details to each call (ChatGPT adds your locale, a browser hint, a coarse location and anonymized IDs); the server doesn't read, log or store them. There's no sign-in, and the server can't see your chats, memory, files or account.
  - **Use:** amCharts uses this data only to answer the request and count usage. It isn't used for AI training, AI evaluation or advertising, and it isn't sold or shared.
  - **Charts in the chat:** `show_chart`'s page runs inside your AI app. It loads files only from `cdn.amcharts.com`, and its security policy blocks it from connecting anywhere. Those requests carry no chart data, though the files requested show the type of chart, for a map its region, and any pictures it uses, such as flags. Like any web request, they show the CDN your IP address and browser. The values table under the chart sends nothing. If a chart fails to draw, or part of its config is left out, the page tells the assistant through your AI app. Asking for the chart only leaves out the values table, Save image and the Chart Maker button.
  - **Chart Maker:** the "Open in Chart Maker" button puts the chart's title and config, with its data, into a `live.amcharts.com` link, which your AI app opens; nothing is sent until you click it. The data is in the part of the link after "#", which browsers don't send to the server. Chart Maker keeps it as a draft in your browser and stores it on amCharts' servers only if you save or publish the chart. Once Chart Maker opens, [its privacy policy](https://live.amcharts.com/privacy) applies.
  - **Save image** makes the SVG or PNG in the page and hands it to your AI app to save (Claude asks you first). The first click loads amCharts' exporting plugin from `cdn.amcharts.com`; none of the chart's data goes to amCharts. A saved SVG links to the chart's pictures, such as flags, so opening it loads them from where they are.
  - **Usage counts:** the server counts connections and tool calls in Cloudflare's Workers Analytics Engine: the time, the endpoint, the tool, whether the call succeeded (on `/mcp`; on the legacy `/sse` only that it was received), and the kind of app (Claude, ChatGPT, Cursor, VS Code or other). Each value comes from a fixed list. Nothing your AI app sends is counted or kept: no search phrase, chart, data, app name, IP address or session ID. Cloudflare deletes the counts after three months.
  - **Sessions:** `/mcp` has no sessions and keeps no request content. The older `/sse` endpoint keeps a small session record, without the messages or tool arguments your AI app sends, and deletes it 24 hours after the session's last request.
  - **Logs:** Workers invocation logs are off, so the server doesn't log every request. It runs on Cloudflare Workers, and Cloudflare processes each request, including its IP address, to deliver it. When a request to `/mcp` fails, our code logs only the error's type, and Cloudflare adds the request's method, full URL and request ID. On the legacy `/sse` endpoint, the `agents` library logs its own error messages, which can include the session's ID, and our code logs when a session's cleanup can't be scheduled. Error and warning messages are kept for up to 7 days.
- **npm package:** it runs on your computer over stdio and sends nothing to amCharts or anyone else. A chart `show_chart` draws in your AI app loads amCharts from `cdn.amcharts.com`, as on the hosted server.
- **Policy and questions:** see [Privacy in the amCharts AI plugins](https://www.amcharts.com/ai-plugin-privacy/), or write to contact@amcharts.com.

## License

MIT
