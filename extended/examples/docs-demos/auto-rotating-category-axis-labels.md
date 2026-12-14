---
title: "Auto-rotating category axis labels"
source: "https://docs.amcharts.com/embeds/v5/auto-rotating-category-axis-labels/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/handling-long-category-axis-labels"]
---

A demo from the docs page "Handling long category axis labels" (get_doc(path: "tutorials/handling-long-category-axis-labels")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    layout: root.verticalLayout
  })
);

var data = (chart.data = [
  {
    category: "First very long category label",
    value: 450
  },
  {
    category: "Another enormously long category label",
    value: 1200
  },
  {
    category: "Again, we're coming to you with a label",
    value: 1850
  },
  {
    category: "Yet another unlikely long category label",
    value: 850
  },
  {
    category: "Oh hi! I'm a long label. Nice to meet you.",
    value: 499
  },
  {
    category: "Unexpectedly short one",
    value: 871
  },
  {
    category: "That's it - I'm done with long labels",
    value: 512
  }
]);

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var xRenderer = am5xy.AxisRendererX.new(root, {
  minGridDistance: 30
});

var xAxis = chart.xAxes.push(
  am5xy.CategoryAxis.new(root, {
    categoryField: "category",
    renderer: xRenderer,
    tooltip: am5.Tooltip.new(root, {})
  })
);

// Enable label wrapping
xRenderer.labels.template.setAll({
  //oversizedBehavior: "truncate",
  textAlign: "center"
});

// Automatically rotate all labels if at least one of them
// does not fit into certain width
xAxis.onPrivate("cellWidth", function (cellWidth) {
  var rotated = false;
  xRenderer.labels.each(function (label) {
    if (label.width() > cellWidth) {
      rotated = true;
    }
  });

  if (rotated) {
    xRenderer.labels.template.setAll({
      rotation: -45,
      centerX: am5.p100
    });
  } else {
    xRenderer.labels.template.setAll({
      rotation: 0,
      centerX: am5.p50
    });
  }
});

xAxis.data.setAll(data);

var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
var series = chart.series.push(
  am5xy.ColumnSeries.new(root, {
    xAxis: xAxis,
    yAxis: yAxis,
    valueYField: "value",
    categoryXField: "category"
  })
);

series.columns.template.setAll({
  tooltipText: "{categoryX}: {valueY}",
  width: am5.percent(90),
  tooltipY: 0
});

series.data.setAll(data);

// Make stuff animate on load
// https://docs.amcharts.com/v5/concepts/animations/
chart.appear(1000, 100);
series.appear();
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
