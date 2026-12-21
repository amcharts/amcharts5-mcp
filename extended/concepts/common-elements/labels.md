---
title: "Labels"
source: "https://docs.amcharts.com/v5/concepts/common-elements/labels/"
scraped: "2026-12-21"
---

## Creating labels

To create a label, we simply call `new()` method on a `Label` class.

The following code creates a title on a chart:

TypeScript:

```ts
chart.children.unshift(am5.Label.new(root, {
  text: "This is a chart title",
  fontSize: 25,
  fontWeight: "500",
  textAlign: "center",
  x: am5.percent(50),
  centerX: am5.percent(50),
  paddingTop: 0,
  paddingBottom: 0
}));
```

JavaScript:

```js
chart.children.unshift(am5.Label.new(root, {
  text: "This is a chart title",
  fontSize: 25,
  fontWeight: "500",
  textAlign: "center",
  x: am5.percent(50),
  centerX: am5.percent(50),
  paddingTop: 0,
  paddingBottom: 0
}));
```

Example: [Chart with title and sub-title](https://docs.amcharts.com/embeds/v5/chart-with-title-and-sub-title/). Its code: get_example(path: "examples/docs-demos/chart-with-title-and-sub-title").

Refer to [`Label` settings](https://docs.amcharts.com/v5/reference/label/#settings) list for more options.

## In-line styling

Text within the label can be formatted using in-line style blocks: instructions enclosed in square brackets:

TypeScript:

```ts
label.set("text", "[#888]This is gray[/]. [bold]And this is bold[/]!");
```

JavaScript:

```js
label.set("text", "[#888]This is gray[/]. [bold]And this is bold[/]!");
```

For more information, refer to "[Text styling](https://docs.amcharts.com/v5/concepts/formatters/text-styling/)" tutorial.

## Data placeholders

Labels that have access to actual data items (e.g. axis labels, series bullets, tooltips), can use data placeholders in curly brackets to refer to actual data.

TypeScript:

```ts
label.set("text", "[#888]{categoryX}[/]: [bold]{valueY}[/]");
```

JavaScript:

```js
label.set("text", "[#888]{categoryX}[/]: [bold]{valueY}[/]");
```

For more information, refer to "[Data placeholders](https://docs.amcharts.com/v5/concepts/formatters/data-placeholders/)" tutorial.

In order for data placeholders to work, labels also need to have they `populateText` setting set to `true`.

In places where labels are likely use placeholders that would already be set, e.g. in axes, tooltips, node labels, legend, etc.

Other places, like labels in bullets, will need their `populateText` set manually.

## Oversized text

An oversized label is considered one that does not fit into its `maxWidth` setting, if it's set.

You can set it manually. Some elements will do it for you, like for example labels on a Treemap will have their `maxWidth` set automatically to the node width they're for.

> **Important:** This setting currently does not work with `RadialLabel`.

### Behavior

Normally, oversized labels won't do anything, they'd just go out of bounds.

We can control that using label's setting: `oversizedBehavior`.

TypeScript:

```ts
xAxis.get("renderer").labels.template.setAll({
  oversizedBehavior: "truncate",
  maxWidth: 150
});
```

JavaScript:

```js
xAxis.get("renderer").labels.template.setAll({
  oversizedBehavior: "truncate",
  maxWidth: 150
});
```

Available values for `oversizedBehavior`:

| Setting value     | Comment                                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `"none"`          | Text will be shown as is, even if it does not fit into `maxWidth`.                                                                               |
| `"hide"`          | Label will be hidden completely if it does not fit.                                                                                              |
| `"fit"`           | Label will be scaled down to fit into `maxWidth`.                                                                                                |
| `"wrap"`          | Label text will be auto-wrapped into lines no longer than `maxWidth`.                                                                            |
| `"wrap-no-break"` | Label text will be auto-wrapped into lines to fit within `maxWidth`, but will not break words, which means labels can be longer than `maxWidth`. |
| `"truncate"`      | Label text will be truncated with an ellipsis to fit into `maxWidth`.                                                                            |

![Column chart with long axis labels overlapping each other](https://docs.amcharts.com/v5/images/concepts/common-elements/labels/label_oversized.png "`oversizedBehavior: 'none'` (default)")

![Column chart with long axis labels cut short with an ellipsis](https://docs.amcharts.com/v5/images/concepts/common-elements/labels/label_truncate.png "`oversizedBehavior: 'truncate'`")

![Column chart with long axis labels wrapped onto several lines](https://docs.amcharts.com/v5/images/concepts/common-elements/labels/label_wrap.png "`oversizedBehavior: 'wrap'`")

![Column chart with long axis labels scaled down to tiny text](https://docs.amcharts.com/v5/images/concepts/common-elements/labels/label_fit.png "`oversizedBehavior: 'fit'`")

Example: [Chart with oversized labels](https://docs.amcharts.com/embeds/v5/chart-with-oversized-labels/). Its code: get_example(path: "examples/docs-demos/chart-with-oversized-labels").

### Rotated or vertical labels

Normally, rotated labels will still use `maxWidth` to apply truncation just like it was horizontal, that is not actual width of a rotated label, but its actual length.

The exception is completely vertical labels (`rotation` set to `90` or `-90`). For vertical labels, their `maxHeight` setting will be used instead of `maxWidth`.

TypeScript:

```ts
xAxis.get("renderer").labels.template.setAll({
  oversizedBehavior: "truncate",
  maxHeight: 50,
  rotation: -90
});
```

JavaScript:

```js
xAxis.get("renderer").labels.template.setAll({
  oversizedBehavior: "truncate",
  maxHeight: 50,
  rotation: -90
});
```

### Additional options

There are some additional options that relate to specific values of `oversizedBehavior`.

#### Additional settings for "fit"

If `oversizedBehavior` is set to `"fit"`, label will try to scale down itself to fit. To avoid microscopic unreadable labels, there's another setting - `minScale`. If set it will not allow labels to shrink beyond certain point.

For example, if we set `minScale` to `0.4` label will be allowed to get to 40% of its original size. If it still doesn't fit, it will be hidden.

Some series, like force-directed and treemap, have `oversizedBehavior` and `minScale` by default.

#### Additional settings for "truncate"

When text is truncated, label adds a Unicode ellipsis symbol (`…`) at the end.

Since not all fonts support it, we might want to change it using label's `ellipsis` setting:

TypeScript:

```ts
xAxis.get("renderer").labels.template.setAll({
  oversizedBehavior: "truncate",
  maxWidth: 150,
  ellipsis: "..."
});
```

JavaScript:

```js
xAxis.get("renderer").labels.template.setAll({
  oversizedBehavior: "truncate",
  maxWidth: 150,
  ellipsis: "..."
});
```

`breakWords` sets whether a word can be cut in the middle (default: `true`). With `false`, text is cut between words, unless not even one word fits. Respected with `"truncate"` since 5.25.2.

### Maximum characters

`maxChars` cuts the text to a number of characters, regardless of width. Placeholders such as `{name}` are filled in first, and formatting codes such as `[bold]` don't count (since 5.25.2). The text is cut between words unless `breakWords: true` is set, and ends with `ellipsis`.

TypeScript:

```ts
series.labels.template.setAll({
  text: "{category}",
  maxChars: 20
});
```

JavaScript:

```js
series.labels.template.setAll({
  text: "{category}",
  maxChars: 20
});
```

## Line breaks

If we need a line to break in some place, all we need to do is insert a new line symbol (`"\n"`) into text:

TypeScript:

```ts
chart.children.unshift(am5.Label.new(root, {
  text: "This is the first line\nAnd this is the second"
}));
```

JavaScript:

```js
chart.children.unshift(am5.Label.new(root, {
  text: "This is the first line\nAnd this is the second"
}));
```

## Alignment

Multi-line labels, or auto-wrapped labels, will align their lines to the left.

We can set labels' `textAlign` setting to something else, if we can them to be aligned differently:

TypeScript:

```ts
xAxis.get("renderer").labels.template.setAll({
  oversizedBehavior: "wrap",
  maxWidth: 150,
  textAlign: "center"
});
```

JavaScript:

```js
xAxis.get("renderer").labels.template.setAll({
  oversizedBehavior: "wrap",
  maxWidth: 150,
  textAlign: "center"
});
```

![Column chart with wrapped axis labels aligned left](https://docs.amcharts.com/v5/images/concepts/common-elements/labels/label_wrap.png "`texAlign: 'left'` (default)")

![Column chart with wrapped axis labels centered](https://docs.amcharts.com/v5/images/concepts/common-elements/labels/textalign_center.png "`textAlign: 'center'`")

## Background

Labels are containers, so can have a background. We can use its `background` setting for that.

For more information and examples, refer to "[Containers: Background](https://docs.amcharts.com/v5/concepts/common-elements/containers/#background)" tutorial.

## Labels as interactive elements

### Enabling label interactivity

Labels as interactive elements in amCharts 5 are tricky. Basically, it's super hard to determine hover/click over just text because it's impossible to completely eradicate antialising, and the actual colored area is super tiny.

Therefore, if we need tooltip to be interactive - have a hover tooltip or handle click events - we need to add a background to it.

The background does not necessarily have to be visible: we can just set its `fillOpacity: 0` to make it completely transparent.

TypeScript:

```ts
let label = chart.children.unshift(am5.Label.new(root, {
  text: "I am clickable!",
  background: am5.Rectangle.new(root, {
    fill: am5.color(0x000000),
    fillOpacity: 0
  })
}));

label.events.on("click", function(ev) {
  console.log("Clicked!");
});
```

JavaScript:

```js
var label = chart.children.unshift(am5.Label.new(root, {
  text: "I am clickable!",
  background: am5.Rectangle.new(root, {
    fill: am5.color(0x000000),
    fillOpacity: 0
  })
}));

label.events.on("click", function(ev) {
  console.log("Clicked!");
});
```

### Label templates

For labels produces from a template (e.g. axis labels), we may need to add a "[setup function](https://docs.amcharts.com/v5/concepts/settings/list-templates/#setup-handler)" which adds a background to all newly-created labels.

TypeScript:

```ts
yAxis.get("renderer").labels.template.setup = function(target) {
  target.set("background", am5.Rectangle.new(root, {
    fill: am5.color(0x000000),
    fillOpacity: 0
  }));
}
```

JavaScript:

```js
yAxis.get("renderer").labels.template.setup = function(target) {
  target.set("background", am5.Rectangle.new(root, {
    fill: am5.color(0x000000),
    fillOpacity: 0
  }));
}
```

### Interactive axis labels

If we need interactivity on axis labels, we can enable them by setting `interactive: true` or `tooltipText` on a label template as well as setting up a `setup` function for template which adds a background, as per above code.

If we would also like to configure tooltip which is displayed, we will need to create a new `Tooltip` object on labels' parent, i.e. `axis.labelsContainer`:

TypeScript:

```ts
xAxis.labelsContainer.set("tooltip", am5.Tooltip.new(root, {
  pointerOrientation: "down"
}));

let xRenderer = xAxis.get("renderer");

xRenderer.labels.template.setAll({
  tooltipText: "{category}",
  oversizedBehavior: "truncate",
  maxWidth: 100
});

xRenderer.labels.template.setup = function(target) {
  target.set("background", am5.Rectangle.new(root, {
    fill: am5.color(0x000000),
    fillOpacity: 0
  }));
};
```

JavaScript:

```js
xAxis.labelsContainer.set("tooltip", am5.Tooltip.new(root, {
  pointerOrientation: "down"
}));

var xRenderer = xAxis.get("renderer");

xRenderer.labels.template.setAll({
  tooltipText: "{category}",
  oversizedBehavior: "truncate",
  maxWidth: 100
});

xRenderer.labels.template.setup = function(target) {
  target.set("background", am5.Rectangle.new(root, {
    fill: am5.color(0x000000),
    fillOpacity: 0
  }));
};
```

Example: [Tooltips on axis labels](https://docs.amcharts.com/embeds/v5/tooltips-on-axis-labels/). Its code: get_example(path: "examples/docs-demos/tooltips-on-axis-labels").

## Related tutorials

* [Clickable circular labels](https://docs.amcharts.com/v5/tutorials/clickable-circular-labels/)
