---
title: "Individual legend item for each column in series"
source: "https://docs.amcharts.com/v5/tutorials/individual-legend-item-for-each-column-in-series/"
scraped: "2026-12-14"
---

This demo shows how we can create a legend to display individual items for each column in a column series, as well as trigger hovers.

## Relevant code

As per [legend data item docs](https://docs.amcharts.com/v5/concepts/legend/#data-item-list), we are using series' `dataItems` list to feed the legend data, which produces an item for each column.

TypeScript:

```ts
// the category is the item's name
legend.set("nameField", "categoryX");
legend.data.setAll(series.dataItems);
```

JavaScript:

```js
// the category is the item's name
legend.set("nameField", "categoryX");
legend.data.setAll(series.dataItems);
```

Additionally, we are adding `pointerover` and `pointerout` events on legend items to trigger hover (tooltip) on related column, when legend item is hovered.

TypeScript:

```ts
legend.itemContainers.template.events.on("pointerover", function(e){
  let seriesDataItem = e.target.dataItem.dataContext;
  if (seriesDataItem) {
    let graphics = seriesDataItem.get("graphics");
    if (graphics) {
      graphics.hover();
    }
  }
});

legend.itemContainers.template.events.on("pointerout", function(e){
  let seriesDataItem = e.target.dataItem.dataContext;
  if (seriesDataItem) {
    let graphics = seriesDataItem.get("graphics");
    if (graphics) {
      graphics.unhover();
    }
  }
});
```

JavaScript:

```js
legend.itemContainers.template.events.on("pointerover", function(e){
  var seriesDataItem = e.target.dataItem.dataContext;
  if (seriesDataItem) {
    var graphics = seriesDataItem.get("graphics");
    if (graphics) {
      graphics.hover();
    }
  }
});

legend.itemContainers.template.events.on("pointerout", function(e){
  var seriesDataItem = e.target.dataItem.dataContext;
  if (seriesDataItem) {
    var graphics = seriesDataItem.get("graphics");
    if (graphics) {
      graphics.unhover();
    }
  }
});
```

## Demos

### Column series

Example: [Individual legend item for each column in series](https://docs.amcharts.com/embeds/v5/individual-legend-item-for-each-column-in-series/). Its code: get_example(path: "examples/docs-demos/individual-legend-item-for-each-column-in-series").

### Line series with bullets

Using Line series with bullets will require a more elaborate setup. The following demo has the code.

Example: [Individual legend item for each series data item](https://docs.amcharts.com/embeds/v5/individual-legend-item-for-each-series-data-item/). Its code: get_example(path: "examples/docs-demos/individual-legend-item-for-each-series-data-item").
