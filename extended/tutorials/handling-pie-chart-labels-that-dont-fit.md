---
title: "Handling pie chart labels that don't fit"
source: "https://docs.amcharts.com/v5/tutorials/handling-pie-chart-labels-that-dont-fit/"
scraped: "2026-12-14"
---

In some cases we will come across chart setups that will have their slice labels cut off, especially on smaller charts. This tutorial will look at few ways to handle those situations.

## The problem

By default, a pie chart does not factor in width of slice labels when sizing the pie itself. This means that on some smaller charts, with longer labels they might not fit and will be cut off, or completely invisible.

![Pie chart with slice labels cut off at the chart edges](https://docs.amcharts.com/v5/images/tutorials/handling-pie-chart-labels-that-dont-fit/pie_labels_dont_fit.png)

## Possible solutions

### Fit the labels automatically

Set `autoLabels: true` on the series (the `ResponsiveMax` theme turns it on). The pie moves aside or gets smaller to make room, labels that are too wide wrap or are shortened, and the labels and ticks of the smallest slices are hidden where there is no room for them:

TypeScript:

```ts
let series = chart.series.push(
  am5percent.PieSeries.new(root, {
    categoryField: "country",
    valueField: "sales",
    autoLabels: true
  })
);
```

JavaScript:

```js
var series = chart.series.push(
  am5percent.PieSeries.new(root, {
    categoryField: "country",
    valueField: "sales",
    autoLabels: true
  })
);
```

The other options below change the labels by hand.

### Wrap or truncate labels

We can specify maximum width of the labels as well as what to do with such labels: wrap to multiple lines, or truncate them with an ellipsis.

TypeScript:

```ts
series.labels.template.setAll({
  maxWidth: 150,
  oversizedBehavior: "wrap" // to truncate labels, use "truncate"
});
```

JavaScript:

```js
series.labels.template.setAll({
  maxWidth: 150,
  oversizedBehavior: "wrap" // to truncate labels, use "truncate"
});
```

### Reduce font size

Reducing font size is another option:

TypeScript:

```ts
series.labels.template.setAll({
  fontSize: 10
});
```

JavaScript:

```js
series.labels.template.setAll({
  fontSize: 10
});
```

### Reduce pie radius

Reducing pie radius (default: 80%) will leave more space for labels:

TypeScript:

```ts
let chart = root.container.children.push(
  am5percent.PieChart.new(root, {
    radius: am5.percent(70)
  })
);
```

JavaScript:

```js
var chart = root.container.children.push(
  am5percent.PieChart.new(root, {
    radius: am5.percent(70)
  })
);
```

### Change label content

Labels will display both category and percent value by default.

If some of that information is not critical, we may reduce the width of the labels further by including only relevant information:

TypeScript:

```ts
series.labels.template.setAll({
  text: "{category}"
});
```

JavaScript:

```js
series.labels.template.setAll({
  text: "{category}"
});
```

> **Note:** [More information](https://docs.amcharts.com/v5/charts/percent-charts/pie-chart/pie-series/#label-content).

### Un-align labels

Labels are aligned into two columns by default.

We can disable that so label is drawn as close to the slice as possible:

TypeScript:

```ts
let series = chart.series.push(
  am5percent.PieSeries.new(root, {
    categoryField: "country",
    valueField: "sales",
    alignLabels: false
  })
);
```

JavaScript:

```js
var series = chart.series.push(
  am5percent.PieSeries.new(root, {
    categoryField: "country",
    valueField: "sales",
    alignLabels: false
  })
);
```

> **Note:** [More information](https://docs.amcharts.com/v5/charts/percent-charts/pie-chart/pie-series/#alignment).

### Labels inside slice

We can also put labels inside slice.

Since we don't need extra space for labels, we can make the pit take up the whole area of the chart, too.

TypeScript:

```ts
let chart = root.container.children.push(
  am5percent.PieChart.new(root, {
    radius: am5.percent(100)
  })
);

let series = chart.series.push(
  am5percent.PieSeries.new(root, {
    categoryField: "country",
    valueField: "sales",
    alignLabels: false
  })
);

series.labels.template.setAll({
  textType: "radial",
  centerX: am5.p100,
  radius: 10,
  inside: true
});
```

JavaScript:

```js
var chart = root.container.children.push(
  am5percent.PieChart.new(root, {
    radius: am5.percent(100)
  })
);

var series = chart.series.push(
  am5percent.PieSeries.new(root, {
    categoryField: "country",
    valueField: "sales",
    alignLabels: false
  })
);

series.labels.template.setAll({
  textType: "radial",
  centerX: am5.p100,
  radius: 10,
  inside: true
});
```

> **Note:** [More information](https://docs.amcharts.com/v5/charts/percent-charts/pie-chart/pie-series/#labels-inside-the-slice).

### Hide labels/ticks for small slices

TypeScript:

```ts
series.labels.template.adapters.add("forceHidden", function(forceHidden, target) {
  let dataItem = target.dataItem;
  return dataItem && dataItem.get("valuePercentTotal") < 1 ? true : forceHidden;
});

series.ticks.template.adapters.add("forceHidden", function(forceHidden, target) {
  let dataItem = target.dataItem;
  return dataItem && dataItem.get("valuePercentTotal") < 1 ? true : forceHidden;
});
```

JavaScript:

```js
series.labels.template.adapters.add("forceHidden", function(forceHidden, target) {
  var dataItem = target.dataItem;
  return dataItem && dataItem.get("valuePercentTotal") < 1 ? true : forceHidden;
});

series.ticks.template.adapters.add("forceHidden", function(forceHidden, target) {
  var dataItem = target.dataItem;
  return dataItem && dataItem.get("valuePercentTotal") < 1 ? true : forceHidden;
});
```

Example: [Pie Chart](https://docs.amcharts.com/embeds/v5/pie-chart-2/). Its code: get_example(path: "examples/docs-demos/pie-chart-2").

### Use responsive theme

By using a responsive theme, we can set up labels to be reduced in size, their contents changed, or completely hidden at certain chart width/height.

For more information, check out "[Responsive](https://docs.amcharts.com/v5/concepts/responsive/)" tutorial.
