---
title: "Focusable pie slices with perfect outline"
source: "https://docs.amcharts.com/embeds/v5/focusable-pie-slices-with-perfect-outline/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/focusable-pie-slices-with-perfect-outline"]
---

A demo from the docs page "Focusable pie slices with perfect outline" (get_doc(path: "tutorials/focusable-pie-slices-with-perfect-outline")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

series.slices.template.states.create("focused", {
  stroke: am5.color(0x000000),
  strokeWidth: 3
});

series.slices.template.setAll({
  focusable: true
});

series.slices.template.events.on("focus", function (ev) {
  ev.target.states.apply("focused");
  ev.target.toFront();
});

series.slices.template.events.on("blur", function (ev) {
  ev.target.states.apply("default");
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

.am5-focus-container div[role="button"] {
  opacity: 0;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/percent.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
