---
title: "Dynamically changing legend position"
source: "https://docs.amcharts.com/v5/tutorials/dynamically-changing-legend-position/"
scraped: "2026-12-14"
---

This short tutorial will show the steps involved in dynamically changing position of the legend.

## Changing position

The following steps are involved when changing the position of the legend, e.g. from bottom to left:

1. Move the legend's position in the `chart.children` list as/if needed.
2. Change chart's layout to horizontal if required.
3. Update settings of the legend so they are suitable for new layout.

For example, the below code will move the legend from bottom, to left:

TypeScript:

```ts
chart.children.moveValue(legend, 0);
chart.set("layout", root.horizontalLayout);
legend.setAll({
  x: 0,
  centerX: 0,
  centerY: am5.p50,
  y: am5.p50,
  layout: root.verticalLayout
});
```

JavaScript:

```js
chart.children.moveValue(legend, 0);
chart.set("layout", root.horizontalLayout);
legend.setAll({
  x: 0,
  centerX: 0,
  centerY: am5.p50,
  y: am5.p50,
  layout: root.verticalLayout
});
```

## Demo

Example: [Dynamically changing legend position](https://docs.amcharts.com/embeds/v5/dynamically-changing-legend-position/). Its code: get_example(path: "examples/docs-demos/dynamically-changing-legend-position").
