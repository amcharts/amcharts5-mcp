---
title: "Map point series with rounded image bullets"
source: "https://docs.amcharts.com/embeds/v5/map-point-series-with-rounded-image-bullets/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/map-point-series-with-rounded-image-bullets"]
---

A demo from the docs page "Map point series with rounded image bullets" (get_doc(path: "tutorials/map-point-series-with-rounded-image-bullets")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Create root
var root = am5.Root.new("chartdiv");

// Set themes
root.setThemes([am5themes_Animated.new(root)]);

// Create chart
var chart = root.container.children.push(
  am5map.MapChart.new(root, {
    panX: "rotateX",
    panY: "none",
    projection: am5map.geoNaturalEarth1()
  })
);

// Create polygon series
var polygonSeries = chart.series.push(
  am5map.MapPolygonSeries.new(root, {
    geoJSON: am5geodata_worldLow,
    exclude: ["AQ"]
  })
);

// GeoJSON data
var cities = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        name: "New York City",
        pictureSettings: {
          src: "https://docs.amcharts.com/assets/nyc.jpg"
        }
      },

      geometry: {
        type: "Point",
        coordinates: [-73.778137, 40.641312]
      }
    },

    {
      type: "Feature",
      properties: {
        name: "London",
        pictureSettings: {
          src: "https://docs.amcharts.com/assets/london.jpg"
        }
      },

      geometry: {
        type: "Point",
        coordinates: [-0.454296, 51.47002]
      }
    },

    {
      type: "Feature",
      properties: {
        name: "Beijing",
        pictureSettings: {
          src: "https://docs.amcharts.com/assets/beijing.jpg"
        }
      },

      geometry: {
        type: "Point",
        coordinates: [116.597504, 40.072498]
      }
    }
  ]
};

// Create point series
var pointSeries = chart.series.push(
  am5map.MapPointSeries.new(root, {
    geoJSON: cities
  })
);

pointSeries.bullets.push(function (root, series, dataItem) {
  var container = am5.Container.new(root, {});

  container.children.push(
    am5.Picture.new(root, {
      templateField: "pictureSettings",
      width: 90,
      centerX: am5.p50,
      centerY: am5.p50,
      forceInactive: true
    })
  );

  var circle = container.children.push(
    am5.Circle.new(root, {
      radius: 30,
      stroke: am5.color(0xb4e1ff),
      fill: am5.color(0xb4e1ff),
      strokeWidth: 4,
      tooltipText: "{name}"
    })
  );

  container.set("mask", circle);

  return am5.Bullet.new(root, {
    sprite: container
  });
});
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
