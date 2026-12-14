---
title: "Pre-hiding slices with zero values"
source: "https://docs.amcharts.com/embeds/v5/pre-hiding-slices-with-zero-values/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/pre-hiding-pie-chart-slices"]
---

A demo from the docs page "Pre-hiding pie chart slices" (get_doc(path: "tutorials/pre-hiding-pie-chart-slices")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    country: "Lithuania",
    sales: 501.9
  },
  {
    country: "Czech Republic",
    sales: 0
  },
  {
    country: "Ireland",
    sales: 201.1
  },
  {
    country: "Germany",
    sales: 165.8
  },
  {
    country: "Australia",
    sales: 0
  },
  {
    country: "Austria",
    sales: 128.3
  },
  {
    country: "UK",
    sales: 99
  },
  {
    country: "Belgium",
    sales: 0
  },
  {
    country: "The Netherlands",
    sales: 50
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

series.events.on("datavalidated", function () {
  am5.array.each(series.dataItems, function (dataItem) {
    if (dataItem.get("value") == 0) {
      dataItem.hide();
    }
  });

  // Replace the items, as this runs after each data update
  legend.data.setAll(
    series.dataItems.filter(function (dataItem) {
      return dataItem.get("value") != 0;
    })
  );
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
