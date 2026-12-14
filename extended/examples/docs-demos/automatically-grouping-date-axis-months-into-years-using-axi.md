---
title: "Automatically grouping date axis months into years using axis ranges"
source: "https://docs.amcharts.com/embeds/v5/automatically-grouping-date-axis-months-into-years-using-axi/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/automatically-grouping-date-axis-months-into-years-using-axis-ranges"]
---

A demo from the docs page "Automatically grouping date axis months into years using axis ranges" (get_doc(path: "tutorials/automatically-grouping-date-axis-months-into-years-using-axis-ranges")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    panX: false,
    panY: false,
    wheelX: "panX",
    wheelY: "zoomX",
    paddingLeft: 0
  })
);

// Add cursor
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
var cursor = chart.set(
  "cursor",
  am5xy.XYCursor.new(root, {
    behavior: "zoomX"
  })
);

cursor.lineY.set("visible", false);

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
    maxDeviation: 0,
    groupData: true,
    baseInterval: {
      timeUnit: "day",
      count: 1
    },

    renderer: am5xy.AxisRendererX.new(root, {
      minGridDistance: 30
    }),

    tooltip: am5.Tooltip.new(root, {})
  })
);

xAxis.get("renderer").labels.template.setAll({
  multiLocation: 0.5
});

xAxis.get("periodChangeDateFormats")["month"] = "MMM";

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

// Add scrollbar
// https://docs.amcharts.com/v5/charts/xy-chart/scrollbars/
chart.set(
  "scrollbarX",
  am5.Scrollbar.new(root, {
    orientation: "horizontal"
  })
);

var data = generateDatas(900);
series.data.setAll(data);

// Add axis ranges for years
function createYears() {
  var min = new Date(xAxis.getPrivate("min"));
  var max = new Date(xAxis.getPrivate("max"));
  xAxis.axisRanges.clear();
  for (var year = min.getFullYear(); new Date(year, 0, 1) < max; year++) {
    createRange(new Date(year, 0, 1), new Date(year + 1, 0, 1));
  }
}

// Again whenever the axis' dates change
xAxis.onPrivateDebounced("min", createYears, 50);
xAxis.onPrivateDebounced("max", createYears, 50);

// Create axis ranges
function createRange(startDate, endDate) {
  var rangeDataItem = xAxis.makeDataItem({
    value: startDate.getTime(),
    endValue: endDate.getTime()
  });

  var range = xAxis.createAxisRange(rangeDataItem);

  range.get("label").setAll({
    fill: am5.color(0x000000),
    text: startDate.getFullYear() + "",
    location: 0.5,
    dy: 30,
    fontWeight: "bold"
  });

  range.get("grid").setAll({
    strokeOpacity: 1,
    location: 1
  });

  range.get("tick").setAll({
    visible: true,
    length: 60,
    location: 1
  });
}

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
