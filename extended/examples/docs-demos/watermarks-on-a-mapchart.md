---
title: "Watermarks on a MapChart"
source: "https://docs.amcharts.com/embeds/v5/watermarks-on-a-mapchart/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/adding-watermarks-to-charts"]
---

A demo from the docs page "Adding watermarks to charts" (get_doc(path: "tutorials/adding-watermarks-to-charts")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Create root and chart
var root = am5.Root.new("chartdiv");

// Set themes
root.setThemes([am5themes_Animated.new(root)]);

var chart = root.container.children.push(
  am5map.MapChart.new(root, {
    panX: "rotateX",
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

polygonSeries.mapPolygons.template.setAll({
  tooltipText: "{name}",
  interactive: true
});

polygonSeries.mapPolygons.template.states.create("hover", {
  fill: am5.color(0x677935)
});

// Adding watermarks
var copyright = chart.children.push(
  am5.Label.new(root, {
    text: "Copyright amCharts",
    x: 10,
    y: am5.p100,
    centerY: am5.p100,
    dy: -10
  })
);

var logo = chart.children.push(
  am5.Picture.new(root, {
    src: "https://docs.amcharts.com/assets/amcharts_light.svg",
    width: 100,
    x: am5.p100,
    centerX: am5.p100,
    dx: -10,
    y: am5.p100,
    centerY: am5.p100
  })
);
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
