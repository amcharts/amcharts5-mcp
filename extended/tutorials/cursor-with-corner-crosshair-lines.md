---
title: "Cursor with \"corner\" crosshair lines"
source: "https://docs.amcharts.com/v5/tutorials/cursor-with-corner-crosshair-lines/"
scraped: "2026-12-14"
---

> This demo shows how we can use adapters to make lines of the XY cursor go only to the target data item.

This demo shows how we can use adapters to make lines of the [XY cursor](https://docs.amcharts.com/v5/charts/xy-chart/cursor/) go only to the target data item.

## Code

TypeScript:

```ts
// Cut the shifted lines off at the edges of the plot area
cursor.set("maskContent", true);

cursor.lineX.adapters.add("y", function(y) {
  return cursor.lineY.y();
});

cursor.lineY.adapters.add("x", function(x) {
  return cursor.lineX.x() - chart.plotContainer.width();
});
```

JavaScript:

```js
// Cut the shifted lines off at the edges of the plot area
cursor.set("maskContent", true);

cursor.lineX.adapters.add("y", function(y) {
  return cursor.lineY.y();
});

cursor.lineY.adapters.add("x", function(x) {
  return cursor.lineX.x() - chart.plotContainer.width();
});
```

## Demo

Example: [Cursor with "corner" crosshair](https://docs.amcharts.com/embeds/v5/cursor-with-corner-crosshair/). Its code: get_example(path: "examples/docs-demos/cursor-with-corner-crosshair").
