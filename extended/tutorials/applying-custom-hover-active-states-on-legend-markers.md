---
title: "Applying custom hover/active states on legend markers"
source: "https://docs.amcharts.com/v5/tutorials/applying-custom-hover-active-states-on-legend-markers/"
scraped: "2026-12-14"
---

> This demo shows how we can define custom states on legend markers to override default hover and active colors.

This demo shows how we can define custom [states](https://docs.amcharts.com/v5/concepts/settings/states/) on legend markers to override default hover and active colors.

## Code

TypeScript:

```ts
// Disable default states on item containers
legend.itemContainers.template.states.create("active", {});
legend.itemContainers.template.states.create("hover", {});
legend.itemContainers.template.states.create("hoverActive", {});

// Create new states directly on marker rectangles
legend.markerRectangles.template.states.create("active", {
  stroke: am5.color(0xff0000)
});

legend.markerRectangles.template.states.create("hover", {
  stroke: am5.color(0x00ff00)
});

legend.markerRectangles.template.states.create("hoverActive", {
  stroke: am5.color(0xff0000)
});
```

JavaScript:

```js
// Disable default states on item containers
legend.itemContainers.template.states.create("active", {});
legend.itemContainers.template.states.create("hover", {});
legend.itemContainers.template.states.create("hoverActive", {});

// Create new states directly on marker rectangles
legend.markerRectangles.template.states.create("active", {
  stroke: am5.color(0xff0000)
});

legend.markerRectangles.template.states.create("hover", {
  stroke: am5.color(0x00ff00)
});

legend.markerRectangles.template.states.create("hoverActive", {
  stroke: am5.color(0xff0000)
});
```

## Example

Example: [Hover and active states on legend items](https://docs.amcharts.com/embeds/v5/hover-and-active-states-on-legend-items/). Its code: get_example(path: "examples/docs-demos/hover-and-active-states-on-legend-items").
