---
title: "Pie chart with a legend with dynamically-sized labels"
source: "https://docs.amcharts.com/v5/tutorials/pie-chart-with-a-legend-with-dynamically-sized-labels/"
scraped: "2026-12-14"
---

This demo shows how we can use events to dynamically set width for the Pie chart's legend labels, so that the legend takes up all available space, left from the pie itself, as well as truncates the labels if there's no space available.

If the legend only has to fit into the chart, and needn't take all the space left, set [`autoFit: true`](https://docs.amcharts.com/v5/concepts/legend/#fitting-into-the-chart) on it: names that are too wide are shortened, without any events.

Example: [Pie chart with a legend with dynamically-sized labels](https://docs.amcharts.com/embeds/v5/pie-chart-with-a-legend-with-dynamically-sized-labels/). Its code: get_example(path: "examples/docs-demos/pie-chart-with-a-legend-with-dynamically-sized-labels").
