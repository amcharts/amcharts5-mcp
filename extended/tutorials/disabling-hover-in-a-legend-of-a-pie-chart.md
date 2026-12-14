---
title: "Disabling hover in a legend of a Pie Chart"
source: "https://docs.amcharts.com/v5/tutorials/disabling-hover-in-a-legend-of-a-pie-chart/"
scraped: "2026-12-14"
---

This demo shows how we can disable triggering of slice tooltip when its legend item is hovered.

## The code

TypeScript:

```ts
legend.itemContainers.template.setup = function(item) {
  item.events.disableType("pointerover")
};
```

JavaScript:

```js
legend.itemContainers.template.setup = function(item) {
  item.events.disableType("pointerover")
};
```

## The demo

Example: [Disabling hovers in PieChart legend](https://docs.amcharts.com/embeds/v5/disabling-hovers-in-piechart-legend/). Its code: get_example(path: "examples/docs-demos/disabling-hovers-in-piechart-legend").
