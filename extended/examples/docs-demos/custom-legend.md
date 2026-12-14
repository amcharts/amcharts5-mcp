---
title: "Custom legend"
source: "https://docs.amcharts.com/embeds/v5/custom-legend/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/pie-chart-with-a-custom-legend"]
---

A demo from the docs page "Pie chart with a custom legend" (get_doc(path: "tutorials/pie-chart-with-a-custom-legend")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    country: "France",
    subtitle: "Bonjour",
    sales: 100000
  },
  {
    country: "Spain",
    subtitle: "Buenos dias",
    sales: 160000
  },
  {
    country: "United Kingdom",
    subtitle: "Hello there",
    sales: 80000
  }
];

// Create series
var series = chart.series.push(
  am5percent.PieSeries.new(root, {
    name: "Series",
    innerRadius: am5.percent(70),
    valueField: "sales",
    categoryField: "country",
    legendLabelText:
      "[{fill} bold fontSize: 20px]{value}[/]\n[bold fontSize: 16px]{category}[/]\n{subtitle}"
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
    layout: root.verticalLayout
  })
);

legend.markers.template.setAll({
  y: 3,
  centerY: am5.p0,
  marginRight: 10
});

legend.labels.template.setAll({
  y: 0,
  centerY: 0
});

legend.valueLabels.template.set("forceHidden", true);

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
