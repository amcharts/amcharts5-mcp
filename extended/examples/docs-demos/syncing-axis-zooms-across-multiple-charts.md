---
title: "Syncing axis zooms across multiple charts"
source: "https://docs.amcharts.com/embeds/v5/syncing-axis-zooms-across-multiple-charts/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/syncing-axis-zooms-across-multiple-charts"]
---

A demo from the docs page "Syncing axis zooms across multiple charts" (get_doc(path: "tutorials/syncing-axis-zooms-across-multiple-charts")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

function createChart(div) {
  // Create root element
  // https://docs.amcharts.com/v5/getting-started/#root-element
  var root = am5.Root.new(div);

  // Set themes
  // https://docs.amcharts.com/v5/concepts/themes/
  root.setThemes([am5themes_Animated.new(root)]);

  var data = [
    { date: new Date(2012, 1, 1).getTime(), value: Math.round(Math.random() * 30) },
    { date: new Date(2012, 1, 2).getTime(), value: Math.round(Math.random() * 30) },
    { date: new Date(2012, 1, 3).getTime(), value: Math.round(Math.random() * 30) },
    { date: new Date(2012, 1, 4).getTime(), value: Math.round(Math.random() * 30) },
    { date: new Date(2012, 1, 5).getTime(), value: Math.round(Math.random() * 30) },
    { date: new Date(2012, 1, 6).getTime(), value: Math.round(Math.random() * 30) },
    { date: new Date(2012, 1, 7).getTime(), value: Math.round(Math.random() * 30) },
    { date: new Date(2012, 1, 8).getTime(), value: Math.round(Math.random() * 30) },
    { date: new Date(2012, 1, 9).getTime(), value: Math.round(Math.random() * 30) },
    { date: new Date(2012, 1, 10).getTime(), value: Math.round(Math.random() * 30) },
    { date: new Date(2012, 1, 11).getTime(), value: Math.round(Math.random() * 30) }
  ];

  // Create chart
  // https://docs.amcharts.com/v5/charts/xy-chart/
  var chart = root.container.children.push(
    am5xy.XYChart.new(root, {
      panX: true,
      panY: true,
      wheelX: "panX",
      wheelY: "zoomX"
    })
  );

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

  series.bullets.push(function () {
    return am5.Bullet.new(root, {
      sprite: am5.Circle.new(root, {
        radius: 5,
        fill: series.get("fill"),
        stroke: root.interfaceColors.get("background"),
        strokeWidth: 2
      })
    });
  });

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

  // Make stuff animate on load
  // https://docs.amcharts.com/v5/concepts/animations/
  series.appear(1000, 100);
  chart.appear(1000, 100);

  // Set up syncing
  xAxis.on("start", function () {
    syncAxes(chart);
  });
  xAxis.on("end", function () {
    syncAxes(chart);
  });

  return chart;
}

var chartsToSync = [];
chartsToSync.push(createChart("chartdiv1"));
chartsToSync.push(createChart("chartdiv2"));
chartsToSync.push(createChart("chartdiv3"));

am5.array.each(chartsToSync, function (sourceChart) {
  var syncCursors = [];
  am5.array.each(chartsToSync, function (targetChart) {
    if (targetChart !== sourceChart) {
      syncCursors.push(targetChart.get("cursor"));
    }
  });
  sourceChart.get("cursor").set("syncWith", syncCursors);
});

function syncAxes(targetChart) {
  var targetAxis = targetChart.xAxes.getIndex(0);
  if (targetAxis._skipSync != true) {
    var start = targetAxis.get("start");
    var end = targetAxis.get("end");
    am5.array.each(chartsToSync, function (chart) {
      if (chart != targetChart) {
        var axis = chart.xAxes.getIndex(0);
        axis._skipSync = true;
        axis.setAll({
          start: start,
          end: end
        });

        axis._skipSync = false;
      }
    });
  }
}
```

## HTML

```html
<div id="chartdiv1" class="chart"></div>
<div id="chartdiv2" class="chart"></div>
<div id="chartdiv3" class="chart"></div>
```

## CSS

```css
.chart {
  width: 100%;
  height: 250px;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/xy.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
