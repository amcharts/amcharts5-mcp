---
title: "Using amCharts 5 with Figma"
source: "https://docs.amcharts.com/v5/getting-started/integrations/figma/"
scraped: "2026-12-14"
---

> amCharts plugins for Figma insert charts and maps into designs as editable layers. In Dev Mode, a chart from Chart Maker comes with its amCharts 5 code. Figma Make and the Figma agent can build amCharts 5 charts from a prompt.

amCharts plugins for Figma insert charts and maps into designs as editable vector layers. If a design you get has a chart made with Chart Maker, its code is in Dev Mode.

All plugins: [amCharts on Figma Community](https://www.figma.com/@amcharts).

[Figma Make and the Figma agent](https://docs.amcharts.com/v5/getting-started/integrations/figma/#figma-make-and-the-figma-agent) can build amCharts 5 charts from a prompt.

## Chart Maker

[Chart Maker by amCharts](https://www.figma.com/community/plugin/1696480536524252115/chart-maker-by-amcharts) runs Chart Maker inside Figma and inserts charts and maps as editable vector layers.

* In Dev Mode, each chart's code is ready for React, Vue, Angular, Svelte, React Native and HTML, plus its [JSON config](https://docs.amcharts.com/v5/concepts/serializing/). The code is built on amCharts 5. For each framework, see "[Integrations](https://docs.amcharts.com/v5/getting-started/integrations/)".
* Works in Figma Design, FigJam, Slides and Dev Mode.
* Free, no account. Charts in designs carry no logo. The code uses amCharts 5, which is free with a small amCharts logo on the chart; a commercial license removes it.

## SVG maps

[SVG maps by amCharts](https://www.figma.com/community/plugin/1696560240616330453/svg-maps-by-amcharts) runs the SVG Map Generator inside Figma and inserts the world, a country or a state, one named layer per region.

* In Dev Mode, the map is an SVG file with one path per region, with its id and name.
* For an interactive map, the same maps are in amCharts 5: see "[Map chart](https://docs.amcharts.com/v5/charts/map-chart/)".

## Other plugins

* [Gantt by amCharts](https://www.figma.com/community/plugin/1570003857736891973/gantt-by-amcharts)
* [Pixel maps by amCharts](https://www.figma.com/community/plugin/1572983978396878578/pixel-maps-by-amcharts)

## Figma Make and the Figma agent

Connect them to the [amCharts MCP server](https://docs.amcharts.com/v5/ai/mcp/), and they write amCharts 5 charts and maps from the current docs and examples.

> **Note:** Custom connectors need a paid Figma plan and edit access to the file. On Organization and Enterprise plans, only admins can create them by default.

### Connecting the MCP server

1. In the prompt box, click **Add context**, hover over **Connectors** and select **Manage**.
2. On the **Created by you** tab, click **Create**.
3. Name the connector `amCharts` and set the MCP server URL to `https://mcp.amcharts.com/mcp`.
4. Under **Advanced settings**, choose **No authentication**: the server needs no sign-in. Click **Create**.
5. If the connector shows a **Connect** button, click it.
6. Click **Manage** on the connector and set its tools to **Always run**, so Figma doesn't ask before each lookup. The tools only read our docs and examples.

> **More info:** See "[Create and use custom MCP connectors](https://help.figma.com/hc/en-us/articles/38147204302743-Create-and-use-custom-MCP-connectors-in-the-Figma-agent-and-Figma-Make)" in Figma's help.

### Asking for a chart

Name amCharts in your prompt:

```sh title="Prompt"
Build a sales dashboard with amCharts: a world map colored by
revenue per country, and a line chart of monthly sales below it.
```

To make sure Figma uses the connector, type **@** and select **amCharts**.

A link to a [demo](https://www.amcharts.com/demos/) or to a page or section of these docs works too:

```sh title="Prompt"
Make a dashboard page with our own data around
https://www.amcharts.com/demos/sankey-diagram/
```
