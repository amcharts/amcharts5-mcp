# amCharts 5

Build charts and maps with [amCharts 5](https://www.amcharts.com/), the JavaScript charting library, in Cursor. The plugin has two parts:

- **A short skill.** It tells the agent when amCharts fits, which of the server's tools to call for what, and the rules every chart needs. It holds no reference material of its own, so the plugin stays current without an update: the server has the current content.
- **The amCharts MCP server** at `https://mcp.amcharts.com/mcp`. It gives the agent the full amCharts 5 skill, the current amCharts 5 documentation, hundreds of working examples, the reference for every class, generated from the library's typings, and the list of map files. All its tools are read-only, and it needs no account or key.

It covers every chart type in the library: line, column, area, candlestick and scatter charts, pie and funnel charts, maps, treemaps and other hierarchy charts, Sankey and chord diagrams, radar charts and gauges, stock charts, Gantt charts, timelines, word clouds and Venn diagrams.

## Install

Install **amCharts 5** from the [Cursor Marketplace](https://cursor.com/marketplace), or in Cursor: open **Customize**, find **amCharts 5** and select **Install**.

To use only the server, without the skill, add it to `.cursor/mcp.json` in your project, or to `~/.cursor/mcp.json` for all projects:

```json
{
  "mcpServers": {
    "amcharts5": {
      "url": "https://mcp.amcharts.com/mcp"
    }
  }
}
```

## Using it

Ask for a chart, for example:

- "Make a stacked column chart of monthly sales by region, with a legend."
- "Show a world map with a bubble for each of our offices."
- "Add a date axis with a scrollbar to this line chart."
- "Turn this budget into a Sankey diagram."

The agent looks up a working example and the documentation on the server, then writes amCharts 5 code for your page or app: a plain page, ES modules, or amCharts' packages for React, Vue, Angular, Svelte and React Native. When you only want to see a chart of your data, it writes one HTML page with the chart for you to open in a browser.

## What the plugin sends, and privacy

The skill is text: it runs nothing and sends nothing. The MCP server receives the agent's tool requests, such as a search phrase, a chart type or a doc path, and for the `show_chart` tool, which draws a chart in chat apps, the chart's config with its data and an optional title. Neither part needs an account or asks for personal data.

- **What a tool request contains** is used only to build the answer, and is not logged or stored.
- **Charts in the chat:** if your Cursor shows `show_chart`'s page, the page loads amCharts from `cdn.amcharts.com`. Its "Open in Chart Maker" button puts the chart's title and config, with its data, into a link to `live.amcharts.com`; nothing is sent until you click it.
- **Usage counts:** the server counts connections and tool calls: the endpoint, the tool, whether the call succeeded and the kind of app. Each value comes from a fixed list. Nothing the agent sends is counted or kept: no search phrase, chart, data, IP address or session ID.
- **Sessions:** the plugin connects to `/mcp`, which has no sessions and keeps no request content.
- **Logs:** per-request logs are off, so the server doesn't log every request. It runs on Cloudflare Workers, and Cloudflare processes each request, including its IP address, to deliver it. Error and warning messages are logged and kept for up to 7 days. They can include a request's method, full URL and request ID, but not its body or tool arguments.

The details are in the [Privacy section of the server's README](https://github.com/amcharts/amcharts5-mcp#privacy) and on [Privacy in the amCharts AI plugins](https://www.amcharts.com/ai-plugin-privacy/).

## More

- **amCharts and AI:** https://docs.amcharts.com/v5/ai/
- **Source:** the [amcharts5-mcp repository](https://github.com/amcharts/amcharts5-mcp), which also holds the MCP server. The skill the server serves is the [amCharts 5 skill](https://github.com/amcharts/amcharts5-skill).
- **Issues:** https://github.com/amcharts/amcharts5-mcp/issues
- **License:** MIT (this plugin). amCharts 5 has its own license: it is free to use with a small amCharts logo on each chart, and a commercial license removes the logo. See [Licenses explained](https://www.amcharts.com/pricing/licenses-explained/).
