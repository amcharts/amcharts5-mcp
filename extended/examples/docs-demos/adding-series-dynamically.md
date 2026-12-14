---
title: "Adding series dynamically"
source: "https://docs.amcharts.com/embeds/v5/adding-series-dynamically/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/adding-xy-series-dynamically"]
---

A demo from the docs page "Adding XY series dynamically" (get_doc(path: "tutorials/adding-xy-series-dynamically")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

var data = [
  { date: new Date(2012, 1, 1).getTime(), value: 8 },
  { date: new Date(2012, 1, 2).getTime(), value: 10 },
  { date: new Date(2012, 1, 3).getTime(), value: 12 },
  { date: new Date(2012, 1, 4).getTime(), value: 14 },
  { date: new Date(2012, 1, 5).getTime(), value: 11 },
  { date: new Date(2012, 1, 6).getTime(), value: 6 },
  { date: new Date(2012, 1, 7).getTime(), value: 7 },
  { date: new Date(2012, 1, 8).getTime(), value: 9 },
  { date: new Date(2012, 1, 9).getTime(), value: 13 },
  { date: new Date(2012, 1, 10).getTime(), value: 15 },
  { date: new Date(2012, 1, 11).getTime(), value: 19 },
  { date: new Date(2012, 1, 12).getTime(), value: 21 },
  { date: new Date(2012, 1, 13).getTime(), value: 22 },
  { date: new Date(2012, 1, 14).getTime(), value: 20 },
  { date: new Date(2012, 1, 15).getTime(), value: 18 },
  { date: new Date(2012, 1, 16).getTime(), value: 14 },
  { date: new Date(2012, 1, 17).getTime(), value: 16 },
  { date: new Date(2012, 1, 18).getTime(), value: 18 },
  { date: new Date(2012, 1, 19).getTime(), value: 17 },
  { date: new Date(2012, 1, 20).getTime(), value: 15 },
  { date: new Date(2012, 1, 21).getTime(), value: 12 },
  { date: new Date(2012, 1, 22).getTime(), value: 10 },
  { date: new Date(2012, 1, 23).getTime(), value: 8 }
];

var data2 = [
  { date: new Date(2012, 1, 1).getTime(), value: 18 },
  { date: new Date(2012, 1, 2).getTime(), value: 11 },
  { date: new Date(2012, 1, 3).getTime(), value: 9 },
  { date: new Date(2012, 1, 4).getTime(), value: 9 },
  { date: new Date(2012, 1, 5).getTime(), value: 10 },
  { date: new Date(2012, 1, 6).getTime(), value: 16 },
  { date: new Date(2012, 1, 7).getTime(), value: 9 },
  { date: new Date(2012, 1, 8).getTime(), value: 11 },
  { date: new Date(2012, 1, 9).getTime(), value: 10 },
  { date: new Date(2012, 1, 10).getTime(), value: 5 },
  { date: new Date(2012, 1, 11).getTime(), value: 9 },
  { date: new Date(2012, 1, 12).getTime(), value: 16 },
  { date: new Date(2012, 1, 13).getTime(), value: 15 },
  { date: new Date(2012, 1, 14).getTime(), value: 8 },
  { date: new Date(2012, 1, 15).getTime(), value: 8 },
  { date: new Date(2012, 1, 16).getTime(), value: 12 },
  { date: new Date(2012, 1, 17).getTime(), value: 10 },
  { date: new Date(2012, 1, 18).getTime(), value: 21 },
  { date: new Date(2012, 1, 19).getTime(), value: 7 },
  { date: new Date(2012, 1, 20).getTime(), value: 5 },
  { date: new Date(2012, 1, 21).getTime(), value: 19 },
  { date: new Date(2012, 1, 22).getTime(), value: 19 },
  { date: new Date(2012, 1, 23).getTime(), value: 18 }
];

// Create chart
// https://docs.amcharts.com/v5/charts/xy-chart/
var chart = root.container.children.push(
  am5xy.XYChart.new(root, {
    panX: true,
    panY: true,
    wheelX: "panX",
    wheelY: "zoomX",
    layout: root.verticalLayout
  })
);

var easing = am5.ease.linear;

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var xAxis = chart.xAxes.push(
  am5xy.DateAxis.new(root, {
    maxDeviation: 0.1,
    groupData: false,
    baseInterval: {
      timeUnit: "day",
      count: 1
    },

    renderer: am5xy.AxisRendererX.new(root, {
      minGridDistance: 50
    }),

    tooltip: am5.Tooltip.new(root, {})
  })
);

var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    maxDeviation: 0.1,
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
var series = chart.series.push(
  am5xy.LineSeries.new(root, {
    name: "Series #1",
    minBulletDistance: 10,
    xAxis: xAxis,
    yAxis: yAxis,
    valueYField: "value",
    valueXField: "date",
    tooltip: am5.Tooltip.new(root, {
      pointerOrientation: "horizontal",
      labelText: "{valueY}"
    })
  })
);

series.data.setAll(data);

// Add cursor
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
var cursor = chart.set(
  "cursor",
  am5xy.XYCursor.new(root, {
    xAxis: xAxis
  })
);

cursor.lineY.set("visible", false);

// add scrollbar
chart.set(
  "scrollbarX",
  am5.Scrollbar.new(root, {
    orientation: "horizontal"
  })
);

// Add legend
// https://docs.amcharts.com/v5/charts/xy-chart/legend-xy-series/
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerX: am5.p50,
    x: am5.p50,
    layout: root.horizontalLayout
  })
);

legend.data.push(series);

// Make stuff animate on load
// https://docs.amcharts.com/v5/concepts/animations/
series.appear(1000, 100);
chart.appear(1000, 100);

function addSeries() {
  var series = chart.series.push(
    am5xy.LineSeries.new(root, {
      name: "Series #2",
      minBulletDistance: 10,
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: "value",
      valueXField: "date",
      tooltip: am5.Tooltip.new(root, {
        pointerOrientation: "horizontal",
        labelText: "{valueY}"
      })
    })
  );

  series.data.setAll(data2);

  legend.data.push(series);
}
```

## HTML

```html
<input type="button" value="add series" onclick="addSeries()" />
<div id="chartdiv"></div>
```

## CSS

```css
#chartdiv {
  width: 100%;
  height: 90vh;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/xy.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
