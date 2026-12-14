---
title: "Auto-adjusting chart container height based on a number of data"
source: "https://docs.amcharts.com/embeds/v5/auto-adjusting-chart-container-height-based-on-a-number-of-d/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/auto-adjusting-chart-height-based-on-a-number-of-data-items"]
---

A demo from the docs page "Auto-adjusting chart height based on a number of data items" (get_doc(path: "tutorials/auto-adjusting-chart-height-based-on-a-number-of-data-items")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

var data = generateData();

// Create chart
// https://docs.amcharts.com/v5/charts/xy-chart/
var chart = root.container.children.push(
  am5xy.XYChart.new(root, {
    panX: false,
    panY: false,
    wheelX: "none",
    wheelY: "none",
    layout: root.verticalLayout
  })
);

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var yAxis = chart.yAxes.push(
  am5xy.CategoryAxis.new(root, {
    categoryField: "category",
    renderer: am5xy.AxisRendererY.new(root, {
      minGridDistance: 15
    })
  })
);

yAxis.data.setAll(data);

var xAxis = chart.xAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererX.new(root, {})
  })
);

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
var series = chart.series.push(
  am5xy.ColumnSeries.new(root, {
    yAxis: yAxis,
    xAxis: xAxis,
    valueXField: "value",
    categoryYField: "category"
  })
);

var cellSize = 30;
series.events.on("datavalidated", function (ev) {
  var series = ev.target;
  var chart = series.chart;
  var xAxis = chart.xAxes.getIndex(0);

  // Calculate how we need to adjust chart height
  var chartHeight =
    series.data.length * cellSize +
    xAxis.height() +
    chart.get("paddingTop", 0) +
    chart.get("paddingBottom", 0);

  // Set it on chart's container
  chart.root.dom.style.height = chartHeight + "px";
});

series.data.setAll(data);

// Make stuff animate on load
// https://docs.amcharts.com/v5/concepts/animations/
series.appear();
chart.appear(1000, 100);

function generateData() {
  var data = [];
  var count = Math.random() * 10;
  for (var i = 0; i < count; i++) {
    data.push({
      category: "Category #" + i,
      value: Math.round(Math.random() * 100)
    });
  }
  return data;
}

function updateData() {
  data = generateData();
  yAxis.data.setAll(data);
  series.data.setAll(data);
}
```

## HTML

```html
<input type="button" value="Update chart data" onclick="updateData()" />
<div id="chartdiv"></div>
```

## CSS

```css
#chartdiv {
  width: 100%;
  height: 98vh;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/xy.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
