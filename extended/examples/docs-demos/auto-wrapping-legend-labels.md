---
title: "Auto-wrapping legend labels"
source: "https://docs.amcharts.com/embeds/v5/auto-wrapping-legend-labels/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/auto-wrapping-legend-labels"]
---

A demo from the docs page "Auto-wrapping legend labels" (get_doc(path: "tutorials/auto-wrapping-legend-labels")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

root.setThemes([am5themes_Animated.new(root)]);

var chart = root.container.children.push(
  am5percent.PieChart.new(root, {
    layout: root.horizontalLayout
  })
);

// Define data
var data = [
  {
    country: "France is a long name",
    sales: 100000
  },
  {
    country: "Spain is a long name",
    sales: 160000
  },
  {
    country: "United Kingdom is a long name",
    sales: 80000
  },
  {
    country: "Netherlands is a long long long long name",
    sales: 90000
  },
  {
    country: "Portugal is a long name",
    sales: 25000
  },
  {
    country: "Germany is a long name",
    sales: 70000
  }
];

// Create series
var series = chart.series.push(
  am5percent.PieSeries.new(root, {
    name: "Series",
    valueField: "sales",
    categoryField: "country"
  })
);

series.data.setAll(data);
series.labels.template.set("forceHidden", true);
series.ticks.template.set("forceHidden", true);

// Add legend
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerY: am5.percent(50),
    y: am5.percent(50),
    layout: root.verticalLayout
  })
);

// If we want markers to be top-aligned
legend.markers.template.setAll({
  //centerY: 0
});

// Set max width and wrapping
legend.labels.template.setAll({
  maxWidth: 150,
  //centerY: 0, // if we want labels to be top-aligned
  oversizedBehavior: "wrap"
});

// Makes labels to be right-aligned
legend.valueLabels.template.setAll({
  width: 70,
  textAlign: "right"
});

legend.markerRectangles.template.setAll({
  cornerRadiusTL: 10,
  cornerRadiusTR: 10,
  cornerRadiusBL: 10,
  cornerRadiusBR: 10
});

legend.data.setAll(series.dataItems);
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
- https://cdn.amcharts.com/lib/5/percent.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
