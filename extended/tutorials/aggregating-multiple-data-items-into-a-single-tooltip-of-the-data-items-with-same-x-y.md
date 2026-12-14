---
title: "Aggregating multiple data items into a single tooltip of the data items with same X/Y"
source: "https://docs.amcharts.com/v5/tutorials/aggregating-multiple-data-items-into-a-single-tooltip-of-the-data-items-with-same-x-y/"
scraped: "2026-12-14"
---

This demo shows how we can use an adapter on a series tooltip to automatically aggregate information from multiple data items width same x/y coordinates on a bubble chart.

## Code

First, we'll make all bubbles visible, by setting their `fillOpacity` to something less than `1`, so they're semi-transparent and are visible, even when they are overlapping each other.

TypeScript:

```ts
let circleTemplate = am5.Template.new({});
series.bullets.push(function() {
  var graphics = am5.Circle.new(root, {
    fill: series.get("fill"),
    fillOpacity: 0.5
  }, circleTemplate);
  return am5.Bullet.new(root, {
    sprite: graphics
  });
});
```

JavaScript:

```js
var circleTemplate = am5.Template.new({});
series.bullets.push(function() {
  var graphics = am5.Circle.new(root, {
    fill: series.get("fill"),
    fillOpacity: 0.5
  }, circleTemplate);
  return am5.Bullet.new(root, {
    sprite: graphics
  });
});
```

Then we'll add an adapter to series' tooltip to collect all data items with the same X/Y and combine their information into tooltip contents.

TypeScript:

```ts
var tooltip = series.get("tooltip").adapters.add("labelText", function(text, target) {
  let targetDataItem = target.dataItem;
  if (targetDataItem) {
    let values = [];
    text = "X: {valueX}\nY: {valueY}";
    am5.array.each(series.dataItems, function(dataItem) {
      if (dataItem.get("valueX") == targetDataItem.get("valueX") && dataItem.get("valueY") == targetDataItem.get("valueY")) {
        values.push(dataItem.dataContext.title);
      }
    });
    text += "\nNames: " + values.join(", ");
  }
  return text;
});
```

JavaScript:

```js
var tooltip = series.get("tooltip").adapters.add("labelText", function(text, target) {
  var targetDataItem = target.dataItem;
  if (targetDataItem) {
    var values = [];
    text = "X: {valueX}\nY: {valueY}";
    am5.array.each(series.dataItems, function(dataItem) {
      if (dataItem.get("valueX") == targetDataItem.get("valueX") && dataItem.get("valueY") == targetDataItem.get("valueY")) {
        values.push(dataItem.dataContext.title);
      }
    });
    text += "\nNames: " + values.join(", ");
  }
  return text;
});
```

## Demo

Example: [Aggregating multiple data items into a single tooltip of the data items with same X/Y coordinates](https://docs.amcharts.com/embeds/v5/aggregating-multiple-data-items-into-a-single-tooltip-of-the/). Its code: get_example(path: "examples/docs-demos/aggregating-multiple-data-items-into-a-single-tooltip-of-the").
