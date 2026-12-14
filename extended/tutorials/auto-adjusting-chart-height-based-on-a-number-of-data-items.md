---
title: "Auto-adjusting chart height based on a number of data items"
source: "https://docs.amcharts.com/v5/tutorials/auto-adjusting-chart-height-based-on-a-number-of-data-items/"
scraped: "2026-12-14"
---

This tutorial will explain how you can easily make your chart grow or contract based on an actual number of data.

## The problem

Let's take a simple bar chart:

![Bar chart with six evenly sized bars](https://docs.amcharts.com/v5/images/tutorials/auto-adjusting-chart-height-based-on-a-number-of-data-items/chrome_2018-11-22_06-59-01-1024x387.png)

It looks OK.

However, it height is fixed, so if we had more bars, it might start looking a bit awkward:

![Bar chart with 25 thin bars crammed together, most labels skipped](https://docs.amcharts.com/v5/images/tutorials/auto-adjusting-chart-height-based-on-a-number-of-data-items/2018-11-22_07-00-48-1024x387.png)

Or, if there are too few, we end up with huge bars wasting up space:

![Bar chart with two oversized bars filling the whole height](https://docs.amcharts.com/v5/images/tutorials/auto-adjusting-chart-height-based-on-a-number-of-data-items/2018-11-22_07-01-56-1024x387.png)

This is happening because the category axis will always try to adjust size of the bars for a better fit.

However, we can't always anticipate number of bars in our data, and therefore cannot hardcode the height of the chart container.

## The solution

An obvious solution is to have chart container auto-adjust its height.

We will do that by utilizing series' `"datavalidated"` event, which kicks in at the moment it has finished processing its data.

At that moment we already know precisely how many bars we have, so we can calculate our target height for the chart container.

TypeScript:

```ts
let cellSize = 30;
series.events.on("datavalidated", function(ev) {
let series = ev.target;
  let chart = series.chart;
  let xAxis = chart.xAxes.getIndex(0);

  // Calculate how we need to adjust chart height
  let chartHeight = series.data.length * cellSize + xAxis.height() + chart.get("paddingTop", 0) + chart.get("paddingBottom", 0);

  // Set it on chart's container
  chart.root.dom.style.height = chartHeight + "px";
});
```

JavaScript:

```js
var cellSize = 30;
series.events.on("datavalidated", function(ev) {
var series = ev.target;
  var chart = series.chart;
  var xAxis = chart.xAxes.getIndex(0);

  // Calculate how we need to adjust chart height
  var chartHeight = series.data.length * cellSize + xAxis.height() + chart.get("paddingTop", 0) + chart.get("paddingBottom", 0);

  // Set it on chart's container
  chart.root.dom.style.height = chartHeight + "px";
});
```

Example: [Auto-adjusting chart container height based on a number of data](https://docs.amcharts.com/embeds/v5/auto-adjusting-chart-container-height-based-on-a-number-of-d/). Its code: get_example(path: "examples/docs-demos/auto-adjusting-chart-container-height-based-on-a-number-of-d").
