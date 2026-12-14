---
title: "Using axis ranges to place labels at arbitrary values or dates"
source: "https://docs.amcharts.com/embeds/v5/using-axis-ranges-to-place-labels-at-arbitrary-values-or-dat/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/using-axis-ranges-to-place-labels-at-arbitrary-values-or-dates"]
---

A demo from the docs page "Using axis ranges to place labels at arbitrary values or dates" (get_doc(path: "tutorials/using-axis-ranges-to-place-labels-at-arbitrary-values-or-dates")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
  {
    date: new Date(2018, 0, 1).getTime(),
    value: 450,
    value2: 362,
    value3: 699
  },
  {
    date: new Date(2018, 0, 2).getTime(),
    value: 269,
    value2: 450,
    value3: 841
  },
  {
    date: new Date(2018, 0, 3).getTime(),
    value: 700,
    value2: 358,
    value3: 699
  },
  {
    date: new Date(2018, 0, 4).getTime(),
    value: 490,
    value2: 367,
    value3: 500
  },
  {
    date: new Date(2018, 0, 5).getTime(),
    value: 500,
    value2: 485,
    value3: 369
  },
  {
    date: new Date(2018, 0, 6).getTime(),
    value: 550,
    value2: 354,
    value3: 250
  },
  {
    date: new Date(2018, 0, 7).getTime(),
    value: 420,
    value2: 350,
    value3: 600
  }
];

// Create chart
// https://docs.amcharts.com/v5/charts/xy-chart/
var chart = root.container.children.push(
  am5xy.XYChart.new(root, {
    panX: true,
    panY: true,
    wheelX: "panX",
    wheelY: "zoomX",
    layout: root.verticalLayout,
    paddingRight: 50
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
    min: 0,
    max: 1000,
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);

// Disable built-in grid and labels
var rendererX = xAxis.get("renderer");
rendererX.grid.template.set("forceHidden", true);
rendererX.labels.template.set("forceHidden", true);

var rendererY = yAxis.get("renderer");
rendererY.grid.template.set("forceHidden", true);
rendererY.labels.template.set("forceHidden", true);

// Create custom grid
function createRange(value, axis, label) {
  var rangeDataItem = axis.makeDataItem({
    value: value
  });

  var range = axis.createAxisRange(rangeDataItem);

  range.get("label").setAll({
    forceHidden: false,
    text: label
  });

  range.get("grid").setAll({
    forceHidden: false,
    strokeOpacity: 0.2,
    location: 0.5
  });
}

createRange(0, yAxis, "0");
createRange(500, yAxis, "500");
createRange(1000, yAxis, "1000");

createRange(new Date(2018, 0, 1).getTime(), xAxis, "Jan 1st");
createRange(new Date(2018, 0, 8).getTime(), xAxis, "Jan 8th");

// Add legend
// https://docs.amcharts.com/v5/charts/xy-chart/legend-xy-series/
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerX: am5.p50,
    x: am5.p50
  })
);

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
function createSeries(field, name) {
  var series = chart.series.push(
    am5xy.LineSeries.new(root, {
      minBulletDistance: 10,
      xAxis: xAxis,
      yAxis: yAxis,
      name: name,
      valueYField: field,
      valueXField: "date",
      tooltip: am5.Tooltip.new(root, {
        pointerOrientation: "horizontal",
        labelText: "{valueY}"
      })
    })
  );

  series.strokes.template.setAll({
    strokeWidth: 2
  });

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

  series.data.setAll(data);
  legend.data.push(series);
  series.appear(1000, 100);
}

createSeries("value", "Series #1");
createSeries("value2", "Series #2");
createSeries("value3", "Series #3");

// Add cursor
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
var cursor = chart.set(
  "cursor",
  am5xy.XYCursor.new(root, {
    xAxis: xAxis
  })
);

cursor.lineY.set("visible", false);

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
