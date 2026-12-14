---
title: "Keeping date axis zoom across data updates"
source: "https://docs.amcharts.com/v5/tutorials/keeping-date-axis-zoom-across-data-updates/"
scraped: "2026-12-14"
---

> Normally, a date axis will preserve its current relative zoomed position if data is updated. This demo shows how we can use events to log current zoom date range and keep the chart zoomed on specific dates, not relative position.

Normally, a date axis will preserve its current relative zoomed position if data is updated. To keep the chart zoomed on the same dates, remember the selected dates before setting the new data, and zoom back to them with `zoomToDates()`:

TypeScript:

```ts
function updateData(data) {
  // a chart that isn't zoomed shows all of the new data
  let zoomed = xAxis.get("start", 0) > 0 || xAxis.get("end", 1) < 1;
  let from = xAxis.getPrivate("selectionMin");
  let to = xAxis.getPrivate("selectionMax");

  if (zoomed) {
    series.events.once("datavalidated", function() {
      xAxis.zoomToDates(new Date(from), new Date(to), 0);
    });
  }

  series.data.setAll(data);
}
```

JavaScript:

```js
function updateData(data) {
  // a chart that isn't zoomed shows all of the new data
  var zoomed = xAxis.get("start", 0) > 0 || xAxis.get("end", 1) < 1;
  var from = xAxis.getPrivate("selectionMin");
  var to = xAxis.getPrivate("selectionMax");

  if (zoomed) {
    series.events.once("datavalidated", function() {
      xAxis.zoomToDates(new Date(from), new Date(to), 0);
    });
  }

  series.data.setAll(data);
}
```
