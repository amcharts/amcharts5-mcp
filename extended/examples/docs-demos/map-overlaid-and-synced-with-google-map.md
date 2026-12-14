---
title: "Map overlaid and synced with Google Map"
source: "https://docs.amcharts.com/embeds/v5/map-overlaid-and-synced-with-google-map/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/overlaying-and-syncing-amcharts-map-with-google-maps-api"]
---

A demo from the docs page "Overlaying and syncing amCharts map with Google Maps API" (get_doc(path: "tutorials/overlaying-and-syncing-amcharts-map-with-google-maps-api")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

## JavaScript

```javascript
/**
 * ---------------------------------------
 * This demo was created using amCharts 5.
 *
 * For more information visit:
 * https://www.amcharts.com/
 *
 * Documentation is available at:
 * https://docs.amcharts.com/v5/
 * ---------------------------------------
 */

/**
 * ---------------------------------------
 * Create the Google Map
 * ---------------------------------------
 */
var gmap;

function initMap() {
  gmap = new google.maps.Map(document.getElementById("gmap"), {
    center: { lat: 0, lng: 0 },
    zoom: 1,
    scrollwheel: true,
    disableDefaultUI: true
  });

  updateMapPosition();
}

// Load the Google Maps script. It calls initMap() when ready.
// For production use, add your own key to the URL: &key=YOUR_API_KEY
var googleMaps = document.createElement("script");
googleMaps.src = "https://maps.googleapis.com/maps/api/js?loading=async&callback=initMap";
document.head.appendChild(googleMaps);

/**
 * ---------------------------------------
 * Create the amCharts Map
 * ---------------------------------------
 */

// Create root and chart
var root = am5.Root.new("ammap");

// Set themes
root.setThemes([am5themes_Animated.new(root)]);

var chart = root.container.children.push(
  am5map.MapChart.new(root, {
    panX: "rotateX",
    projection: am5map.geoMercator(),
    animationDuration: 300
  })
);

// Create polygon series
var polygonSeries = chart.series.push(
  am5map.MapPolygonSeries.new(root, {
    geoJSON: am5geodata_worldLow,
    exclude: ["AQ"]
  })
);

polygonSeries.mapPolygons.template.setAll({
  tooltipText: "{name}",
  interactive: true,
  fillOpacity: 0.5
});

polygonSeries.mapPolygons.template.states.create("hover", {
  fill: am5.color(0x677935)
});

// Zoom control
chart.set("zoomControl", am5map.ZoomControl.new(root, {}));

// Sync with Google Maps stuff
chart.on("zoomLevel", updateMapPosition);
chart.on("rotationX", updateMapPosition);
chart.on("rotationY", updateMapPosition);
chart.on("translateX", updateMapPosition);
chart.on("translateY", updateMapPosition);
polygonSeries.events.on("datavalidated", updateMapPosition);

function updateMapPosition(ev) {
  if (typeof gmap === "undefined") return;

  // set google map zoom level:
  gmap.setZoom(Math.log2(chart.get("zoomLevel")) + 1);

  // sync position
  gmap.setCenter({
    // a small adjustment needed for this div size:
    lat: chart.geoPoint().latitude,
    lng: chart.geoPoint().longitude
  });
}
```

## HTML

```html
<!-- Google includes -->

<!-- amCharts includes -->

<!-- HTML -->
<div id="maps">
  <div id="gmap" class="mapdiv" style="visibility: visible"></div>
  <div id="ammap" class="mapdiv" style="visibility: visible"></div>
</div>
```

## CSS

```css
#maps {
  width: 510px;
  height: 500px;
  border: 0px solid #eee;
  margin: 0px auto;
  position: relative;
}

.mapdiv {
  width: 510px;
  height: 500px;
  position: absolute;
  top: 0;
  left: 0;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/map.js
- https://cdn.amcharts.com/lib/5/geodata/worldLow.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
