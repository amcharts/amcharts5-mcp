---
title: "Map of Spain with displaced islands"
source: "https://docs.amcharts.com/embeds/v5/map-of-spain-with-displaced-islands/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/maps-with-displaced-areas-and-dividers"]
---

A demo from the docs page "Maps with displaced areas and dividers" (get_doc(path: "tutorials/maps-with-displaced-areas-and-dividers")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    panX: "rotateX"
  })
);

// Create polygon series
var polygonSeries = chart.series.push(
  am5map.MapPolygonSeries.new(root, {
    geoJSON: am5geodata_spain2Low
  })
);

polygonSeries.mapPolygons.template.setAll({
  tooltipText: "{name}",
  interactive: true
});

polygonSeries.mapPolygons.template.states.create("hover", {
  fill: am5.color(0x677935)
});

// Create divider series
var dividerSeries = chart.series.push(
  am5map.MapLineSeries.new(root, {
    geoJSON: am5geodata_spain2Low
  })
);

dividerSeries.mapLines.template.setAll({
  strokeOpacity: 0.2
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
- https://cdn.amcharts.com/lib/5/geodata/spain2Low.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
