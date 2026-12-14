---
title: "Using series color for legend labels"
source: "https://docs.amcharts.com/v5/tutorials/using-series-color-for-legend-labels/"
scraped: "2026-12-14"
---

This demo shows how we can make labels of a legend on an XY chart take the color of their corresponding series.

## Code

TypeScript:

```ts
legend.labels.template.events.on("dataitemchanged", function(ev) {
  const series = ev.target.dataItem.component;
  ev.target.set("fill", series.get("fill"));
});
```

JavaScript:

```js
legend.labels.template.events.on("dataitemchanged", function(ev) {
  var series = ev.target.dataItem.component;
  ev.target.set("fill", series.get("fill"));
});
```

## Example

Example: [Using series color for legend labels](https://docs.amcharts.com/embeds/v5/using-series-color-for-legend-labels/). Its code: get_example(path: "examples/docs-demos/using-series-color-for-legend-labels").
