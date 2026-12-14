---
title: "Donut chart with sum in the middle"
source: "https://docs.amcharts.com/embeds/v5/donut-chart-with-sum-in-the-middle/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/sum-label-inside-a-donut-chart"]
---

A demo from the docs page "Sum label inside a donut chart" (get_doc(path: "tutorials/sum-label-inside-a-donut-chart")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    layout: root.horizontalLayout,
    radius: am5.percent(90),
    innerRadius: am5.percent(70)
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

series.labels.template.set("forceHidden", true);
series.ticks.template.set("forceHidden", true);

var label = series.children.push(
  am5.Label.new(root, {
    text: "${valueSum.formatNumber('#,###.')}",
    fontSize: 40,
    centerX: am5.percent(50),
    centerY: am5.percent(50),
    populateText: true,
    oversizedBehavior: "fit"
  })
);

series.onPrivate("width", function (width) {
  label.set("maxWidth", width * 0.7);
});

series.data.setAll(data);

series.onPrivate("valueSum", function () {
  label.text.markDirtyText();
});

// Add legend
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerY: am5.percent(50),
    y: am5.percent(50),
    layout: root.verticalLayout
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
