---
title: "Position the zoom-out button to bottom-right"
source: "https://docs.amcharts.com/v5/tutorials/position-the-zoom-out-button-to-bottom-right/"
scraped: "2026-12-14"
---

> This demo shows how we can use events to reposition XYChart's zoom-out button to the lower-right corner of the chart plot area.

This demo shows how we can move XYChart's zoom-out button to the lower-right corner of the chart plot area.

## Code

TypeScript:

```ts
chart.zoomOutButton.setAll({
  y: am5.p100,
  centerY: am5.p100,
  dy: -10
});
```

JavaScript:

```js
chart.zoomOutButton.setAll({
  y: am5.p100,
  centerY: am5.p100,
  dy: -10
});
```

## Demo

Example: [Reposition the zoom-out button to bottom-right](https://docs.amcharts.com/embeds/v5/reposition-the-zoom-out-button-to-bottom-right/). Its code: get_example(path: "examples/docs-demos/reposition-the-zoom-out-button-to-bottom-right").
