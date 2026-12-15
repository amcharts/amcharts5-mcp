---
title: "Auto-wrapping category axis labels"
source: "https://docs.amcharts.com/v5/tutorials/auto-wrapping-category-axis-labels/"
scraped: "2026-12-15"
---

> This demo shows how we can use an event and oversizedBehavior on labels of a category axis, to wrap them automatically.

This demo shows how we can use an event and `oversizedBehavior` on labels of [a category axis](https://docs.amcharts.com/v5/charts/xy-chart/axes/category-axis/), to wrap them automatically. The event sets the labels' `maxWidth` whenever the width of the axis' cells (private setting `cellWidth`) changes.

Since version 5.25.2, an X axis renderer can do this by itself, with [`autoLabelBehavior: "wrap"`](https://docs.amcharts.com/v5/charts/xy-chart/axes/#rotating-staggering-or-wrapping-labels).

## The code

Here's the relevant code section:

TypeScript:

```ts
// Create axes

// Renderer
let xRenderer = am5xy.AxisRendererX.new(root, {
  minGridDistance: 30
});

// Axis
let xAxis = chart.xAxes.push(am5xy.CategoryAxis.new(root, {
  maxDeviation: 0.3,
  categoryField: "country",
  renderer: xRenderer,
  tooltip: am5.Tooltip.new(root, {})
}));

// Enable label wrapping
xRenderer.labels.template.setAll({
  oversizedBehavior: "wrap",
  textAlign: "center"
});

// Automatically set maxWidth on labels when it changes on an axis
xAxis.onPrivate("cellWidth", function(cellWidth) {
  xRenderer.labels.template.set("maxWidth", cellWidth);
});
```

JavaScript:

```js
// Create axes

// Renderer
var xRenderer = am5xy.AxisRendererX.new(root, {
  minGridDistance: 30
});

// Axis
var xAxis = chart.xAxes.push(am5xy.CategoryAxis.new(root, {
  maxDeviation: 0.3,
  categoryField: "country",
  renderer: xRenderer,
  tooltip: am5.Tooltip.new(root, {})
}));

// Enable label wrapping
xRenderer.labels.template.setAll({
  oversizedBehavior: "wrap",
  textAlign: "center"
});

// Automatically set maxWidth on labels when it changes on an axis
xAxis.onPrivate("cellWidth", function(cellWidth) {
  xRenderer.labels.template.set("maxWidth", cellWidth);
});
```

## Example

Example: [Wrapping category axis labels](https://docs.amcharts.com/embeds/v5/wrapping-category-axis-labels/). Its code: get_example(path: "examples/docs-demos/wrapping-category-axis-labels").

## Related info

* [Category axis docs](https://docs.amcharts.com/v5/charts/xy-chart/axes/category-axis/)
* [Handling oversized labels](https://docs.amcharts.com/v5/concepts/common-elements/labels/#oversized-text)
* [Handling long category axis labels](https://docs.amcharts.com/v5/tutorials/handling-long-category-axis-labels/): truncating and rotating
