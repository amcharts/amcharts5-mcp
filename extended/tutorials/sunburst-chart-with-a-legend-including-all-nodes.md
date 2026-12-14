---
title: "Sunburst chart with a legend including all nodes"
source: "https://docs.amcharts.com/v5/tutorials/sunburst-chart-with-a-legend-including-all-nodes/"
scraped: "2026-12-14"
---

> This demo shows how we can include all nodes from all levels of a Sunburst chart into its legend.

This demo shows how we can include all nodes from all levels of a [Sunburst](https://docs.amcharts.com/v5/charts/hierarchy/sunburst/) chart into its [legend](https://docs.amcharts.com/v5/charts/hierarchy/legend-hierarchy-series/#related-tutorials).

## Code

TypeScript:

```ts
let legend = container.children.push(am5.Legend.new(root, {}));

function addLegendItems(items) {
  legend.data.pushAll(items);
  am5.array.each(items, function(item) {
    if (item.get("children")) {
      addLegendItems(item.get("children"));
    }
  });
}

addLegendItems(series.dataItems[0].get("children"));
```

JavaScript:

```js
var legend = container.children.push(am5.Legend.new(root, {}));

function addLegendItems(items) {
  legend.data.pushAll(items);
  am5.array.each(items, function(item) {
    if (item.get("children")) {
      addLegendItems(item.get("children"));
    }
  });
}

addLegendItems(series.dataItems[0].get("children"));
```

The above code iterates through the whole hierarchy and pushes all data items from all nodes into legend's data.

## Demo

Example: [Sunburst Chart with a legend including all nodes](https://docs.amcharts.com/embeds/v5/sunburst-chart-with-a-legend-including-all-nodes/). Its code: get_example(path: "examples/docs-demos/sunburst-chart-with-a-legend-including-all-nodes").
