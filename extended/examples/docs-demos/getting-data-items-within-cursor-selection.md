---
title: "Getting data items within cursor selection"
source: "https://docs.amcharts.com/embeds/v5/getting-data-items-within-cursor-selection/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/getting-data-items-within-cursor-selection"]
---

A demo from the docs page "Getting data items within cursor selection" (get_doc(path: "tutorials/getting-data-items-within-cursor-selection")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

root.dateFormatter.setAll({
  dateFormat: "yyyy-MM-dd",
  dateFields: ["valueX"]
});

// Create chart
// https://docs.amcharts.com/v5/charts/xy-chart/
var chart = root.container.children.push(
  am5xy.XYChart.new(root, {
    panX: false,
    panY: false,
    wheelY: "zoomXY",
    pinchZoomX: true,
    pinchZoomY: true
  })
);

chart.get("colors").set("step", 2);

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var xAxis = chart.xAxes.push(
  am5xy.DateAxis.new(root, {
    baseInterval: { timeUnit: "day", count: 1 },
    renderer: am5xy.AxisRendererX.new(root, { minGridDistance: 50 }),
    tooltip: am5.Tooltip.new(root, {})
  })
);

var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererY.new(root, {}),
    tooltip: am5.Tooltip.new(root, {})
  })
);

// Create series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
var series = chart.series.push(
  am5xy.LineSeries.new(root, {
    xAxis: xAxis,
    yAxis: yAxis,
    valueYField: "ay",
    valueXField: "date"
  })
);

// Hide strokes
series.strokes.template.set("forceHidden", true);

// Add bullet
// https://docs.amcharts.com/v5/charts/xy-chart/series/#bullets
series.bullets.push(function (root) {
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      fill: series.get("fill")
    })
  });
});

// Add cursor
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
var cursor = chart.set(
  "cursor",
  am5xy.XYCursor.new(root, {
    behavior: "selectXY"
  })
);

cursor.events.on("selectended", function (ev) {
  // Get actors
  var cursor = ev.target;

  // Get selection boundaries
  var x1 = xAxis.positionToDate(xAxis.toAxisPosition(cursor.getPrivate("downPositionX"))).getTime();
  var x2 = xAxis.positionToDate(xAxis.toAxisPosition(cursor.getPrivate("positionX"))).getTime();
  var y1 = yAxis.positionToValue(yAxis.toAxisPosition(cursor.getPrivate("downPositionY")));
  var y2 = yAxis.positionToValue(yAxis.toAxisPosition(cursor.getPrivate("positionY")));

  // Account for centering of bullets on a DateAxis
  var baseInterval = xAxis.getPrivate("baseInterval");
  var baseDuration =
    am5.time.getDuration(baseInterval.timeUnit, baseInterval.count) * series.get("locationX");
  x1 -= baseDuration;
  x2 -= baseDuration;

  // Assemble bounds
  var bounds = {
    left: x1 > x2 ? x2 : x1,
    right: x1 > x2 ? x1 : x2,
    top: y1 < y2 ? y1 : y2,
    bottom: y1 < y2 ? y2 : y1
  };

  // Filter data items within boundaries
  var results = [];
  am5.array.each(series.dataItems, function (dataItem) {
    var x = dataItem.get("valueX");
    var y = dataItem.get("valueY");
    if (am5.math.inBounds({ x: x, y: y }, bounds)) {
      results.push(dataItem);
    }
  });

  // Results
  console.log(results);
});

var data = [
  { date: new Date(2015, 1, 1).getTime(), ay: 6.5 },
  { date: new Date(2015, 1, 2).getTime(), ay: 12.3 },
  { date: new Date(2015, 1, 3).getTime(), ay: 12.3 },
  { date: new Date(2015, 1, 4).getTime(), ay: 2.8 },
  { date: new Date(2015, 1, 5).getTime(), ay: 3.5 },
  { date: new Date(2015, 1, 6).getTime(), ay: 5.1 },
  { date: new Date(2015, 1, 7).getTime(), ay: 6.7 },
  { date: new Date(2015, 1, 8).getTime(), ay: 8 },
  { date: new Date(2015, 1, 9).getTime(), ay: 8.9 },
  { date: new Date(2015, 1, 10).getTime(), ay: 9.7 },
  { date: new Date(2015, 1, 11).getTime(), ay: 10.4 },
  { date: new Date(2015, 1, 12).getTime(), ay: 1.7 }
];

series.data.setAll(data);

// Make stuff animate on load
// https://docs.amcharts.com/v5/concepts/animations/
series.appear(1000);
chart.appear(1000, 100);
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
- https://cdn.amcharts.com/lib/5/xy.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
