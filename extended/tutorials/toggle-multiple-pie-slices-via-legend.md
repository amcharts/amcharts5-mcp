---
title: "Toggle multiple pie slices via legend"
source: "https://docs.amcharts.com/v5/tutorials/toggle-multiple-pie-slices-via-legend/"
scraped: "2026-12-14"
---

> This demo shows how we can use events on a Legend to "inverse" toggle behavior of Pie chart's legend by showing only clicked sliced, while hiding the rest of the slices.

This demo shows how we can use events on a Legend to "inverse" toggle behavior of [Pie chart](https://docs.amcharts.com/v5/charts/percent-charts/pie-chart/)'s legend by showing only clicked sliced, while hiding the rest of the slices.

## Code

TypeScript:

```ts
let legend = chart.children.push(am5.Legend.new(root, {
  centerX: am5.percent(50),
  x: am5.percent(50),
  layout: root.horizontalLayout,
  clickTarget: "none"
}));

let currentlySelected;
legend.itemContainers.template.events.on("click", function(ev) {
  const targetDataItem = ev.target.dataItem.dataContext;
  const showAll = currentlySelected === targetDataItem ? true : false;
  currentlySelected = targetDataItem;
  const series = targetDataItem.component;
  am5.array.each(series.dataItems, function(seriesDataItem) {
    if (seriesDataItem === targetDataItem || showAll) {
      seriesDataItem.show();
    }
    else {
      seriesDataItem.hide();
    }
  });
  if (showAll) {
    currentlySelected = undefined;
  }
});
```

JavaScript:

```js
var legend = chart.children.push(am5.Legend.new(root, {
  centerX: am5.percent(50),
  x: am5.percent(50),
  layout: root.horizontalLayout,
  clickTarget: "none"
}));

var currentlySelected;
legend.itemContainers.template.events.on("click", function(ev) {
  var targetDataItem = ev.target.dataItem.dataContext;
  var showAll = currentlySelected === targetDataItem ? true : false;
  currentlySelected = targetDataItem;
  var series = targetDataItem.component;
  am5.array.each(series.dataItems, function(seriesDataItem) {
    if (seriesDataItem === targetDataItem || showAll) {
      seriesDataItem.show();
    }
    else {
      seriesDataItem.hide();
    }
  });
  if (showAll) {
    currentlySelected = undefined;
  }
});
```

## Example

Example: [Inverse-toggling Pie Chart slices via legend](https://docs.amcharts.com/embeds/v5/inverse-toggling-pie-chart-slices-via-legend/). Its code: get_example(path: "examples/docs-demos/inverse-toggling-pie-chart-slices-via-legend").
