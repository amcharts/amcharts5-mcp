---
title: "Adding sum labels inside Donut chart"
source: "https://docs.amcharts.com/v5/tutorials/adding-sum-labels-inside-donut-chart/"
scraped: "2026-12-14"
---

This tutorial will show how we can add labels inside a Donut series, make them display dynamic info, such as sum of values of all slices, as well resize dynamically to comfortably fit within inner section of a chart.

## Adding a label

We can add `Label` element directly as a child of a `PieSeries` and it will automatically be placed right in the center of the series.

TypeScript:

```ts
series.children.push(am5.Label.new(root, {
  text: "Hi there!",
  centerX: am5.p50,
  centerY: am5.p50,
  fontSize: 40,
  fontWeight: "500",
  fill: am5.color(0x555555)
}));
```

JavaScript:

```js
series.children.push(am5.Label.new(root, {
  text: "Hi there!",
  centerX: am5.p50,
  centerY: am5.p50,
  fontSize: 40,
  fontWeight: "500",
  fill: am5.color(0x555555)
}));
```

## Positioning

The label will be placed with its X and Y coordinates directly in the center of the pie/donut. This is why we used `centerX` and `centerY` settings so that the label is placed by its center, rather than tips top-left corner. This way it will be centered perfectly in the middle.

If we have a multi-line text, we might also use `textAlign: "center"` setting:

TypeScript:

```ts
series.children.push(am5.Label.new(root, {
  text: "Hi there!\n😉😉😉",
  centerX: am5.p50,
  centerY: am5.p50,
  textAlign: "center",
  fontSize: 40,
  fontWeight: "500",
  fill: am5.color(0x555555)
}));
```

JavaScript:

```js
series.children.push(am5.Label.new(root, {
  text: "Hi there!\n😉😉😉",
  centerX: am5.p50,
  centerY: am5.p50,
  textAlign: "center",
  fontSize: 40,
  fontWeight: "500",
  fill: am5.color(0x555555)
}));
```

And finally, should we need to micro-adjust vertical position of the label, we can use `dy` setting, which moves an element up (negative value) or down by X pixels:

TypeScript:

```ts
series.children.push(am5.Label.new(root, {
  text: "Hi there!",
  centerX: am5.p50,
  centerY: am5.p50,
  fontSize: 40,
  fontWeight: "500",
  fill: am5.color(0x555555),
  dy: -10
}));
```

JavaScript:

```js
series.children.push(am5.Label.new(root, {
  text: "Hi there!",
  centerX: am5.p50,
  centerY: am5.p50,
  fontSize: 40,
  fontWeight: "500",
  fill: am5.color(0x555555),
  dy: -10
}));
```

## Displaying series data

Having a label as child of the series comes with another advantage: we can use [data placeholders](https://docs.amcharts.com/v5/concepts/formatters/data-placeholders/) to tap into any public or private setting or property of the parent series.

Among other values, `PieSeries` holds sum of all its slices in its private setting `valueSum`. Let's use that in a label:

TypeScript:

```ts
let label = series.children.push(am5.Label.new(root, {
  text: "[fontSize: 20px; #999]TOTAL[/]\n{valueSum.formatNumber()}",
  textAlign: "center",
  centerX: am5.p50,
  centerY: am5.p50,
  fontSize: 40,
  fontWeight: "500",
  populateText: true,
  fill: am5.color(0x555555)
}));

// Update the total when the data changes or a slice is hidden
series.onPrivate("valueSum", function() {
  label.text.markDirtyText();
});
```

JavaScript:

```js
var label = series.children.push(am5.Label.new(root, {
  text: "[fontSize: 20px; #999]TOTAL[/]\n{valueSum.formatNumber()}",
  textAlign: "center",
  centerX: am5.p50,
  centerY: am5.p50,
  fontSize: 40,
  fontWeight: "500",
  populateText: true,
  fill: am5.color(0x555555)
}));

// Update the total when the data changes or a slice is hidden
series.onPrivate("valueSum", function() {
  label.text.markDirtyText();
});
```

A few notes about the code above:

* In order for `Label` to populate its data placeholders, the `populateText: true` setting needs to be set.
* The label doesn't follow `valueSum` by itself, so we refresh its text when the value changes.
* We used [in-line text styles](https://docs.amcharts.com/v5/concepts/formatters/text-styling/) to format our label.
* We also used an [in-line formatting function](https://docs.amcharts.com/v5/concepts/formatters/data-placeholders/#in-line-formatting) to apply number formatting to the sum placeholder.

> **More info:** For more stuff available in a `PieSeries`, refer to the related class reference: [settings](https://docs.amcharts.com/v5/reference/pieseries/#settings), [private settings](https://docs.amcharts.com/v5/reference/pieseries/#private-settings).

## Fitting within donut

With [`autoLabels: true`](https://docs.amcharts.com/v5/charts/percent-charts/pie-chart/pie-series/#labels-that-dont-fit) on the series (the `ResponsiveMax` theme turns it on), a label in the middle of a donut is made smaller if it doesn't fit the hole. The code below does it by hand.

A series event, which kicks in when radius of the series changes, applies `maxWidth` setting to the label. The `oversizedBehavior: "fit"` setting makes the label shrink in size, to always fit within that `maxWidth`:

TypeScript:

```ts
let label = series.children.push(am5.Label.new(root, {
  text: "[fontSize: 20px; #999]TOTAL[/]\n{valueSum.formatNumber()}",
  textAlign: "center",
  centerX: am5.p50,
  centerY: am5.p50,
  fontSize: 40,
  fontWeight: "500",
  populateText: true,
  fill: am5.color(0x555555),
  oversizedBehavior: "fit"
}));

// Resize label to fit series
series.onPrivate("radius", function(radius) {
  label.set("maxWidth", radius * 1.5);
});

// Update the total when the data changes or a slice is hidden
series.onPrivate("valueSum", function() {
  label.text.markDirtyText();
});
```

JavaScript:

```js
var label = series.children.push(am5.Label.new(root, {
  text: "[fontSize: 20px; #999]TOTAL[/]\n{valueSum.formatNumber()}",
  textAlign: "center",
  centerX: am5.p50,
  centerY: am5.p50,
  fontSize: 40,
  fontWeight: "500",
  populateText: true,
  fill: am5.color(0x555555),
  oversizedBehavior: "fit"
}));

// Resize label to fit series
series.onPrivate("radius", function(radius) {
  label.set("maxWidth", radius * 1.5);
});

// Update the total when the data changes or a slice is hidden
series.onPrivate("valueSum", function() {
  label.text.markDirtyText();
});
```

## Example

Example: [Sum label inside Pie Chart](https://docs.amcharts.com/embeds/v5/sum-label-inside-pie-chart/). Its code: get_example(path: "examples/docs-demos/sum-label-inside-pie-chart").
