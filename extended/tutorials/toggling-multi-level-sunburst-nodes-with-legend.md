---
title: "Toggling multi-level Sunburst nodes with legend"
source: "https://docs.amcharts.com/v5/tutorials/toggling-multi-level-sunburst-nodes-with-legend/"
scraped: "2026-12-14"
---

> This demo shows how we can fix toggling of nodes in a multi-level Sunburst chart via legend using events.

This demo shows how we can fix toggling of nodes in a multi-level [Sunburst](https://docs.amcharts.com/v5/charts/hierarchy/sunburst/) chart via legend using events.

## Code

TypeScript:

```ts
legend.itemContainers.template.events.on("click", function(e) {
  root.events.once("frameended", function() {
    series.selectDataItem(series.get("selectedDataItem"));  
  })  
});
```

JavaScript:

```js
legend.itemContainers.template.events.on("click", function(e) {
  root.events.once("frameended", function() {
    series.selectDataItem(series.get("selectedDataItem"));  
  })  
});
```

## Example

Example: [Toggling multi-level Sunburst nodes with legend](https://docs.amcharts.com/embeds/v5/toggling-multi-level-sunburst-nodes-with-legend/). Its code: get_example(path: "examples/docs-demos/toggling-multi-level-sunburst-nodes-with-legend").
