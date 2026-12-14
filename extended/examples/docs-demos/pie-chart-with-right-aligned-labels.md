---
title: "Pie chart with right-aligned labels"
source: "https://docs.amcharts.com/embeds/v5/pie-chart-with-right-aligned-labels/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/pie-chart-with-right-aligned-labels"]
---

A demo from the docs page "Pie chart with right-aligned labels" (get_doc(path: "tutorials/pie-chart-with-right-aligned-labels")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    category: "Lithuania",
    value: 501.9
  },
  {
    category: "Czechia",
    value: 301.9
  },
  {
    category: "Ireland",
    value: 201.1
  },
  {
    category: "Germany",
    value: 165.8
  },
  {
    category: "Australia",
    value: 139.9
  },
  {
    category: "Austria",
    value: 128.3
  },
  {
    category: "UK",
    value: 99
  }
];

// Create series
var series = chart.series.push(
  am5percent.PieSeries.new(root, {
    name: "Series",
    valueField: "value",
    categoryField: "category"
  })
);

series.labels.template.set("forceHidden", true);
series.ticks.template.set("forceHidden", true);

series.data.setAll(data);

// Add legend
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerY: am5.percent(50),
    y: am5.percent(50),
    //width: 250,
    //y: am5.p0,
    layout: root.verticalLayout
  })
);

legend.labels.template.setAll({
  width: 100,
  textAlign: "right"
});

legend.valueLabels.template.setAll({
  width: 70,
  textAlign: "right"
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
