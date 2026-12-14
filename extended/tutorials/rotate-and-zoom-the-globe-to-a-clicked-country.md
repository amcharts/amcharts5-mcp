---
title: "Rotate and zoom the globe to a clicked country"
source: "https://docs.amcharts.com/v5/tutorials/rotate-and-zoom-the-globe-to-a-clicked-country/"
scraped: "2026-12-14"
---

> This demo shows how we can rotate the MapChart with an Orthographic projection (globe) so that it is centered on a clicked country, then zoom in to it.

This demo shows how we can rotate the `MapChart` with an Orthographic projection (globe) so that it is centered on a clicked country, then zoom in to it.

## Code

TypeScript:

```ts
var previousPolygon;

polygonSeries.mapPolygons.template.on("active", function(active, target) {
  if (previousPolygon && previousPolygon != target) {
    previousPolygon.set("active", false);
  }
  if (target.get("active")) {
    selectCountry(target.dataItem.get("id"));
  }
  previousPolygon = target;
});

var zoomCoordinates = {
  "US": { longitude: -97.58211458221663, latitude: 38.90787874547481, zoomLevel:3.73 },
  "RU": { longitude: 88.18534934369588, latitude: 60.65391650934546, zoomLevel: 1.78 }
}

function selectCountry(id) {
  let dataItem = polygonSeries.getDataItemById(id);
  let coordinates = zoomCoordinates[id];
  if (coordinates) {
    // The last two arguments are the rotation to end at
    chart.zoomToGeoPoint(coordinates, coordinates.zoomLevel, true, 1500, -coordinates.longitude, -coordinates.latitude);
  }
  else {
    // true: rotate the globe to the country as well
    polygonSeries.zoomToDataItem(dataItem, true);
  }
}
```

JavaScript:

```js
var previousPolygon;

polygonSeries.mapPolygons.template.on("active", function(active, target) {
  if (previousPolygon && previousPolygon != target) {
    previousPolygon.set("active", false);
  }
  if (target.get("active")) {
    selectCountry(target.dataItem.get("id"));
  }
  previousPolygon = target;
});

var zoomCoordinates = {
  "US": { longitude: -97.58211458221663, latitude: 38.90787874547481, zoomLevel:3.73 },
  "RU": { longitude: 88.18534934369588, latitude: 60.65391650934546, zoomLevel: 1.78 }
}

function selectCountry(id) {
  var dataItem = polygonSeries.getDataItemById(id);
  var coordinates = zoomCoordinates[id];
  if (coordinates) {
    // The last two arguments are the rotation to end at
    chart.zoomToGeoPoint(coordinates, coordinates.zoomLevel, true, 1500, -coordinates.longitude, -coordinates.latitude);
  }
  else {
    // true: rotate the globe to the country as well
    polygonSeries.zoomToDataItem(dataItem, true);
  }
}
```

## Example

Example: [Rotate Globe to a Selected Country and zoom, custom coordinates for US & russia](https://docs.amcharts.com/embeds/v5/rotate-globe-to-a-selected-country-and-zoom-custom-coordinat/). Its code: get_example(path: "examples/docs-demos/rotate-globe-to-a-selected-country-and-zoom-custom-coordinat").
