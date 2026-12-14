---
title: "Axis zoom end event"
source: "https://docs.amcharts.com/v5/tutorials/axis-zoom-end-event/"
scraped: "2026-12-14"
---

> This demo shows how we can use value change events of the start and end axis settings, as well as use debouncing techniques on the handlers to detect when the zoom animation has finished.

This demo shows how we can use [value change events](https://docs.amcharts.com/v5/concepts/events/#settings-value-change) of the `start` and `end` axis settings, as well as use debouncing techniques on the handlers to detect when the zoom animation has finished.

## Code

TypeScript:

```ts
// Called 50 ms after the last change of each setting, so the handler can run
// twice when both ends move
xAxis.onDebounced("start", zoomEnded, 50);
xAxis.onDebounced("end", zoomEnded, 50);

function zoomEnded() {
  console.log("Start", xAxis.getPrivate("selectionMin"), new Date(xAxis.getPrivate("selectionMin")));
  console.log("End", xAxis.getPrivate("selectionMax"), new Date(xAxis.getPrivate("selectionMax")));
}
```

JavaScript:

```js
// Called 50 ms after the last change of each setting, so the handler can run
// twice when both ends move
xAxis.onDebounced("start", zoomEnded, 50);
xAxis.onDebounced("end", zoomEnded, 50);

function zoomEnded() {
  console.log("Start", xAxis.getPrivate("selectionMin"), new Date(xAxis.getPrivate("selectionMin")));
  console.log("End", xAxis.getPrivate("selectionMax"), new Date(xAxis.getPrivate("selectionMax")));
}
```

## Demo

Example: [Registering end of the zoom animations](https://docs.amcharts.com/embeds/v5/registering-end-of-the-zoom-animations/). Its code: get_example(path: "examples/docs-demos/registering-end-of-the-zoom-animations").
