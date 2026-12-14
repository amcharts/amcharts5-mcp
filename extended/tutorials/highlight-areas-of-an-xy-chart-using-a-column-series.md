---
title: "Highlight areas of an XY chart using a column series"
source: "https://docs.amcharts.com/v5/tutorials/highlight-areas-of-an-xy-chart-using-a-column-series/"
scraped: "2026-12-14"
---

> This demo shows how we can use a separate ColumnSeries to add square-shaped fills at any place on an XY chart.

This demo shows how we can use a separate `ColumnSeries` to add square-shaped fills at any place on an XY chart.

## Code

TypeScript:

```ts
let highlightSeries;
function addHighlight(data) {
  if (!highlightSeries) {
    highlightSeries = chart.series.push(
      am5xy.ColumnSeries.new(root, {
        xAxis: xAxis,
        yAxis: yAxis,
        valueYField: "y2",
        openValueYField: "y1",
        valueXField: "x2",
        openValueXField: "x1"
      })
    );
  }
  highlightSeries.columns.template.setAll({
    templateField: "settings",
    strokeOpacity: 0
  });
  highlightSeries.data.push(data);
}
```

JavaScript:

```js
var highlightSeries;
function addHighlight(data) {
  if (!highlightSeries) {
    highlightSeries = chart.series.push(
      am5xy.ColumnSeries.new(root, {
        xAxis: xAxis,
        yAxis: yAxis,
        valueYField: "y2",
        openValueYField: "y1",
        valueXField: "x2",
        openValueXField: "x1"
      })
    );
  }
  highlightSeries.columns.template.setAll({
    templateField: "settings",
    strokeOpacity: 0
  });
  highlightSeries.data.push(data);
}
```

## Demo

Example: [Using ColumnSeries to highlight square areas on an XYChart](https://docs.amcharts.com/embeds/v5/using-columnseries-to-highlight-square-areas-on-an-xychart/). Its code: get_example(path: "examples/docs-demos/using-columnseries-to-highlight-square-areas-on-an-xychart").
