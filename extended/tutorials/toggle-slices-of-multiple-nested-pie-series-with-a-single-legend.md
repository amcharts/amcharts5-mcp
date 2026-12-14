---
title: "Toggle slices of multiple nested Pie Series with a single legend"
source: "https://docs.amcharts.com/v5/tutorials/toggle-slices-of-multiple-nested-pie-series-with-a-single-legend/"
scraped: "2026-12-14"
---

This demo shows how we can use events on legend items to toggle slices of multiple nested Series on a Pie Chart.

## Code

The code below catches click events on legend's containers, extracts category of a licked slice, iterates through data items of a different series, to toggle on or off a data item with the same category.

TypeScript:

```ts
legend.itemContainers.template.on("disabled", function(disabled, target) {
  const category = target.dataItem.dataContext.get("category");
  am5.array.eachContinue(series1.dataItems, function(item) {
    if (item.get("category") == category) {
      if (disabled) item.hide();
      else item.show();
      return false;
    }
    return true;
  });
});
```

JavaScript:

```js
legend.itemContainers.template.on("disabled", function(disabled, target) {
  var category = target.dataItem.dataContext.get("category");
  am5.array.eachContinue(series1.dataItems, function(item) {
    if (item.get("category") == category) {
      if (disabled) item.hide();
      else item.show();
      return false;
    }
    return true;
  });
});
```

## Example

Example: [Toggle slices of multiple nested Pie Series with a single legend](https://docs.amcharts.com/embeds/v5/toggle-slices-of-multiple-nested-pie-series-with-a-single-le/). Its code: get_example(path: "examples/docs-demos/toggle-slices-of-multiple-nested-pie-series-with-a-single-le").
