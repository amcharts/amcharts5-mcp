---
title: "auto-zooming chart when both axes are value axes"
source: "https://docs.amcharts.com/embeds/v5/auto-zooming-chart-when-both-axes-are-value-axes/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/auto-zooming-a-chart-with-a-value-axis-on-both-x-and-y"]
---

A demo from the docs page "Auto-zooming a chart with a value axis on both X and Y" (get_doc(path: "tutorials/auto-zooming-a-chart-with-a-value-axis-on-both-x-and-y")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

## JavaScript

```javascript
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
    maxTooltipDistance: 1000,
    pinchZoomX: true
  })
);

var date = new Date();
date.setHours(0, 0, 0, 0);
var value = 100;

function generateData() {
  value = Math.round(Math.random() * 10 - 4.2 + value);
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
  am5xy.ValueAxis.new(root, {
    maxDeviation: 0.2,
    strictMinMax: true,
    renderer: am5xy.AxisRendererX.new(root, {}),
    tooltip: am5.Tooltip.new(root, {})
  })
);

var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);

xAxis.on("start", function () {
  autoZooom();
});

xAxis.on("end", function () {
  autoZooom();
});

function autoZooom() {
  var start = xAxis.get("start", 0);
  var end = xAxis.get("end", 1);

  var min = Infinity;
  var max = -Infinity;

  chart.series.each(function (series) {
    if (series.get("visible", true)) {
      var startItem = xAxis.getSeriesItem(series, start);
      var endItem = xAxis.getSeriesItem(series, end);
      if (startItem && endItem) {
        var startIndex = series.dataItems.indexOf(startItem);
        var endIndex = series.dataItems.indexOf(endItem);

        for (var i = startIndex; i < endIndex; i++) {
          var valueY = series.dataItems[i].get("valueY", 0);
          if (valueY < min) {
            min = valueY;
          }
          if (valueY > max) {
            max = valueY;
          }
        }
      }
    }
  });

  var startPos = yAxis.valueToPosition(min);
  var endPos = yAxis.valueToPosition(max);

  //yAxis.set("start", startPos)
  //yAxis.set("end", endPos)
  yAxis.zoom(startPos, endPos);
}

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
for (var i = 0; i < 10; i++) {
  var series = chart.series.push(
    am5xy.LineSeries.new(root, {
      name: "Series " + i,
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: "value",
      valueXField: "date",
      legendValueText: "{valueY}",
      tooltip: am5.Tooltip.new(root, {
        pointerOrientation: "horizontal",
        labelText: "{valueY}"
      })
    })
  );

  date = new Date();
  date.setHours(0, 0, 0, 0);
  value = 0;

  var data = generateDatas(100);
  series.data.setAll(data);

  // Make stuff animate on load
  // https://docs.amcharts.com/v5/concepts/animations/
  series.appear();
}

// Add cursor
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
var cursor = chart.set(
  "cursor",
  am5xy.XYCursor.new(root, {
    behavior: "none"
  })
);

cursor.lineY.set("visible", false);

// Add scrollbar
// https://docs.amcharts.com/v5/charts/xy-chart/scrollbars/
chart.set(
  "scrollbarX",
  am5.Scrollbar.new(root, {
    orientation: "horizontal"
  })
);

// Add legend
// https://docs.amcharts.com/v5/charts/xy-chart/legend-xy-series/
var legend = chart.rightAxesContainer.children.push(
  am5.Legend.new(root, {
    width: 200,
    paddingLeft: 15,
    height: am5.percent(100)
  })
);

legend.itemContainers.template.events.on("click", function () {
  setTimeout(function () {
    autoZooom();
  }, 1000);
});

// It's is important to set legend data after all the events are set on template, otherwise events won't be copied
legend.data.setAll(chart.series.values);

// Make stuff animate on load
// https://docs.amcharts.com/v5/concepts/animations/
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
