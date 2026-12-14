---
title: "Different bullet styling of grouped data items"
source: "https://docs.amcharts.com/v5/tutorials/different-bullet-styling-of-grouped-data-items/"
scraped: "2026-12-14"
---

> This tutorial shows how we can use data item object in a bullet function to determine whether it's a grouped data item, or regular one, to apply different styling to the bullet.

This tutorial shows how we can use data item object in a [bullet](https://docs.amcharts.com/v5/concepts/common-elements/bullets/) function to determine whether it's a [grouped data](https://docs.amcharts.com/v5/charts/xy-chart/axes/date-axis/#dynamic-data-item-grouping) item, or regular one, to apply different styling to the bullet.

## Related code

To determine if data item is for a grouped data, we will take a look at its `originals` value.

Data item object is passed in as a third parameter in a bullet function:

TypeScript:

```ts
series.bullets.push(function (root, series, dataItem) {
  let grouped = dataItem.get("originals") ? true : false;
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: grouped ? 8 : 4,
      fill: grouped ? am5.color(0xff0000) : series.get("fill"),
      stroke: am5.color(0xffffff),
      strokeWidth: 1
    })
  });
});
```

JavaScript:

```js
series.bullets.push(function (root, series, dataItem) {
  var grouped = dataItem.get("originals") ? true : false;
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: grouped ? 8 : 4,
      fill: grouped ? am5.color(0xff0000) : series.get("fill"),
      stroke: am5.color(0xffffff),
      strokeWidth: 1
    })
  });
});
```

Please note, `originals` are not included in the data item settings by default.

To enable it, we need to set `groupDataWithOriginals: true` in series' settings:

TypeScript:

```ts
let series = chart.series.push( 
  am5xy.LineSeries.new(root, { 
    xAxis: xAxis, 
    yAxis: yAxis, 
    valueYField: "value", 
    valueXField: "date",
    groupDataWithOriginals: true
  }) 
);
```

JavaScript:

```js
var series = chart.series.push( 
  am5xy.LineSeries.new(root, { 
    xAxis: xAxis, 
    yAxis: yAxis, 
    valueYField: "value", 
    valueXField: "date",
    groupDataWithOriginals: true
  }) 
);
```

## Demo

Example: [Different bullet styling of grouped data items](https://docs.amcharts.com/embeds/v5/different-bullet-styling-of-grouped-data-items/). Its code: get_example(path: "examples/docs-demos/different-bullet-styling-of-grouped-data-items").
