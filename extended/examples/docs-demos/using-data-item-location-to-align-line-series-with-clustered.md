---
title: "Using data item location to align line series with clustered columns"
source: "https://docs.amcharts.com/embeds/v5/using-data-item-location-to-align-line-series-with-clustered/"
category: "docs-demos"
scraped: "2026-12-23"
docsPages: ["tutorials/using-data-item-location-to-align-line-series-with-clustered-columns"]
---

A demo from the docs page "Using data item location to align line series with clustered columns" (get_doc(path: "tutorials/using-data-item-location-to-align-line-series-with-clustered-columns")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
root.setThemes([am5themes_Animated.new(root), am5themes_Material.new(root)]);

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

var easing = am5.ease.linear;

// Add cursor
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
var cursor = chart.set("cursor", am5xy.XYCursor.new(root, {}));
cursor.lineY.set("visible", false);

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
      minGridDistance: 50,
      cellStartLocation: 0.2,
      cellEndLocation: 0.8
    }),

    tooltip: am5.Tooltip.new(root, {})
  })
);

var yAxis1 = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    min: 0,
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);

var yAxis2 = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    syncWithAxis: yAxis1,
    min: 0,
    renderer: am5xy.AxisRendererY.new(root, {
      opposite: true
    })
  })
);

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
function createLineSeries(data, location) {
  var series = chart.series.push(
    am5xy.LineSeries.new(root, {
      minBulletDistance: 10,
      xAxis: xAxis,
      yAxis: yAxis2,
      valueYField: "value",
      valueXField: "date",
      locationX: location,
      tooltip: am5.Tooltip.new(root, {
        pointerOrientation: "horizontal",
        labelText: "{valueY}"
      })
    })
  );

  series.strokes.template.setAll({
    strokeWidth: 3
  });

  series.data.setAll(data);

  series.bullets.push(function () {
    return am5.Bullet.new(root, {
      locationX: location,
      sprite: am5.Circle.new(root, {
        radius: 15,
        fill: series.get("fill"),
        stroke: root.interfaceColors.get("background"),
        strokeWidth: 3
      })
    });
  });

  series.appear(1000, 100);
}

function createColumnSeries(data) {
  var series = chart.series.push(
    am5xy.ColumnSeries.new(root, {
      xAxis: xAxis,
      yAxis: yAxis1,
      valueYField: "value",
      valueXField: "date",
      tooltip: am5.Tooltip.new(root, {
        pointerOrientation: "horizontal",
        labelText: "{valueY}"
      })
    })
  );

  series.data.setAll(data);
  series.appear(1000, 100);
}

createColumnSeries([
  { date: new Date(2012, 1, 1).getTime(), value: 350 },
  { date: new Date(2012, 1, 2).getTime(), value: 200 }
]);

createColumnSeries([
  { date: new Date(2012, 1, 1).getTime(), value: 250 },
  { date: new Date(2012, 1, 2).getTime(), value: 250 }
]);

createColumnSeries([
  { date: new Date(2012, 1, 1).getTime(), value: 280 },
  { date: new Date(2012, 1, 2).getTime(), value: 310 }
]);

createLineSeries(
  [
    { date: new Date(2012, 1, 1).getTime(), value: 18 },
    { date: new Date(2012, 1, 2).getTime(), value: 16 }
  ],
  0.3
);

createLineSeries(
  [
    { date: new Date(2012, 1, 1).getTime(), value: 25 },
    { date: new Date(2012, 1, 2).getTime(), value: 20 }
  ],
  0.5
);

createLineSeries(
  [
    { date: new Date(2012, 1, 1).getTime(), value: 27 },
    { date: new Date(2012, 1, 2).getTime(), value: 28 }
  ],
  0.7
);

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
  height: 98vh;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/xy.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
- https://cdn.amcharts.com/lib/5/themes/Material.js
