---
title: "Map with custom markers and data-bound colors"
source: "https://docs.amcharts.com/embeds/v5/map-with-custom-markers-and-data-bound-colors/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/map-with-custom-markers-and-data-bound-colors"]
---

A demo from the docs page "Map with custom markers and data-bound colors" (get_doc(path: "tutorials/map-with-custom-markers-and-data-bound-colors")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Create root element
// https://docs.amcharts.com/v5/getting-started/#root-element
var root = am5.Root.new("chartdiv");

// Set themes
// https://docs.amcharts.com/v5/concepts/themes/
root.setThemes([am5themes_Animated.new(root)]);

// Create the map chart
// https://docs.amcharts.com/v5/charts/map-chart/
var chart = root.container.children.push(
  am5map.MapChart.new(root, {
    panX: "rotateX",
    panY: "translateY",
    projection: am5map.geoMercator()
  })
);

// Create main polygon series for countries
// https://docs.amcharts.com/v5/charts/map-chart/map-polygon-series/
var polygonSeries = chart.series.push(
  am5map.MapPolygonSeries.new(root, {
    geoJSON: am5geodata_worldLow,
    exclude: ["AQ"]
  })
);

// Create line series for trajectory lines
// https://docs.amcharts.com/v5/charts/map-chart/map-line-series/
var lineSeries = chart.series.push(am5map.MapLineSeries.new(root, {}));
lineSeries.mapLines.template.setAll({
  stroke: root.interfaceColors.get("alternativeBackground"),
  strokeOpacity: 0.3
});

// Create point series for markers
// https://docs.amcharts.com/v5/charts/map-chart/map-point-series/
var pointSeries = chart.series.push(am5map.MapPointSeries.new(root, {}));
var colorset = am5.ColorSet.new(root, {});

var bulletTemplate = am5.Template.new({
  fill: am5.color(0xe6e6e6)
});

pointSeries.bullets.push(function () {
  var pin = am5.Graphics.new(
    root,
    {
      width: 24,
      height: 24,
      tooltipY: 0,
      centerX: am5.p50,
      centerY: am5.p100,
      svgPath:
        "M12,1a9,9,0,0,0-9,9c0,8,9,13,9,13s9-5,9-13A9,9,0,0,0,12,1Zm0,13a4,4,0,1,1,4-4A4,4,0,0,1,12,14Z",
      stroke: am5.color(0xffffff),
      strokeOpacity: 0.5,
      templateField: "bulletSettings",
      tooltipText: "{title}",
      cursorOverStyle: "pointer"
    },
    bulletTemplate
  );

  return am5.Bullet.new(root, {
    sprite: pin
  });
});

var cities = [
  {
    title: "Brussels",
    latitude: 50.8371,
    longitude: 4.3676,
    color: am5.color(0x895b1e)
  },

  {
    title: "Copenhagen",
    latitude: 55.6763,
    longitude: 12.5681,
    color: am5.color(0x895b1e)
  },

  {
    title: "Paris",
    latitude: 48.8567,
    longitude: 2.351,
    color: am5.color(0x994636)
  },

  {
    title: "Reykjavik",
    latitude: 64.1353,
    longitude: -21.8952,
    color: am5.color(0x994636)
  },

  {
    title: "Moscow",
    latitude: 55.7558,
    longitude: 37.6176,
    color: am5.color(0x17183b)
  },

  {
    title: "Madrid",
    latitude: 40.4167,
    longitude: -3.7033,
    color: am5.color(0x994636)
  },

  {
    title: "London",
    latitude: 51.5002,
    longitude: -0.1262,
    color: am5.color(0x895b1e)
  },

  {
    title: "Peking",
    latitude: 39.9056,
    longitude: 116.3958,
    color: am5.color(0x895b1e)
  },

  {
    title: "New Delhi",
    latitude: 28.6353,
    longitude: 77.225,
    color: am5.color(0x994636)
  },

  {
    title: "Tokyo",
    latitude: 35.6785,
    longitude: 139.6823,
    color: am5.color(0x17183b)
  },

  {
    title: "Ankara",
    latitude: 39.9439,
    longitude: 32.856,
    color: am5.color(0x895b1e)
  },

  {
    title: "Buenos Aires",
    latitude: -34.6118,
    longitude: -58.4173,
    color: am5.color(0x994636)
  },

  {
    title: "Brasilia",
    latitude: -15.7801,
    longitude: -47.9292,
    color: am5.color(0x895b1e)
  },

  {
    title: "Ottawa",
    latitude: 45.4235,
    longitude: -75.6979,
    color: am5.color(0x17183b)
  },

  {
    title: "Washington",
    latitude: 38.8921,
    longitude: -77.0241,
    color: am5.color(0x994636)
  },

  {
    title: "Kinshasa",
    latitude: -4.3369,
    longitude: 15.3271,
    color: am5.color(0x994636)
  },

  {
    title: "Cairo",
    latitude: 30.0571,
    longitude: 31.2272,
    color: am5.color(0x895b1e)
  },

  {
    title: "Pretoria",
    latitude: -25.7463,
    longitude: 28.1876,
    color: am5.color(0x17183b)
  }
];

for (var i = 0; i < cities.length; i++) {
  var city = cities[i];
  addCity(city.longitude, city.latitude, city.title, city.color);
}

function addCity(longitude, latitude, title, color) {
  pointSeries.data.push({
    geometry: {
      type: "Point",
      coordinates: [longitude, latitude]
    },

    title: title,
    bulletSettings: {
      fill: color
    }
  });
}

// Make stuff animate on load
chart.appear(1000, 100);
```

## HTML

```html
<div id="chartdiv"></div>
```

## CSS

```css
#chartdiv {
  width: 100%;
  height: 95vh;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/map.js
- https://cdn.amcharts.com/lib/5/geodata/worldLow.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
