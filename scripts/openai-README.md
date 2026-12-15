# amCharts 5

Build charts and maps with [amCharts 5](https://www.amcharts.com/), the JavaScript charting library, with your AI assistant. The plugin bundles two things:

- **The amCharts MCP server** at `https://mcp.amcharts.com/mcp`. It gives the assistant:
  - the amCharts 5 skill: rules and working patterns for every chart type in the library, from XY, pie and map charts to hierarchy, flow, radar, stock and Gantt charts, timelines, word clouds and Venn diagrams. It also covers setup, themes, colors, legends, tooltips, exporting, JSON configs, amCharts' packages for React, Vue, Angular, Svelte and React Native, and the mistakes that code written from older knowledge makes most often;
  - the amCharts 5 documentation, with 170+ tutorials;
  - 890+ working code examples;
  - the API reference for every class, generated from the library's typings;
  - the list of map files.

  All its tools are read-only.
- **A short skill.** It tells the assistant when to use amCharts, which of the server's tools to call for what, and the rules every chart needs. The assistant reads it when a request is about amCharts or a chart it can build. The skill holds no reference material of its own, so the plugin stays current without an update: the server has the current content.

## Using it

Ask for a chart, for example:

- "Make a stacked column chart of monthly sales by region, with a legend."
- "Show a world map with a bubble for each of our offices."
- "Add a date axis with a scrollbar to this line chart."

The assistant writes amCharts 5 code for your page or app, and looks up the documentation, examples or API reference when it needs more.

## What the plugin sends, and privacy

The skill is text: it runs nothing and sends nothing. The MCP server receives the assistant's tool requests, such as a search phrase, a chart type or a doc path. Neither part needs an account or asks for personal data.

- **What a tool request contains** is used only to build the answer, and is not logged or stored.
- **Sessions:** the plugin connects to `/mcp`, which has no sessions and keeps no request content.
- **Logs:** per-request logs are off, so the server doesn't log every request. It runs on Cloudflare Workers, and Cloudflare processes each request, including its IP address, to deliver it. Error and warning messages are logged and kept for up to 7 days. They can include a request's method, full URL and request ID, but not its body or tool arguments.

The details are in the [Privacy section of the server's README](https://github.com/amcharts/amcharts5-mcp#privacy) and in the [amCharts privacy policy](https://www.amcharts.com/privacy-policy/).

## More

- **amCharts and AI:** https://docs.amcharts.com/v5/ai/
- **Source:** the [amcharts5-mcp repository](https://github.com/amcharts/amcharts5-mcp), which also holds the MCP server. The skill the server serves is the [amCharts 5 skill](https://github.com/amcharts/amcharts5-skill).
- **Issues:** https://github.com/amcharts/amcharts5-mcp/issues
- **License:** MIT (this plugin). amCharts 5 has its own license: see [Licenses explained](https://www.amcharts.com/pricing/licenses-explained/).
