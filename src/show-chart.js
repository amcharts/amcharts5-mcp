// show_chart: draws an amCharts JSON config inside the chat (MCP Apps). The
// server checks the config (chart-check.js) and answers in text; a chat app
// that shows tool pages opens chart-page.html, which draws the config with the
// library from cdn.amcharts.com. Nothing is stored.
import { z } from "zod";
import { checkConfig } from "./chart-check.js";

export const CHART_PAGE_URI = "ui://amcharts/chart-v1.html";
const GEODATA_BASE = "https://cdn.amcharts.com/lib/5/geodata/";

const SHOW_CHART_DESCRIPTION = [
  "Draws an amCharts 5 chart inside the chat from an amCharts JSON config, for a person who wants to see their data as a chart.",
  "Use it when someone asks to see, show, plot, chart or visualize data in the conversation. Don't use it when they ask for code, a page, a component or a config to put in their own project: then write amCharts code as usual (get_quick_start) and don't call this tool.",
  "The chart appears only in chat apps that show tool pages, such as Claude and ChatGPT. In a code editor or a terminal nobody sees it: write code there instead.",
  "Best for charts that are hard to draw otherwise: Sankey diagrams, Gantt charts, treemaps, sunbursts, candlesticks, gauges, timelines and maps. Maps: the world, the continents, world regions such as Europe or Asia, and the USA only (geoJSON am5geodata_worldLow, am5geodata_continentsLow, am5geodata_region_world_europeLow, am5geodata_usaLow and the like).",
  "Before calling it, get a config to start from: get_example(path: \"examples/json-configs/<name>\") (list_examples(\"json-configs\") lists them), and the rules in get_chart_reference(\"json\"). Every object has \"type\"; settings go in \"settings\", rows in \"properties\": {\"data\": [...]}; colors are {\"type\": \"Color\", \"value\": \"#hex\"}; no functions and no themes.",
  "The server checks the config and answers with what it drew or what to fix; fix the errors and call it again. Copy the person's numbers exactly: they can check them in a table under the chart.",
].join(" ");

// registerTool: tools.js's wrapper (titles, argument guard). chart: { page, index }
export function registerShowChart(server, registerTool, chart) {
  const { page, index } = chart;
  const libVersion = index.generatedFrom.split("@").pop();
  const cdnBase = `https://cdn.amcharts.com/lib/version/${libVersion}/`;

  registerTool(
    "show_chart",
    {
      title: "amCharts chart",
      description: SHOW_CHART_DESCRIPTION,
      inputSchema: {
        config: z.record(z.string(), z.any()).describe("The amCharts 5 JSON config: an object with a top-level \"type\" (XYChart, PieChart, MapChart, Gantt, Sankey, Treemap…)."),
        title: z.string().max(200).optional().describe("A short title shown above the chart."),
        chartOnly: z.boolean().optional().describe("true leaves out the controls under the chart: the values table, Save image and the Chart Maker button. Set it only when the person asks for the chart alone."),
      },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
      _meta: {
        ui: { resourceUri: CHART_PAGE_URI },
        "openai/outputTemplate": CHART_PAGE_URI,
        "openai/toolInvocation/invoking": "Drawing the chart…",
        "openai/toolInvocation/invoked": "Chart drawn",
      },
    },
    async ({ config, title, chartOnly }) => {
      const check = checkConfig(config, index);
      const drawable = check.errors.length === 0;
      const meta = {
        "amcharts/chart": {
          drawable,
          errors: check.errors,
          files: check.files,
          geodata: check.geodata,
          cdnBase,
          geodataBase: GEODATA_BASE,
        },
      };
      if (!drawable) {
        return {
          isError: true,
          content: [{ type: "text", text: `The chart wasn't drawn. Fix these in the config and call show_chart again:\n- ${check.errors.join("\n- ")}${check.warnings.length ? `\n\nAlso:\n- ${check.warnings.join("\n- ")}` : ""}\n\nThe rules: get_chart_reference("json").` }],
          _meta: meta,
        };
      }
      const what = `${check.chartType}${check.geodata.length ? ` (${check.geodata.map((g) => g.replace(/^geodata\//, "").replace(/\.js$/, "")).join(", ")})` : ""}`;
      const warnings = check.warnings.length ? `\n\nThe parser ignores these; fix them if they matter:\n- ${check.warnings.join("\n- ")}` : "";
      return {
        content: [{ type: "text", text: `The config passed the check: ${what}${title ? `, ${JSON.stringify(title)}` : ""}. A chat app that shows tool pages draws it for the person${chartOnly ? ", without the values table, Save image and the Chart Maker button" : ". Under the chart, the person can open a table of its values, save the chart as an SVG or PNG image (in apps that save files, such as Claude), and open it in Chart Maker (live.amcharts.com) to edit, save or publish it"}. If it fails to draw there, the app tells you with the person's next message.${warnings}` }],
        structuredContent: { checked: true, chartType: check.chartType, warnings: check.warnings.length },
        _meta: meta,
      };
    },
  );

  server.registerResource(
    "amCharts chart",
    CHART_PAGE_URI,
    { title: "amCharts chart", description: "Draws an amCharts 5 chart from the show_chart tool's config.", mimeType: "text/html;profile=mcp-app" },
    async () => ({
      contents: [{
        uri: CHART_PAGE_URI,
        mimeType: "text/html;profile=mcp-app",
        text: page,
        _meta: {
          ui: {
            csp: { resourceDomains: ["https://cdn.amcharts.com"], connectDomains: [] },
            prefersBorder: true,
          },
          "openai/widgetCSP": { resource_domains: ["https://cdn.amcharts.com"], connect_domains: [], redirect_domains: ["https://live.amcharts.com"] },
          "openai/widgetPrefersBorder": true,
          "openai/widgetDescription": "An amCharts chart of the data in the conversation, with a table of its values.",
        },
      }],
    }),
  );
}
