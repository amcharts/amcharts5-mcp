---
title: "Stacking series with mismatched categories/dates"
source: "https://docs.amcharts.com/v5/tutorials/stacking-series-with-mismatched-categories-dates/"
scraped: "2026-12-14"
---

Normally, stacking series on an XY chart requires that they have same number of data items, and that their categories or dates match. This tutorial will introduce a custom function that can merge data from a number of sources so that multiple series can reuse it for correct stacking.

## The problem

For correct stacking of multiple series, their data must match both number of data items and their respective categories or timestamps.

For example, let's take these two data sets:

TypeScript:

```ts
const data1 = [{
  category: "2022",
  value: 2.6
}, {
  category: "2023",
  value: 2.8
}];

const data2 = [{
  category: "2021",
  value: 2.5
}, {
  category: "2022",
  value: 2.7
}, {
  category: "2023",
  value: 2.9
}];
```

JavaScript:

```js
var data1 = [{
  category: "2022",
  value: 2.6
}, {
  category: "2023",
  value: 2.8
}];

var data2 = [{
  category: "2021",
  value: 2.5
}, {
  category: "2022",
  value: 2.7
}, {
  category: "2023",
  value: 2.9
}];
```

If we would use these arrays for two stacked series, the resulting chart would be completely off.

## The solution

In order to solve this we will create a function that merges data from multiple series into a single array, which all series can universally use.

The target is to create a single array that would look like this:

```json
[{
  category: "2021",
  value2: 2.5
}, {
  category: "2022",
  value1: 2.6,
  value2: 2.7
}, {
  category: "2023",
  value1: 2.8,
  value2: 2.9
}]
```

Here's the function that could do that:

TypeScript:

```ts
let combinedData = [];
mergeData(data1, "category", "value", "value1");
mergeData(data2, "category", "value", "value2");

function mergeData(data, positionField, sourceValueField, targetValueField) {
  am5.array.each(data, function(item) {
    var found = false;
    am5.array.each(combinedData, function(item2) {
      if(item2[positionField] == item[positionField]) {
        found = true;
        item2[targetValueField] = item[sourceValueField];
      }
    });
    if (!found) {
      var newItem = {};
      newItem[positionField] = item[positionField];
      newItem[targetValueField] = item[sourceValueField];
      combinedData.push(newItem);
    }
  });
  
  combinedData.sort(function(a, b) {
    if (a[positionField] > b[positionField]) return 1;
    if (a[positionField] < b[positionField]) return -1;
    return 0;
  });
}
```

JavaScript:

```js
var combinedData = [];
mergeData(data1, "category", "value", "value1");
mergeData(data2, "category", "value", "value2");

function mergeData(data, positionField, sourceValueField, targetValueField) {
  am5.array.each(data, function(item) {
    var found = false;
    am5.array.each(combinedData, function(item2) {
      if(item2[positionField] == item[positionField]) {
        found = true;
        item2[targetValueField] = item[sourceValueField];
      }
    });
    if (!found) {
      var newItem = {};
      newItem[positionField] = item[positionField];
      newItem[targetValueField] = item[sourceValueField];
      combinedData.push(newItem);
    }
  });
  
  combinedData.sort(function(a, b) {
    if (a[positionField] > b[positionField]) return 1;
    if (a[positionField] < b[positionField]) return -1;
    return 0;
  });
}
```

## Demos

### With category axis

Example: [Stacking series with mismatched categories](https://docs.amcharts.com/embeds/v5/stacking-series-with-mismatched-categories/). Its code: get_example(path: "examples/docs-demos/stacking-series-with-mismatched-categories").

### With date axis

Example: [Stacking series with mismatched data item counts](https://docs.amcharts.com/embeds/v5/stacking-series-with-mismatched-data-item-counts/). Its code: get_example(path: "examples/docs-demos/stacking-series-with-mismatched-data-item-counts").
