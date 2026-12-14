---
title: "Sum label inside a donut chart"
source: "https://docs.amcharts.com/v5/tutorials/sum-label-inside-a-donut-chart/"
scraped: "2026-12-14"
---

This tutorial will show how we can easily add some labels inside a donut chart to display complementing information, such as sum of values for all the slices.

## Adding a label

Most of the elements in amCharts 5 is a `Container`, meaning it can contain other elements.

Chart itself is a container. Series is a container. Legend is a container.

To add a label all we need to do is to add a `Label` instance.

For our specific purpose, we are going to add a `Label` to series. We'll explain why in due course.

TypeScript:

```ts
let label = series.children.push(am5.Label.new(root, {
  text: "Hi there!",
  fontSize: 40,
  centerX: am5.percent(50),
  centerY: am5.percent(50)
}));
```

JavaScript:

```js
var label = series.children.push(am5.Label.new(root, {
  text: "Hi there!",
  fontSize: 40,
  centerX: am5.percent(50),
  centerY: am5.percent(50)
}));
```

Notice how we're setting the `centerX `and `centerY` of our label: we do want it to be placed perfectly aligned to the middle.

![Donut chart with a Hi there! label centered in its hole](https://docs.amcharts.com/v5/images/tutorials/sum-label-inside-a-donut-chart/2022-03-28_10-22-42-1024x577.png)

## Binding to data

Now, let's bind the label contents to actual data.

That's where our decision to create label as a child to series comes into play: we can use [data placeholders](https://docs.amcharts.com/v5/concepts/formatters/data-placeholders/) to access actual data from series.

In our case we can use `{valueSum}` to access sum of slice values, held in series' [private (read-only) settings](https://docs.amcharts.com/v5/reference/pieseries/#private-settings):

TypeScript:

```ts
let label = series.children.push(am5.Label.new(root, {
  text: "${valueSum}",
  fontSize: 40,
  centerX: am5.percent(50),
  centerY: am5.percent(50),
  populateText: true
}));
```

JavaScript:

```js
var label = series.children.push(am5.Label.new(root, {
  text: "${valueSum}",
  fontSize: 40,
  centerX: am5.percent(50),
  centerY: am5.percent(50),
  populateText: true
}));
```

![Donut chart with the total, $340,000, centered in its hole](https://docs.amcharts.com/v5/images/tutorials/sum-label-inside-a-donut-chart/chrome_2022-03-28_10-22-28-1024x577.png)

Please note the `populateText: true` setting in the configuration of the label. Without it, data placeholders are not populated.

> **More info:** For more on inserting data placeholders, as well as in-line formatting of string label, refer to "[Formatters](https://docs.amcharts.com/v5/concepts/formatters/)" tutorial.

## Fitting the label

One last step is to make sure the label fits.

With [`autoLabels: true`](https://docs.amcharts.com/v5/charts/percent-charts/pie-chart/pie-series/#labels-that-dont-fit) on the series (the `ResponsiveMax` theme turns it on), a label in the middle of a donut is made smaller if it doesn't fit the hole.

To do it by hand, we'll use label's setting `oversizedBehavior` as well as an event to dynamically apply its `maxWidth` to the actual available space, so it resizes when the whole series does.

TypeScript:

```ts
let label = series.children.push(am5.Label.new(root, {
  text: "${valueSum.formatNumber('#,###.')}",
  fontSize: 40,
  centerX: am5.percent(50),
  centerY: am5.percent(50),
  populateText: true,
  oversizedBehavior: "fit"
}));

series.onPrivate("width", function(width) {
  label.set("maxWidth", width * 0.7);
});

// Update the total when the data changes or a slice is hidden
series.onPrivate("valueSum", function() {
  label.text.markDirtyText();
});
```

JavaScript:

```js
var label = series.children.push(am5.Label.new(root, {
  text: "${valueSum.formatNumber('#,###.')}",
  fontSize: 40,
  centerX: am5.percent(50),
  centerY: am5.percent(50),
  populateText: true,
  oversizedBehavior: "fit"
}));

series.onPrivate("width", function(width) {
  label.set("maxWidth", width * 0.7);
});

// Update the total when the data changes or a slice is hidden
series.onPrivate("valueSum", function() {
  label.text.markDirtyText();
});
```

## Working example

Example: [Donut chart with sum in the middle](https://docs.amcharts.com/embeds/v5/donut-chart-with-sum-in-the-middle/). Its code: get_example(path: "examples/docs-demos/donut-chart-with-sum-in-the-middle").
