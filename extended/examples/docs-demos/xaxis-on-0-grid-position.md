---
title: "XAxis on 0 grid position"
source: "https://docs.amcharts.com/embeds/v5/xaxis-on-0-grid-position/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/position-x-axis-on-zero-value"]
---

A demo from the docs page "Position X-axis on zero-value" (get_doc(path: "tutorials/position-x-axis-on-zero-value")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

var data = [];
var value = 1;

var names = [
  "Raina",
  "Demarcus",
  "Carlo",
  "Jacinda",
  "Richie",
  "Antony",
  "Amada",
  "Idalia",
  "Janella",
  "Marla",
  "Curtis",
  "Shellie",
  "Meggan",
  "Nathanael",
  "Jannette",
  "Tyrell",
  "Sheena",
  "Maranda",
  "Briana"
];

for (var i = 0; i < names.length; i++) {
  value = Math.random() * 10 - 5;
  data.push({
    category: names[i],
    value: value
  });
}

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
    panY: false,
    pinchZoomX: true
  })
);

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var xRenderer = am5xy.AxisRendererX.new(root, { minGridDistance: 70 });
xRenderer.labels.template.setAll({
  multiLocation: 0.5,
  location: 0.5,
  centerY: am5.p50,
  centerX: am5.p50,
  paddingTop: 10
});

xRenderer.grid.template.set("visible", false);
xRenderer.ticks.template.setAll({ visible: true, strokeOpacity: 0.5 });

var xAxis = chart.xAxes.push(
  am5xy.CategoryAxis.new(root, {
    categoryField: "category",
    tooltip: am5.Tooltip.new(root, {}),
    renderer: xRenderer
  })
);

xAxis.data.setAll(data);

var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererY.new(root, {}),
    tooltip: am5.Tooltip.new(root, {
      animationDuration: 0
    })
  })
);

var series = chart.series.push(
  am5xy.ColumnSeries.new(root, {
    xAxis: xAxis,
    yAxis: yAxis,
    valueYField: "value",
    categoryXField: "category",
    sequencedInterpolation: true,
    tooltip: am5.Tooltip.new(root, {
      pointerOrientation: "vertical",
      labelText: "{valueY}"
    })
  })
);

series.data.setAll(data);
series.appear();

// Make stuff animate on load
// https://docs.amcharts.com/v5/concepts/animations/
chart.appear(1000, 100);

// Add scrollbar
chart.set("scrollbarX", am5.Scrollbar.new(root, { orientation: "horizontal" }));

// Add cursor
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
var cursor = chart.set(
  "cursor",
  am5xy.XYCursor.new(root, {
    behavior: "none",
    xAxis: xAxis
  })
);

// Configure axis
xRenderer.labels.template.set("centerY", 0);
xRenderer.labels.template.set("paddingTop", 6);
xRenderer.set("strokeOpacity", 1);

// Set up events
yAxis.on("start", updateAxisPosition);
yAxis.on("end", updateAxisPosition);
chart.yAxesAndPlotContainer.events.on("positionchanged", updateAxisPosition);
chart.plotContainer.events.on("boundschanged", updateAxisPosition);

function updateAxisPosition() {
  var plotHeight = chart.plotContainer.height();
  var y = yAxis.get("renderer").positionToCoordinate(yAxis.valueToPosition(0)) - plotHeight;
  if (y > 0) {
    y = 0;
  }

  if (y < -plotHeight) {
    y = -plotHeight;
  }

  xAxis.set("y", y);
}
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
