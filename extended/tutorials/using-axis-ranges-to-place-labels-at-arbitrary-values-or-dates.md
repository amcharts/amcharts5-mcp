---
title: "Using axis ranges to place labels at arbitrary values or dates"
source: "https://docs.amcharts.com/v5/tutorials/using-axis-ranges-to-place-labels-at-arbitrary-values-or-dates/"
scraped: "2026-12-14"
---

Axes of various types follow their own logic when they choose where to place its grid and labels. However, sometimes you need to place those labels at precisely value X, or on date Y. That's where axis ranges might come in handy, which is the focus of this tutorial.

## Prerequisites

Just to refresh your memory - axis ranges is a way to highlight specific point or a range on an axis, together with custom label, fill, and grid line.

> **More info:** For more information make sure you check out our dedicated "[Axis ranges](https://docs.amcharts.com/v5/charts/xy-chart/axes/axis-ranges/)" article.

## Base chart

Let's start with a very regular `XYChart` with `ValueAxis` as its Y-axis, `DateAxis` on its X-axis.

![Line chart with three series and default grid and labels on both axes](https://docs.amcharts.com/v5/images/tutorials/using-axis-ranges-to-place-labels-at-arbitrary-values-or-dates/image-1-1024x470.png)

## Disabling default labels and grid

If we're going to be placing labels using our own logic, we probably don't need build-in labels getting in the way.

Let's disable them:

TypeScript:

```ts
var rendererY = yAxis.get("renderer");
rendererY.grid.template.set("forceHidden", true);
rendererY.labels.template.set("forceHidden", true);
```

JavaScript:

```js
var rendererY = yAxis.get("renderer");
rendererY.grid.template.set("forceHidden", true);
rendererY.labels.template.set("forceHidden", true);
```

If we do these for both axes, we end up with a perfectly "naked" chart.

![Line chart with three series and no axis grid or labels](https://docs.amcharts.com/v5/images/tutorials/using-axis-ranges-to-place-labels-at-arbitrary-values-or-dates/image-1024x470.png)

## Adding custom grid and labels

Now that we've demolished all grid and labels, we can start rebuilding it the way we see fit.

### ValueAxis

Let's start with the `ValueAxis`.

Say we want to have a fixed grid with labels at precisely `0`, `500`, and `1000`.

First of all we'll need to ensure that our axis scale starts at `0` and ends and `1000`.

For that we'll use `ValueAxis`' `min` and `max` properties.

TypeScript:

```ts
let yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    min: 0,
    max: 1000,
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);
```

JavaScript:

```js
var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    min: 0,
    max: 1000,
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);
```

Next up, we'll add grid and labels at `0`, `500`, and `1000` values.

TypeScript:

```ts
function createRange(value, axis, label) {
  let rangeDataItem = axis.makeDataItem({
    value: value
  });
  
  let range = axis.createAxisRange(rangeDataItem);
  
  range.get("label").setAll({
    forceHidden: false,
    text: label
  });

  range.get("grid").setAll({
    forceHidden: false,
    strokeOpacity: 0.2,
    location: 1
  });
}

createRange(0, yAxis, "0");
createRange(500, yAxis, "500");
createRange(1000, yAxis, "1000");
```

JavaScript:

```js
function createRange(value, axis, label) {
  var rangeDataItem = axis.makeDataItem({
    value: value
  });
  
  var range = axis.createAxisRange(rangeDataItem);
  
  range.get("label").setAll({
    forceHidden: false,
    text: label
  });

  range.get("grid").setAll({
    forceHidden: false,
    strokeOpacity: 0.2,
    location: 1
  });
}

createRange(0, yAxis, "0");
createRange(500, yAxis, "500");
createRange(1000, yAxis, "1000");
```

Our chart starts regaining its shape:

![Line chart with Y-axis grid and labels only at 0, 500 and 1000](https://docs.amcharts.com/v5/images/tutorials/using-axis-ranges-to-place-labels-at-arbitrary-values-or-dates/image-2-1024x470.png)

### DateAxis

Now, let's add some grid and labels to our `DateAxis` as well.

As, we're not happy with the choices axis made in placement of those labels, we want grid items for just `Jan 1` and `Jan 8`.

This works exactly as for `ValueAxis`, except that we will be using timestamps for the `value`. We'll re-use the `createRange()` function we've already created.

TypeScript:

```ts
createRange(new Date(2018, 0, 1).getTime(), xAxis, "Jan 1st");
createRange(new Date(2018, 0, 8).getTime(), xAxis, "Jan 8th");
```

JavaScript:

```js
createRange(new Date(2018, 0, 1).getTime(), xAxis, "Jan 1st");
createRange(new Date(2018, 0, 8).getTime(), xAxis, "Jan 8th");
```

Our job is finished:

![Line chart with Y-axis labels at 0, 500 and 1000 and X-axis labels Jan 1st and Jan 8th](https://docs.amcharts.com/v5/images/tutorials/using-axis-ranges-to-place-labels-at-arbitrary-values-or-dates/image-3-1024x470.png)

## Example

Example: [Using axis ranges to place labels at arbitrary values or dates](https://docs.amcharts.com/embeds/v5/using-axis-ranges-to-place-labels-at-arbitrary-values-or-dat/). Its code: get_example(path: "examples/docs-demos/using-axis-ranges-to-place-labels-at-arbitrary-values-or-dat").
