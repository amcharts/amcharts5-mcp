---
title: "Line Chart with Range Selector"
source: "https://docs.amcharts.com/embeds/v5/line-chart-with-range-selector/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/range-selector-with-draggable-axis-range"]
---

A demo from the docs page "Range selector with draggable axis range" (get_doc(path: "tutorials/range-selector-with-draggable-axis-range")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
// https://docs.amcharts.com/v5/charts/xy-chart/
var chart = root.container.children.push(
  am5xy.XYChart.new(root, {
    panX: true,
    panY: true,
    wheelX: "panX",
    wheelY: "zoomX",
    pinchZoomX: true
  })
);

// Add cursor
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
var cursor = chart.set("cursor", am5xy.XYCursor.new(root, {}));
cursor.lineX.set("forceHidden", true);
cursor.lineY.set("forceHidden", true);

// Generate random data
var date = new Date();
date.setHours(0, 0, 0, 0);
var value = 100;

function generateData() {
  value = Math.round(Math.random() * 10 - 5 + value);
  am5.time.add(date, "day", 1);
  return {
    date: date.getTime(),
    value: value
  };
}

function generateDatas(count) {
  var data = [];
  for (var i = 0; i < count; ++i) {
    data.push(generateData());
  }
  return data;
}

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var xAxis = chart.xAxes.push(
  am5xy.DateAxis.new(root, {
    baseInterval: {
      timeUnit: "day",
      count: 1
    },

    renderer: am5xy.AxisRendererX.new(root, {})
  })
);

var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
var series = chart.series.push(
  am5xy.LineSeries.new(root, {
    name: "Series",
    xAxis: xAxis,
    yAxis: yAxis,
    valueYField: "value",
    valueXField: "date",
    tooltip: am5.Tooltip.new(root, {
      labelText: "{valueY}"
    })
  })
);

series.fills.template.setAll({
  fillOpacity: 0.2,
  visible: true
});

// Add scrollbar
// https://docs.amcharts.com/v5/charts/xy-chart/scrollbars/
chart.set(
  "scrollbarX",
  am5.Scrollbar.new(root, {
    orientation: "horizontal"
  })
);

// Set data
var data = generateDatas(1200);
series.data.setAll(data);

var rangeDate = new Date();
am5.time.add(rangeDate, "day", Math.round(series.dataItems.length / 2));
var rangeTime1 = rangeDate.getTime() - am5.time.getDuration("day") * 20;
var rangeTime2 = rangeDate.getTime() + am5.time.getDuration("day") * 20;

var color = root.interfaceColors.get("primaryButton");

// add axis range 1
var range1 = xAxis.createAxisRange(xAxis.makeDataItem({}));

range1.set("value", rangeTime1);
range1.set("endValue", rangeTime2);

range1.get("grid").setAll({
  strokeOpacity: 1,
  stroke: color
});

var axisFill = range1.get("axisFill");
axisFill.setAll({
  fillOpacity: 0.15,
  fill: color,
  visible: true,
  draggable: true
});

// restrict from being dragged vertically
axisFill.adapters.add("y", function () {
  return 0;
});

axisFill.events.on("dragstop", function () {
  var dx = axisFill.x();
  var x = resizeButton1.x() + dx;
  var position = xAxis.toAxisPosition(x / chart.plotContainer.width());
  var endPosition = xAxis.toAxisPosition((x + axisFill.width()) / chart.plotContainer.width());

  var value = xAxis.positionToValue(position);
  var endValue = xAxis.positionToValue(endPosition);

  console.log("selected range", new Date(value), new Date(endValue));

  range1.set("value", value);
  range1.set("endValue", endValue);
  range2.set("value", endValue);

  axisFill.set("x", 0);
});

var resizeButton1 = am5.Button.new(root, {
  themeTags: ["resize", "horizontal"],
  icon: am5.Graphics.new(root, {
    themeTags: ["icon"]
  })
});

// restrict from being dragged vertically
resizeButton1.adapters.add("y", function () {
  return 0;
});

// restrict from being dragged outside of plot
resizeButton1.adapters.add("x", function (x) {
  return Math.max(0, Math.min(chart.plotContainer.width(), x));
});

// change range when x changes
resizeButton1.events.on("dragged", function () {
  var x = resizeButton1.x();
  var position = xAxis.toAxisPosition(x / chart.plotContainer.width());

  var value = xAxis.positionToValue(position);

  range1.set("value", value);

  console.log("selected from", new Date(value));
});

// set bullet for the range
range1.set(
  "bullet",
  am5xy.AxisBullet.new(root, {
    location: 0,
    sprite: resizeButton1
  })
);

// add axis range 2
var range2 = xAxis.createAxisRange(xAxis.makeDataItem({}));

range2.set("value", rangeTime2);
range2.get("grid").setAll({
  strokeOpacity: 1,
  stroke: color
});

var resizeButton2 = am5.Button.new(root, {
  themeTags: ["resize", "horizontal"],
  icon: am5.Graphics.new(root, {
    themeTags: ["icon"]
  })
});

// restrict from being dragged vertically
resizeButton2.adapters.add("y", function () {
  return 0;
});

// restrict from being dragged outside of plot
resizeButton2.adapters.add("x", function (x) {
  return Math.max(0, Math.min(chart.plotContainer.width(), x));
});

// change range when x changes
resizeButton2.events.on("dragged", function () {
  var x = resizeButton2.x();
  var position = xAxis.toAxisPosition(x / chart.plotContainer.width());

  var value = xAxis.positionToValue(position);

  range2.set("value", value);

  range1.set("endValue", value);

  console.log("selected to", new Date(value));
});

// set bullet for the range
range2.set(
  "bullet",
  am5xy.AxisBullet.new(root, {
    sprite: resizeButton2
  })
);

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
