---
title: "MapChart with an auto-populated legend"
source: "https://docs.amcharts.com/v5/tutorials/mapchart-with-an-auto-populated-legend/"
scraped: "2026-12-14"
---

> This demo shows how we can populate a custom legend on a Map chart from its Polygon series data.

This demo shows how we can populate a custom legend on a [Map chart](https://docs.amcharts.com/v5/charts/map-chart/) from its [Polygon series](https://docs.amcharts.com/v5/charts/map-chart/map-polygon-series/) data.

## Code

Contrary to other chart types, Legend cannot readily use data items from a Map series.

The main reason being that most map series use geodata, which is parsed asynchronously, so the data items might not yet be available immediately.

To address that, we use `datavalidated` event on the series.

Another issue to address is the naming and coloring of the map polygons. The legend can't access that information because it is stored in a non-standard way in map series.

The following code addresses that issue by making a list of names and colors from the series' data items and setting it as the legend's data. `setAll()` replaces the list, so items aren't added twice when the series' data changes.

TypeScript:

```ts
let legend = root.container.children.push(am5.Legend.new(root, {
  nameField: "name",
  fillField: "color",
  strokeField: "color",
  layout: root.verticalLayout,
  x: am5.p100,
  centerX: am5.p100,
  y: am5.p50,
  centerY: am5.p50,
  marginLeft: 30
})); 

series.events.on("datavalidated", function() {
  legend.data.setAll(
    series.dataItems.map(function(item) {
      return {
        name: item.dataContext.name,
        color: item.get("mapPolygon").get("fill")
      };
    })
  );
});
```

JavaScript:

```js
var legend = root.container.children.push(am5.Legend.new(root, {
  nameField: "name",
  fillField: "color",
  strokeField: "color",
  layout: root.verticalLayout,
  x: am5.p100,
  centerX: am5.p100,
  y: am5.p50,
  centerY: am5.p50,
  marginLeft: 30
})); 

series.events.on("datavalidated", function() {
  legend.data.setAll(
    series.dataItems.map(function(item) {
      return {
        name: item.dataContext.name,
        color: item.get("mapPolygon").get("fill")
      };
    })
  );
});
```

## Example

Example: [MapChart with an auto-populated legend](https://docs.amcharts.com/embeds/v5/mapchart-with-an-auto-populated-legend/). Its code: get_example(path: "examples/docs-demos/mapchart-with-an-auto-populated-legend").
