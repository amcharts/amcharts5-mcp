---
title: "Automatically adjust X-axis tooltip color based on series change value"
source: "https://docs.amcharts.com/v5/tutorials/automatically-adjust-x-axis-tooltip-color-based-on-series-change-value/"
scraped: "2026-12-14"
---

> This demo shows how we can use an adapter to adaptively color X-axis tooltip based on series tooltip color, which in turn is based on whether specific data item has a value lower on higher than its predecessor.

This demo shows how we can use a [settings change listener](https://docs.amcharts.com/v5/concepts/events/#settings-value-change) to adaptively color X-axis tooltip based on series tooltip color, which in turn is based on whether specific data item has a value lower on higher than its predecessor.

## Code

TypeScript:

```ts
// Add after the series is created
series.get("tooltip").get("background").on("fill", function(fill) {
  xAxis.get("tooltip").get("background").set("fill", fill);
});
```

JavaScript:

```js
// Add after the series is created
series.get("tooltip").get("background").on("fill", function(fill) {
  xAxis.get("tooltip").get("background").set("fill", fill);
});
```

## Example

Example: [Automatically adjust X-axis tooltip color based on series change value](https://docs.amcharts.com/embeds/v5/automatically-adjust-x-axis-tooltip-color-based-on-series-ch/). Its code: get_example(path: "examples/docs-demos/automatically-adjust-x-axis-tooltip-color-based-on-series-ch").
