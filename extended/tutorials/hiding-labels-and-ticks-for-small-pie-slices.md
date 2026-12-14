---
title: "Hiding labels and ticks for small pie slices"
source: "https://docs.amcharts.com/v5/tutorials/hiding-labels-and-ticks-for-small-pie-slices/"
scraped: "2026-12-14"
---

This demo shows how we can use an adapter to automatically hide labels and ticks of small pie chart slices.

## Relevant code

TypeScript:

```ts
series.labels.template.adapters.add("forceHidden", function(forceHidden, target) {
  let dataItem = target.dataItem;
  return dataItem && dataItem.get("valuePercentTotal") < 1 ? true : forceHidden;
});

series.ticks.template.adapters.add("forceHidden", function(forceHidden, target) {
  let dataItem = target.dataItem;
  return dataItem && dataItem.get("valuePercentTotal") < 1 ? true : forceHidden;
});
```

JavaScript:

```js
series.labels.template.adapters.add("forceHidden", function(forceHidden, target) {
  var dataItem = target.dataItem;
  return dataItem && dataItem.get("valuePercentTotal") < 1 ? true : forceHidden;
});

series.ticks.template.adapters.add("forceHidden", function(forceHidden, target) {
  var dataItem = target.dataItem;
  return dataItem && dataItem.get("valuePercentTotal") < 1 ? true : forceHidden;
});
```

## Demo

Example: [Hiding labels and ticks for small pie slices](https://docs.amcharts.com/embeds/v5/hiding-labels-and-ticks-for-small-pie-slices/). Its code: get_example(path: "examples/docs-demos/hiding-labels-and-ticks-for-small-pie-slices").
