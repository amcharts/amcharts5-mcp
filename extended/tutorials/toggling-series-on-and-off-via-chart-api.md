---
title: "Toggling series on and off via chart API"
source: "https://docs.amcharts.com/v5/tutorials/toggling-series-on-and-off-via-chart-api/"
scraped: "2026-12-14"
---

> This demo shows how we can toggle a series off and on using its hide() and show() methods.

This demo shows how we can toggle a series off and on using its `hide()` and `show()` methods.

Relevant code:

TypeScript:

```ts
function toggle(index) {
  let series = chart.series.getIndex(index);
  toggleSeries(series);
}

function toggleSeries(series) {
  if (!series.isHidden()) {
    series.hide();
  }
  else {
    series.show();
  }
}
```

JavaScript:

```js
function toggle(index) {
  var series = chart.series.getIndex(index);
  toggleSeries(series);
}

function toggleSeries(series) {
  if (!series.isHidden()) {
    series.hide();
  }
  else {
    series.show();
  }
}
```

Example: [Toggling series on and off via chart API](https://docs.amcharts.com/embeds/v5/toggling-series-on-and-off-via-chart-api/). Its code: get_example(path: "examples/docs-demos/toggling-series-on-and-off-via-chart-api").
