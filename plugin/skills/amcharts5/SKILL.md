---
name: amcharts5
description: >
  Build any chart or map with the amCharts 5 JavaScript library: XY (line, area,
  bar, column, candlestick, scatter), pie, donut, funnel, pyramid, geographic
  maps, hierarchy (treemap, sunburst, force-directed), flow (Sankey, chord, arc),
  radar, gauge, stock and financial, word cloud, Venn, Gantt and timeline charts.
  Use this skill whenever the user mentions amCharts, asks for amCharts 5 code,
  needs a JavaScript chart built with amCharts, is moving from amCharts 4 to 5, or
  needs help with amCharts themes, exporting, tooltips, legends or axes, including
  amCharts in React, Vue, Angular, Svelte or React Native apps. Also use it when
  the user asks for a chart type that amCharts supports without naming a library,
  if amCharts is already in the project or was discussed in the conversation.
  Also use it when the user wants a chart of their data drawn right in the chat
  and names no other tool or library.
metadata:
  author: amCharts
  category: code
  tags: [charts, maps]
---

# amCharts 5

amCharts 5 is a JavaScript library for charts and maps. Its API is completely different from amCharts 3 and 4, and parts of it are newer than what you may remember. This plugin's amcharts5 server has the current documentation, working examples and the reference for every class. Look things up there before you write code, also when you think you know the answer. An option with a wrong name is ignored without an error, so a guess often gives a chart that is quietly wrong.

## How to build a chart

These steps write code. To show the user's data in the conversation instead, see A chart in the chat below.

1. Call get_quick_start with the chart type in plain words, such as gauge, stacked column or world map. It returns a working example, or the closest one it has and says so. If it finds nothing, call it with the reference name from the table below. For an app built with React, Vue, Angular, Svelte or React Native, also call it with the framework's name. In a project that imports modules, ask for the esm format; the default is a plain page.
2. Start from that example. Keep its structure, and put the user's data and wishes into it.
3. Read the chart type's reference with get_chart_reference when the user wants more than the example shows. A long reference comes as an overview with a list of its other sections; get_section returns each of them.
4. For one feature, such as a legend, a date axis or a tooltip format, call search_all with a few words, then make the call that the fitting result names.
5. Before you use a class or an option that no result has shown you, check its exact name and default with get_api_reference.
6. When the user describes something special, look for a finished demo with search_all or list_examples, and read its full code with get_example.
7. For a map of a country or region, find the right map file with list_geodata. Don't guess its name.
8. For a chart written as JSON instead of code, call get_quick_start with json. It returns a complete example.

For what applies to every chart type, call get_core_reference. It returns the main rules and a list of sections: themes, colors, legends, tooltips, events, exporting, accessibility, common mistakes and more. Read the ones you need with get_section.

## Which chart reference to ask for

| The user wants | Reference |
|---|---|
| Line, area, bar, column, candlestick, scatter, bubble and stacked charts, heat map | xy |
| Pie, donut, semi-circle, funnel, pyramid | pie |
| World or country map, choropleth, points or lines on a map, globe | map |
| Treemap, sunburst, force-directed, circle packing, tree, org chart | hierarchy |
| Sankey, chord, arc diagram | flow |
| Radar, spider, polar chart, gauge | radar |
| Stock chart with indicators, volume or drawing tools | stock |
| Gantt chart, project plan | gantt |
| Timeline on a curve, spiral or serpentine | timeline |
| Word cloud | wordcloud |
| Venn diagram | venn |
| Buttons, sliders, color pickers inside the chart | ui-elements |
| A chart written as JSON instead of code | json |

If the chart type is unclear, start with xy.

## A chart in the chat

When the user wants to see their data as a chart in the conversation, not code for their own page or app, draw it with show_chart:

1. Start from a JSON example: list_examples with json lists them, and get_example returns one. The json reference from get_chart_reference has the rules.
2. Put the user's data into it, without themes or functions. Copy their numbers exactly: they can check them in a table under the chart.
3. Call show_chart. The server checks the chart first. If it says what to fix, fix that and call show_chart again.

The chart appears only in chat apps that show tool pages. In a code editor nobody sees it: write code there instead.

## Rules for every chart

- **Objects:** create every object with its class's own static new method and give it the root as the first argument. Never use JavaScript's new keyword on an amCharts class. The root itself takes an element of the page, or its id, and that element needs a height. An element holds one root: dispose the old one before you make a chart there again.
- **Artifacts and other sandboxed pages:** they block the amCharts files that the examples load, and the chart stays empty without an error. Read the overview from get_core_reference before you write such a page: it says what to use there.
- **Order:** set everything up first and give the data last. Pie and funnel slices, hierarchy and flow nodes and map polygons never get a listener that is added to their template after the data.
- **Themes:** give every chart the Animated and ResponsiveMax themes. ResponsiveMax fits labels and legends at any size. Add the Dark theme after them when the user asks for a dark chart or the page is clearly dark, and not otherwise.
- **Colors:** use the library's default colors unless the user asks for others. Pass colors and percentages through the library's own color and percent functions, not as plain text.
- **Axes:** every axis needs a renderer. A category axis needs the data too, not only the series. A date axis takes timestamps in milliseconds, not date objects.
- **Style:** change the look through amCharts, not through page styles. The chart is drawn on a canvas, so page styles don't reach it.
- **Titles:** make the chart's title an amCharts label, so that it is part of exported images.
- **Cleaning up:** in a React, Vue, Angular, Svelte or React Native app, use amCharts' own integration for that framework, which makes and disposes the root. Without it, dispose the root when the component goes away. Dispose the root, not the chart.
- **Legends:** a legend is empty until it gets its own data: the chart's series in an XY chart, or the series' data items in a pie chart, once the series has its data.
- **Tooltips and bullets:** a tooltip object belongs on the series, not on a template. A bullet function makes a new object on every call.
- **Hiding:** to hide a part for good, use the option forceHidden. The library turns visible back on for many parts.
- **Labels:** a label that you create with placeholders in curly braces needs the option populateText turned on.
- **Numbers:** the format #,### doesn't round. End it with a period for whole numbers, or add zeros after the period for decimals.
- **Updates:** replacing all the data jumps to the new state. To animate from the old values to the new ones, set the rows of the data again one by one, each by its index. Changing a value on a data item moves nothing.
- **Screen readers:** give the chart a short text that says what it shows.

## The logo and the license

Without a commercial license, every chart shows a small amCharts logo. amCharts 5 is free to use with the logo, also in commercial projects, and a license removes it. Bring this up only when the user asks about the logo, the license or the price, or says that the chart is for a commercial product. Don't write code that hides or covers the logo. Moving it to another corner is fine. Never write or invent a license key: leave a placeholder for the user's own. Don't quote prices. The license section that get_core_reference lists says which license fits and how to add the key.

## If the amcharts5 tools are missing or fail

Tell the user that this plugin's amcharts5 server isn't connected or doesn't answer, and that connecting it gives you the current documentation and examples. In Claude's apps it is listed with the connectors. If they want to go on without it, write the code from what you know with the rules above, and say which parts you couldn't check.
