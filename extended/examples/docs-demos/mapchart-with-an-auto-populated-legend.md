---
title: "MapChart with an auto-populated legend"
source: "https://docs.amcharts.com/embeds/v5/mapchart-with-an-auto-populated-legend/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/mapchart-with-an-auto-populated-legend"]
---

A demo from the docs page "MapChart with an auto-populated legend" (get_doc(path: "tutorials/mapchart-with-an-auto-populated-legend")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
root.container.set("layout", root.horizontalLayout);

// Set themes
// https://docs.amcharts.com/v5/concepts/themes/
root.setThemes([am5themes_Animated.new(root)]);

// Create the map chart
// https://docs.amcharts.com/v5/charts/map-chart/
var chart = root.container.children.push(
  am5map.MapChart.new(root, {
    panX: "rotateX",
    projection: am5map.geoNaturalEarth1(),
    layout: root.horizontalLayout
  })
);

// Create polygon series for continents
// https://docs.amcharts.com/v5/charts/map-chart/map-polygon-series/
var series = chart.series.push(
  am5map.MapPolygonSeries.new(root, {
    geoJSON: am5geodata_continentsLow
  })
);

series.mapPolygons.template.setAll({
  tooltipText: "{name}",
  interactive: true,
  templateField: "polygonSettings"
});

series.mapPolygons.template.states.create("hover", {
  fill: root.interfaceColors.get("primaryButtonActive")
});

series.data.setAll([
  {
    id: "asia",
    polygonSettings: {
      fill: am5.color(0xf44336)
    }
  },

  {
    id: "africa",
    polygonSettings: {
      fill: am5.color(0xe91e63)
    }
  },

  {
    id: "northAmerica",
    polygonSettings: {
      fill: am5.color(0x9c27b0)
    }
  },

  {
    id: "southAmerica",
    polygonSettings: {
      fill: am5.color(0x673ab7)
    }
  },

  {
    id: "europe",
    polygonSettings: {
      fill: am5.color(0x3f51b5)
    }
  },

  {
    id: "oceania",
    polygonSettings: {
      fill: am5.color(0x2196f3)
    }
  },

  {
    id: "antarctica",
    polygonSettings: {
      fill: am5.color(0x03a9f4)
    }
  }
]);

// Legend
var legend = root.container.children.push(
  am5.Legend.new(root, {
    nameField: "name",
    fillField: "color",
    strokeField: "color",
    layout: root.verticalLayout,
    x: am5.p100,
    centerX: am5.p100,
    y: am5.p50,
    centerY: am5.p50,
    marginLeft: 30
  })
);

series.events.on("datavalidated", function () {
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
- https://cdn.amcharts.com/lib/5/geodata/continentsLow.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
