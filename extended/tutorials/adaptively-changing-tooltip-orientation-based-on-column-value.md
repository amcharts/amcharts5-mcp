---
title: "Adaptively changing tooltip orientation based on column value"
source: "https://docs.amcharts.com/v5/tutorials/adaptively-changing-tooltip-orientation-based-on-column-value/"
scraped: "2026-12-14"
---

> This demo shows how we can use an adapter to change the orientation of a ColumnSeries tooltip based on the column value.

This demo shows how we can use an [adapter](https://docs.amcharts.com/v5/concepts/settings/adapters/) to change the orientation of a `ColumnSeries` tooltip based on the column value.

## Related code

The following code will change value of tooltip's `pointerOrientation` to either point down or up based on whether target column's value is above or below zero.

TypeScript:

```ts
series.get("tooltip").adapters.add("pointerOrientation", function(orientation, target) {
  return target.dataItem && target.dataItem.get("valueY") < 0 ? "up": orientation;
});
```

JavaScript:

```js
series.get("tooltip").adapters.add("pointerOrientation", function(orientation, target) {
  return target.dataItem && target.dataItem.get("valueY") < 0 ? "up": orientation;
});
```

## Demo

Example: [Adaptive tooltip orientation based on value](https://docs.amcharts.com/embeds/v5/adaptive-tooltip-orientation-based-on-value/). Its code: get_example(path: "examples/docs-demos/adaptive-tooltip-orientation-based-on-value").
