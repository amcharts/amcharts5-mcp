---
title: "Automatically adjusting PieChart legend width"
source: "https://docs.amcharts.com/embeds/v5/automatically-adjusting-piechart-legend-width/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/automatically-adjust-width-of-a-piechart-legend"]
---

A demo from the docs page "Automatically adjust width of a PieChart legend" (get_doc(path: "tutorials/automatically-adjust-width-of-a-piechart-legend")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Set themes
// https://docs.amcharts.com/v5/concepts/themes/
root.setThemes([am5themes_Animated.new(root)]);

// Create chart
// https://docs.amcharts.com/v5/charts/percent-charts/pie-chart/
var chart = root.container.children.push(
  am5percent.PieChart.new(root, {
    endAngle: 270,
    layout: root.horizontalLayout
  })
);

// Create series
// https://docs.amcharts.com/v5/charts/percent-charts/pie-chart/#series
var series = chart.series.push(
  am5percent.PieSeries.new(root, {
    valueField: "value",
    categoryField: "category",
    endAngle: 270
  })
);

series.labels.template.set("forceHidden", true);
series.ticks.template.set("forceHidden", true);

// Set data
// https://docs.amcharts.com/v5/charts/percent-charts/pie-chart/#setting-data
series.data.setAll([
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
  },
  {
    category: "Another 1",
    value: 5
  },
  {
    category: "Another 2",
    value: 5
  },
  {
    category: "Another 3",
    value: 5
  },
  {
    category: "Another 4",
    value: 5
  },
  {
    category: "Another 5",
    value: 5
  },
  {
    category: "Another 6",
    value: 5
  },
  {
    category: "Another 7",
    value: 5
  },
  {
    category: "Another 8",
    value: 5
  },
  {
    category: "Another 9",
    value: 5
  },
  {
    category: "Another 10",
    value: 5
  },
  {
    category: "Another 11",
    value: 5
  },
  {
    category: "Another 12",
    value: 5
  },
  {
    category: "Another 13",
    value: 5
  },
  {
    category: "Another 14",
    value: 5
  },
  {
    category: "Another 15",
    value: 5
  }
]);

series.appear(1000, 500);

// Add legend
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerX: am5.p100,
    x: am5.p100,
    layout: root.gridLayout
  })
);

chart.onPrivate("width", function (height) {
  legend.set("width", chart.width() - chart.height());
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
  height: 300px;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/percent.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
