---
title: "Coloring pie labels and ticks by slice"
source: "https://docs.amcharts.com/embeds/v5/coloring-pie-labels-and-ticks-by-slice/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/coloring-pie-labels-and-ticks-by-slice"]
---

A demo from the docs page "Coloring pie labels and ticks by slice" (get_doc(path: "tutorials/coloring-pie-labels-and-ticks-by-slice")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    layout: root.verticalLayout
  })
);

// Define data
var data = [
  {
    country: "France",
    sales: 100000
  },
  {
    country: "Spain",
    sales: 160000
  },
  {
    country: "United Kingdom",
    sales: 80000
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

series.ticks.template.setAll({
  strokeWidth: 2,
  strokeOpacity: 1
});

series.ticks.template.adapters.add("stroke", function (stroke, target) {
  if (target.dataItem) {
    return target.dataItem.get("slice").get("fill");
  } else {
    return stroke;
  }
});

series.labels.template.setAll({
  fontSize: 20
});

series.labels.template.adapters.add("fill", function (fill, target) {
  if (target.dataItem) {
    return target.dataItem.get("slice").get("fill");
  } else {
    return fill;
  }
});

series.data.setAll(data);

// Add legend
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerX: am5.percent(50),
    x: am5.percent(50),
    layout: root.horizontalLayout
  })
);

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
