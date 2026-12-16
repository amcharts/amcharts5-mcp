# amCharts 5

Build charts and maps with amCharts 5, the JavaScript charting library, with your AI assistant. The plugin has two parts:

- **The amCharts 5 skill.** A short guide that tells the assistant when amCharts fits, how to look things up, and which rules apply to every chart.
- **The amCharts server.** It gives the assistant the current amCharts 5 documentation, hundreds of working examples, the reference for every class and the list of map files, and it draws charts in the chat. All its tools are read-only.

It covers every chart type in the library: line, column, area, candlestick and scatter charts, pie and funnel charts, maps, treemaps and other hierarchy charts, Sankey and chord diagrams, radar charts and gauges, stock charts, Gantt charts, timelines, word clouds and Venn diagrams.

## Connecting the server

The server is part of the plugin and needs no account. In Claude's apps, look under Connectors on the plugin's page: if the amCharts connector isn't connected yet, connect it there. On Team and Enterprise plans, an owner does this for the organization first, and then each person connects it for themselves. Elsewhere it connects by itself.

Without the server, the assistant has only the short guide, not the documentation and examples.

## Using it

Ask for a chart, for example:

- "Make a stacked column chart of monthly sales by region, with a legend."
- "Show a world map with a bubble for each of our offices."
- "Add a date axis with a scrollbar to this line chart."
- "Show this budget as a Sankey diagram."

Ask to see your data, and the chart appears right in the chat, with a table of its values and a button that opens it in Chart Maker, amCharts' online editor, to change, save or publish it. Ask for code, and the assistant looks up the documentation and examples it needs and writes amCharts 5 code for your page or app.

## What the plugin sends, and privacy

The skill is text: it runs nothing and sends nothing. The server receives the assistant's requests, such as a search phrase, a chart type or the name of a page, and for a chart in the chat, the chart with its data. Neither part needs an account or asks for personal data.

- **What a request contains** is used only to build the answer. It is not logged or stored.
- **Charts in the chat** load amCharts from amCharts' own servers. The Chart Maker button sends the chart and its data to Chart Maker only when you click it.
- **Usage counts:** the server counts connections and tool calls: which tool, whether it worked and the kind of app. Nothing the assistant sends is counted.
- **Sessions:** there are none, so nothing about a conversation is kept.
- **Logs:** the server doesn't log every request. It runs on Cloudflare, which processes each request, including its IP address, to deliver it. Error and warning messages are logged and kept for up to 7 days. They can include a request's method, address and ID, but not its contents.

The documentation, the support page, the privacy policy and the terms are in this plugin's directory listing.

## License

The plugin has the MIT license. amCharts 5 has its own license: it is free to use with a small amCharts logo on each chart, and a commercial license removes the logo.
