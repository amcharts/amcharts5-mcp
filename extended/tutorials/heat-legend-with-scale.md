---
title: "Heat legend with scale"
source: "https://docs.amcharts.com/v5/tutorials/heat-legend-with-scale/"
scraped: "2026-12-14"
---

> This demo shows, how we can add a scale to a Heat Legend by pushing regular ValueAxis into it.

This demo shows, how we can add a scale to a [Heat Legend](https://docs.amcharts.com/v5/concepts/legend/heat-legend/) by pushing regular `ValueAxis` into it.

## Code

TypeScript:

```ts
let heatAxis = heatLegend.children.push(am5xy.ValueAxis.new(root, {
  strictMinMax: true,
  renderer: am5xy.AxisRendererX.new(root, {
    inversed: true
  })
}));

// keeps the scale in step with the data; add it before series.data.setAll()
series.events.on("datavalidated", function() {
  heatAxis.setAll({
    min: series.getPrivate("valueLow"),
    max: series.getPrivate("valueHigh")
  });
});
```

JavaScript:

```js
var heatAxis = heatLegend.children.push(am5xy.ValueAxis.new(root, {
  strictMinMax: true,
  renderer: am5xy.AxisRendererX.new(root, {
    inversed: true
  })
}));

// keeps the scale in step with the data; add it before series.data.setAll()
series.events.on("datavalidated", function() {
  heatAxis.setAll({
    min: series.getPrivate("valueLow"),
    max: series.getPrivate("valueHigh")
  });
});
```

## Demo

Example: [Heat legend with scale](https://docs.amcharts.com/embeds/v5/heat-legend-with-scale/). Its code: get_example(path: "examples/docs-demos/heat-legend-with-scale").
