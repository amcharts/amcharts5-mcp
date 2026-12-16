---
title: "amCharts MCP Server"
source: "https://docs.amcharts.com/v5/ai/mcp/"
scraped: "2026-12-16"
---

> The amCharts 5 MCP Server gives your AI assistant on-demand access to 2,500+ documents: documentation pages, working code examples, and API references. It queries only what it needs, keeping your context lean and your code accurate.

The amCharts 5 MCP Server gives your AI assistant on-demand access to 2,500+ documents: documentation pages, working code examples, and API references. It queries only what it needs, keeping your context lean and your code accurate. In Claude and ChatGPT, it can also [draw charts of your data in the chat](https://docs.amcharts.com/v5/ai/mcp/#charts-in-the-chat).

## What is MCP?

[Model Context Protocol (MCP)](https://modelcontextprotocol.io/) is an open standard that lets AI tools connect to external data sources. Instead of relying solely on training data, the AI can fetch current documentation and examples in real time. Most popular tools already support it, including Claude Code, Claude Desktop, claude.ai, ChatGPT, Cursor, Windsurf, VS Code with GitHub Copilot, Codex CLI, Gemini CLI, and Cline.

In Claude and ChatGPT, the quickest way is the **amCharts 5 plugin**, which also adds a short amCharts 5 skill that uses the server. Elsewhere, connect in one of two ways: the **hosted server** (just add a URL, nothing to install) or a **local install** via npm.

## Installation

### Claude: the amCharts 5 plugin

The plugin adds this MCP server (hosted, no sign-in) and a short amCharts 5 skill that uses it. On claude.ai and in the Desktop app, Claude can then draw [charts in the chat](https://docs.amcharts.com/v5/ai/mcp/#charts-in-the-chat). To install it:

* **claude.ai and the Claude Desktop app** - open the [amCharts 5 plugin](https://claude.ai/customize/plugins/id/88417dfb-479c-409d-8571-796c3a299aac%40anthropic-plugin-directory) and install it. Then check that the server is connected: open the plugin from [your plugins](https://claude.ai/customize/plugins/yours) and look under **Connectors**. If amCharts 5 isn't shown as **Connected**, connect it there (no account needed). On Team and Enterprise plans, an Owner adds it for the organization first.
* **Claude Code** - in a session:

```sh
/plugin install amcharts-5@anthropic-plugin-directory
```

Or in your shell:

```sh
claude plugin install amcharts-5@anthropic-plugin-directory
```

To add only the server, without the skill, use the Claude Code command or the Connectors Directory link under [Hosted server](https://docs.amcharts.com/v5/ai/mcp/#hosted-server-no-install).

### ChatGPT: the amCharts 5 plugin

The [amCharts 5 plugin](https://chatgpt.com/plugins/plugin_asdk_app_6ada25db53b4819184e6dc760cb5daf5) adds this MCP server (hosted) and a short amCharts 5 skill that uses it. Open it and install it. ChatGPT can then draw [charts in the chat](https://docs.amcharts.com/v5/ai/mcp/#charts-in-the-chat).

To add only the server, without the skill, see ChatGPT under [Hosted server](https://docs.amcharts.com/v5/ai/mcp/#hosted-server-no-install).

### Hosted server (no install)

The simplest option: point your AI client at our hosted endpoint. No package to install, and it always runs the latest version.

```
https://mcp.amcharts.com/mcp
```

Pick your tool below. Each snippet registers the server under the name `amcharts5`.

**Claude Code** - the [plugin](https://docs.amcharts.com/v5/ai/mcp/#claude-the-amcharts-5-plugin) adds the server and a short skill. For the server only, one command:

```sh
claude mcp add --transport http amcharts5 https://mcp.amcharts.com/mcp
```

Add `-s user` after `add` to make it available in all projects instead of just the current one.

**Claude Desktop / claude.ai** - the [plugin](https://docs.amcharts.com/v5/ai/mcp/#claude-the-amcharts-5-plugin) adds the server and a short skill. For the server only, [add amCharts 5 to Claude](https://claude.ai/directory/amcharts) from the Connectors Directory, or go to **Settings > Connectors > Add custom connector** and paste `https://mcp.amcharts.com/mcp`.

**ChatGPT** - the [plugin](https://docs.amcharts.com/v5/ai/mcp/#chatgpt-the-amcharts-5-plugin) adds the server and a short skill. For the server only (also on the Free plan), open [Plugins](https://chatgpt.com/plugins) > **+** > **Add custom MCP server**. Name it amCharts, set the URL to `https://mcp.amcharts.com/mcp` and Authentication to **No authentication**, then click **Create as a plugin**. In a chat, type **@amCharts** to use it.

**Figma Make and the Figma agent** (paid Figma plans) - add a custom connector with the URL `https://mcp.amcharts.com/mcp`. For the steps, see "[Using amCharts 5 with Figma](https://docs.amcharts.com/v5/getting-started/integrations/figma/#figma-make-and-the-figma-agent)".

**Cursor** - add to `.cursor/mcp.json` (or `~/.cursor/mcp.json` for all projects):

```json
{
  "mcpServers": {
    "amcharts5": {
      "url": "https://mcp.amcharts.com/mcp"
    }
  }
}
```

**Windsurf** - add to `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "amcharts5": {
      "serverUrl": "https://mcp.amcharts.com/mcp"
    }
  }
}
```

**VS Code + GitHub Copilot** - add to `.vscode/mcp.json`:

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

**Codex CLI** (also used by the Codex app and IDE extension) - one command:

```sh
codex mcp add amcharts5 --url https://mcp.amcharts.com/mcp
```

Or add to `~/.codex/config.toml`:

```toml
[mcp_servers.amcharts5]
url = "https://mcp.amcharts.com/mcp"
```

**Gemini CLI** - one command (add `-s user` for all projects):

```sh
gemini mcp add --transport http amcharts5 https://mcp.amcharts.com/mcp
```

Or add to `.gemini/settings.json` (or `~/.gemini/settings.json`):

```json
{
  "mcpServers": {
    "amcharts5": {
      "httpUrl": "https://mcp.amcharts.com/mcp"
    }
  }
}
```

**Cline** (VS Code extension) - open the **MCP Servers** panel, choose **Remote Servers**, and paste the URL. Or add to its MCP settings JSON:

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

**Tools that only support local (stdio) servers** (e.g. Zed, Continue, Amazon Q Developer) - bridge to the hosted URL with [mcp-remote](https://www.npmjs.com/package/mcp-remote):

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

**Any other MCP client** that accepts a remote URL works too. Use the `/mcp` endpoint (Streamable HTTP). If your client only speaks the older SSE transport, use `https://mcp.amcharts.com/sse` instead.

### Local install (npm)

Prefer to run the server yourself - for offline use, or to pin a version? It's published on npm as [`@amcharts/amcharts5-mcp`](https://www.npmjs.com/package/@amcharts/amcharts5-mcp) and runs over stdio. Node.js 18 or newer is required.

#### Claude Code

Run one command to install globally (available in all projects):

```sh
claude mcp add -s user amcharts5 -- npx -y @amcharts/amcharts5-mcp
```

Or install for the current project only (omit `-s user`):

```sh
claude mcp add amcharts5 -- npx -y @amcharts/amcharts5-mcp
```

#### Cursor, Windsurf, Claude Desktop, Gemini CLI, and others

Add the following to your MCP configuration file:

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

Where to find the config file:

| Tool                | Config file                                                                        | Scope        |
| ------------------- | ---------------------------------------------------------------------------------- | ------------ |
| **Cursor**          | `.cursor/mcp.json` in project root                                                 | Per project  |
| **Cursor** (global) | `~/.cursor/mcp.json`                                                               | All projects |
| **Windsurf**        | `~/.codeium/windsurf/mcp_config.json`                                              | Global       |
| **Claude Desktop**  | `claude_desktop_config.json` - open it from **Settings > Developer > Edit Config** | Global       |
| **Gemini CLI**      | `.gemini/settings.json` (project) or `~/.gemini/settings.json` (global)            | Either       |
| **Cline**           | MCP Servers panel > Configure                                                      | Global       |

#### VS Code + GitHub Copilot

VS Code uses a slightly different format. Create or edit `.vscode/mcp.json` in your workspace:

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

#### Codex CLI

Codex uses TOML. Run one command:

```sh
codex mcp add amcharts5 -- npx -y @amcharts/amcharts5-mcp
```

Or add to `~/.codex/config.toml`:

```toml
[mcp_servers.amcharts5]
command = "npx"
args = ["-y", "@amcharts/amcharts5-mcp"]
```

#### Other MCP-compatible tools

For Continue, Amazon Q Developer, Zed, and other tools that support MCP, configure them to run:

```
npx -y @amcharts/amcharts5-mcp
```

Check your tool's documentation for the exact config format.

### Check that it works

Most tools list connected servers somewhere in their UI (Claude Code: run `/mcp`; Cursor and VS Code: the MCP settings page shows a green dot next to `amcharts5`). The quickest end-to-end test is to ask the AI something it can only answer by using the server:

```sh title="Prompt"
Using the amcharts5 MCP server, list the available chart types.
```

If the reply comes from a tool call rather than memory, you're set. Restart the tool if the server doesn't appear right after adding it - most clients only read the config on startup.

## Available tools

Once installed, the AI gets access to 13 tools: 12 that look up amCharts documentation, and `show_chart`, which draws a chart in the chat:

| Tool                  | What it does                                                                                                                                                                           |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `get_core_reference`  | Core amCharts 5 docs - setup, themes, colors, events, common pitfalls                                                                                                                  |
| `get_chart_reference` | Full reference for a chart type (e.g. "pie", "sankey", "treemap", "ui-elements")                                                                                                       |
| `list_chart_types`    | List all available chart types and their keywords                                                                                                                                      |
| `search_docs`         | Search the curated skill reference by keyword (or everything, with `scope: "all"`)                                                                                                     |
| `search_all`          | Search across **everything** - docs, examples, and API reference                                                                                                                       |
| `get_doc`             | Get a full documentation page (e.g. "charts/xy-chart/axes", "getting-started/integrations/react")                                                                                      |
| `get_section`         | Get a specific section from a reference file by heading                                                                                                                                |
| `get_quick_start`     | Get a minimal working template for any chart type, as a full HTML page or ES module code                                                                                               |
| `get_api_reference`   | Per-class API reference with full settings table and default values (e.g. "XYCursor", "Tooltip")                                                                                       |
| `list_examples`       | Browse all examples, optionally filtered by category                                                                                                                                   |
| `get_example`         | Get the full code for a specific example                                                                                                                                               |
| `list_geodata`        | Find map files - world, continents, countries, regions, US congressional districts - with each file's address, global name and import                                                  |
| `show_chart`          | Draw a chart of your data in the chat from an amCharts JSON config, in apps that show tool pages, such as Claude and ChatGPT. See [Charts in the chat](https://docs.amcharts.com/v5/ai/mcp/#charts-in-the-chat) |

You don't need to call these tools yourself. The AI decides which tools to use based on your request and fetches the relevant information automatically. If it doesn't, just tell it: "check the amcharts5 MCP server first".

## Charts in the chat

Ask to see your data as a chart, and the AI draws it with `show_chart`, right in the conversation:

```sh title="Prompt"
Using amCharts 5, show this budget as a Sankey diagram here in the chat:
Budget to Salaries 50, Budget to Rent 20, Budget to Marketing 30.
```

```sh title="Prompt"
Using amCharts 5, show this project plan as a Gantt chart here in the chat:
Design 2027-01-04 to 2027-01-15, Build 2027-01-11 to 2027-02-12,
Test 2027-02-08 to 2027-02-26.
```

* **Where:** apps that show tool pages (MCP Apps), such as Claude (claude.ai and the Desktop app) and ChatGPT. In code editors and terminals nothing is drawn: the AI writes code there, as usual.
* **Checked first:** the AI passes the chart as an amCharts JSON config. The server checks its types, settings, references and data columns, and tells the AI what to fix.
* **Under the chart:** a folded table of its values, and an **Open in Chart Maker** button that opens the chart on [live.amcharts.com](https://live.amcharts.com/) to edit, save or publish. Ask for the chart alone to leave both out.
* **Theme:** the chart follows the chat's light or dark theme.
* **Best for** charts that are hard to draw otherwise: Sankey diagrams, Gantt charts, treemaps, sunbursts, candlesticks, gauges, timelines and maps. Maps: the world, the continents, world regions such as Europe or Asia, and the USA only.

What the chart sends: see [Privacy](https://docs.amcharts.com/v5/ai/mcp/#privacy).

## What's inside

* **340+ documentation pages** - getting started, chart guides, concepts (themes, events, adapters, data, animations, accessibility), framework integration guides (React, Angular, Vue, Next.js, Svelte, and more), and 170+ tutorials
* **890+ code examples** - working demos (column/bar, line/area, pie/donut, maps, hierarchy, flow, radar/polar, stock, gauges, Gantt, timeline, and more), complete JSON configs, and the demos from the documentation pages
* **1,400+ API reference pages** - every class, interface and function in the library with its settings, defaults, properties, methods, events, and inheritance chain
* **670+ map files** - every map in `@amcharts/amcharts5-geodata`, found with `list_geodata`
* **Curated skill reference** - quick-start templates and chart-specific guides from the [amCharts 5 AI Skill](https://github.com/amcharts/amcharts5-skill)

The hosted server is updated with every amCharts release. For the local install, `npx -y` fetches the latest published version each time the server starts.

## Privacy

Neither the hosted server nor the npm package needs an account or personal data.

* **Hosted server:** what your AI app sends (a search phrase, a doc path, a chart's config and data) is used only to build the answer, and is not logged or stored. The server counts connections and tool calls by endpoint, tool, result and kind of app, each from a fixed list, never anything your app sends.
* **npm package:** runs on your computer and sends nothing to amCharts.
* **Charts in the chat:** the chart loads amCharts from `cdn.amcharts.com`. **Open in Chart Maker** puts the chart's config and data into the link it opens; nothing is sent until you click it.

Full details: [Privacy](https://github.com/amcharts/amcharts5-mcp#privacy) in the server's README.

## Links

[@amcharts/amcharts5-mcp on npm](https://www.npmjs.com/package/@amcharts/amcharts5-mcp) · [GitHub repository](https://github.com/amcharts/amcharts5-mcp) · [Using AI with amCharts 5](https://docs.amcharts.com/v5/ai/)
