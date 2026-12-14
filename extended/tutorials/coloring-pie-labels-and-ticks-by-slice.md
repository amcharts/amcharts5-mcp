---
title: "Coloring pie labels and ticks by slice"
source: "https://docs.amcharts.com/v5/tutorials/coloring-pie-labels-and-ticks-by-slice/"
scraped: "2026-12-14"
---

> This demo shows how we can use adapters to dynamically color labels and ticks using the color from their slice.

This demo shows how we can use [adapters](https://docs.amcharts.com/v5/concepts/settings/adapters/) to dynamically color labels and ticks using the color from their slice.

## Code

TypeScript:

```ts
series.ticks.template.adapters.add("stroke", function(stroke, target) {
  if (target.dataItem) {
    return target.dataItem.get("slice").get("fill");
  }
  else {
    return stroke;
  }
});

series.labels.template.adapters.add("fill", function(fill, target) {
  if (target.dataItem) {
    return target.dataItem.get("slice").get("fill");
  }
  else {
    return fill;
  }
});
```

JavaScript:

```js
series.ticks.template.adapters.add("stroke", function(stroke, target) {
  if (target.dataItem) {
    return target.dataItem.get("slice").get("fill");
  }
  else {
    return stroke;
  }
});

series.labels.template.adapters.add("fill", function(fill, target) {
  if (target.dataItem) {
    return target.dataItem.get("slice").get("fill");
  }
  else {
    return fill;
  }
});
```

## Example

Example: [Coloring pie labels and ticks by slice](https://docs.amcharts.com/embeds/v5/coloring-pie-labels-and-ticks-by-slice/). Its code: get_example(path: "examples/docs-demos/coloring-pie-labels-and-ticks-by-slice").
