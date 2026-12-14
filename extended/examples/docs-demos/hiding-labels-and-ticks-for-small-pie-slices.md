---
title: "Hiding labels and ticks for small pie slices"
source: "https://docs.amcharts.com/embeds/v5/hiding-labels-and-ticks-for-small-pie-slices/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/hiding-labels-and-ticks-for-small-pie-slices"]
---

A demo from the docs page "Hiding labels and ticks for small pie slices" (get_doc(path: "tutorials/hiding-labels-and-ticks-for-small-pie-slices")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    endAngle: 270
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

series.labels.template.adapters.add("forceHidden", function(forceHidden, target) {
  var dataItem = target.dataItem;
  return dataItem && dataItem.get("valuePercentTotal") < 1 ? true : forceHidden;
});

series.ticks.template.adapters.add("forceHidden", function(forceHidden, target) {
  var dataItem = target.dataItem;
  return dataItem && dataItem.get("valuePercentTotal") < 1 ? true : forceHidden;
});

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
