---
title: "Left-aligning vertical axis labels"
source: "https://docs.amcharts.com/v5/tutorials/left-aligning-vertical-axis-labels/"
scraped: "2026-12-14"
---

Normally, the labels of the vertical left-side axis are right aligned. This demo will show how we can easily make them left-aligned instead.

## Code

To make labels left-aligned, it's enough to just override their horizontal center to their left:

TypeScript:

```ts
yAxis.get("renderer").labels.template.setAll({
  centerX: am5.p0
});
```

JavaScript:

```js
yAxis.get("renderer").labels.template.setAll({
  centerX: am5.p0
});
```

## Demo

Example: [Left-aligned labels on a vertical axis](https://docs.amcharts.com/embeds/v5/left-aligned-labels-on-a-vertical-axis/). Its code: get_example(path: "examples/docs-demos/left-aligned-labels-on-a-vertical-axis").
