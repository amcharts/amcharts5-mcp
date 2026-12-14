---
title: "Aligning a legend with plot container"
source: "https://docs.amcharts.com/v5/tutorials/aligning-a-legend-with-plot-container/"
scraped: "2026-12-14"
---

> This demo shows how we can use axis' events to monitor its width, and automatically adjust position of the legend, so it is aligned perfectly with the plot area.

This demo shows how we can put the legend into the chart's `bottomAxesContainer`, which has the same position and width as the plot area, so the legend is always aligned with the plot area. Create the legend after the axes, so that it goes below the X axis.

## Code

TypeScript:

```ts
let legend = chart.bottomAxesContainer.children.push(am5.Legend.new(root, {}));
```

JavaScript:

```js
var legend = chart.bottomAxesContainer.children.push(am5.Legend.new(root, {}));
```

## Demo

Example: [Aligning a legend with plot container](https://docs.amcharts.com/embeds/v5/aligning-a-legend-with-plot-container/). Its code: get_example(path: "examples/docs-demos/aligning-a-legend-with-plot-container").
