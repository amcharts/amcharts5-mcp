---
title: "Handling long category axis labels"
source: "https://docs.amcharts.com/v5/tutorials/handling-long-category-axis-labels/"
scraped: "2026-12-15"
---

> This tutorial looks at ways on how to handle situations where labels of a CategoryAxis are too long to comfortably fit.

This tutorial looks at ways on how to handle situations where labels of a [CategoryAxis](https://docs.amcharts.com/v5/charts/xy-chart/axes/category-axis/) are too long to comfortably fit.

## Wrapping or truncating

Since version 5.25.2, an X axis renderer can wrap labels to the width of their category:

TypeScript:

```ts
let xRenderer = am5xy.AxisRendererX.new(root, {
  autoLabels: true,
  autoLabelBehavior: "wrap"
});
```

JavaScript:

```js
var xRenderer = am5xy.AxisRendererX.new(root, {
  autoLabels: true,
  autoLabelBehavior: "wrap"
});
```

To truncate them to that width instead, also set `oversizedBehavior: "truncate"` on the labels.

For all settings, see [Rotating, staggering or wrapping labels](https://docs.amcharts.com/v5/charts/xy-chart/axes/#rotating-staggering-or-wrapping-labels).

### Wrapping in earlier versions

We can use an event and `oversizedBehavior` on axis labels. Leave `autoLabels` off:

TypeScript:

```ts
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
  xRenderer.labels.template.set("maxWidth", cellWidth)
});
```

JavaScript:

```js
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
  xRenderer.labels.template.set("maxWidth", cellWidth)
});
```

The above code uses axis' event of `cellWidth` (which reports whenever cell width is changed) to apply actual `maxWidth` setting to the labels template. `oversizedBehavior: "wrap"` uses `maxWidth` to automatically wrap labels.

Example: [Auto-wrapping category axis labels](https://docs.amcharts.com/embeds/v5/auto-wrapping-category-axis-labels/). Its code: get_example(path: "examples/docs-demos/auto-wrapping-category-axis-labels").

Similarly, we can also make labels truncate by using `oversizedBehavior: "truncate"` (instead of `"wrap"`).

TypeScript:

```ts
xRenderer.labels.template.setAll({
  oversizedBehavior: "truncate",
  textAlign: "center"
});
```

JavaScript:

```js
xRenderer.labels.template.setAll({
  oversizedBehavior: "truncate",
  textAlign: "center"
});
```

Example: [Auto-truncating category axis labels](https://docs.amcharts.com/embeds/v5/auto-truncating-category-axis-labels/). Its code: get_example(path: "examples/docs-demos/auto-truncating-category-axis-labels").

## Auto-rotating labels

Since version 5.25.2, an X axis renderer can rotate labels, or place every other one in a second row, when they don't fit side by side:

TypeScript:

```ts
let xRenderer = am5xy.AxisRendererX.new(root, {
  autoLabels: true,
  autoLabelBehavior: "rotate" // or "stagger"
});
```

JavaScript:

```js
var xRenderer = am5xy.AxisRendererX.new(root, {
  autoLabels: true,
  autoLabelBehavior: "rotate" // or "stagger"
});
```

For all settings, see [Rotating, staggering or wrapping labels](https://docs.amcharts.com/v5/charts/xy-chart/axes/#rotating-staggering-or-wrapping-labels).

### In earlier versions

We can rotate labels ourselves, when the axis' cell width gets smaller than the labels.

This needs `autoLabels: false` on the X axis renderer. With `autoLabels` on (the `ResponsiveMax` theme turns it on) the axis skips labels that don't fit, so they are never rotated:

TypeScript:

```ts
let xRenderer = am5xy.AxisRendererX.new(root, {
  minGridDistance: 30,
  autoLabels: false
});
```

JavaScript:

```js
var xRenderer = am5xy.AxisRendererX.new(root, {
  minGridDistance: 30,
  autoLabels: false
});
```

TypeScript:

```ts
// Automatically rotate all labels if at least one of them
// does not fit into certain width
xAxis.onPrivate("cellWidth", function(cellWidth) {
  let rotated = false;
  xRenderer.labels.each(function(label) {
    if (label.width() > cellWidth) {
      rotated = true;
    }
  });
  
  if (rotated) {
    xRenderer.labels.template.setAll({
      rotation: -45,
      centerX: am5.p100
    });
  }
  else {
    xRenderer.labels.template.setAll({
      rotation: 0,
      centerX: am5.p50
    });
  }
});
```

JavaScript:

```js
// Automatically rotate all labels if at least one of them
// does not fit into certain width
xAxis.onPrivate("cellWidth", function(cellWidth) {
  var rotated = false;
  xRenderer.labels.each(function(label) {
    if (label.width() > cellWidth) {
      rotated = true;
    }
  });
  
  if (rotated) {
    xRenderer.labels.template.setAll({
      rotation: -45,
      centerX: am5.p100
    });
  }
  else {
    xRenderer.labels.template.setAll({
      rotation: 0,
      centerX: am5.p50
    });
  }
});
```

Example: [Auto-rotating category axis labels](https://docs.amcharts.com/embeds/v5/auto-rotating-category-axis-labels/). Its code: get_example(path: "examples/docs-demos/auto-rotating-category-axis-labels").
