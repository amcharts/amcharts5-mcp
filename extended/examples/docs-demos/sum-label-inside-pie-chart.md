---
title: "Sum label inside Pie Chart"
source: "https://docs.amcharts.com/embeds/v5/sum-label-inside-pie-chart/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/adding-sum-labels-inside-donut-chart"]
---

A demo from the docs page "Adding sum labels inside Donut chart" (get_doc(path: "tutorials/adding-sum-labels-inside-donut-chart")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    layout: root.verticalLayout,
    innerRadius: am5.percent(80)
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

// Hide labels and ticks
series.labels.template.set("forceHidden", true);
series.ticks.template.set("forceHidden", true);

// Set data
series.data.setAll(data);

// Add label inside
var label = series.children.push(
  am5.Label.new(root, {
    text: "[fontSize: 20px; #999]TOTAL[/]\n{valueSum.formatNumber()}",
    textAlign: "center",
    centerX: am5.p50,
    centerY: am5.p50,
    fontSize: 40,
    fontWeight: "500",
    populateText: true,
    fill: am5.color(0x555555),
    oversizedBehavior: "fit"
  })
);

// Resize label to fit series
series.onPrivate("radius", function (radius) {
  label.set("maxWidth", radius * 1.5);
});

// Update the total when the data changes or a slice is hidden
series.onPrivate("valueSum", function () {
  label.text.markDirtyText();
});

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
