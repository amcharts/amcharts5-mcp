---
title: "Aggregating multiple data items into a single tooltip of the data items with same X/Y coordinates"
source: "https://docs.amcharts.com/embeds/v5/aggregating-multiple-data-items-into-a-single-tooltip-of-the/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/aggregating-multiple-data-items-into-a-single-tooltip-of-the-data-items-with-same-x-y"]
---

A demo from the docs page "Aggregating multiple data items into a single tooltip of the data items with same X/Y" (get_doc(path: "tutorials/aggregating-multiple-data-items-into-a-single-tooltip-of-the-data-items-with-same-x-y")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    wheelY: "zoomXY",
    pinchZoomX: true,
    pinchZoomY: true
  })
);

chart.get("colors").set("step", 2);

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var xAxis = chart.xAxes.push(
  am5xy.ValueAxis.new(root, {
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
    calculateAggregates: true,
    xAxis: xAxis,
    yAxis: yAxis,
    valueYField: "y",
    valueXField: "x",
    valueField: "value",
    tooltip: am5.Tooltip.new(root, {
      labelText: "x: {valueX}, y: {valueY}, value: {value}"
    })
  })
);

var tooltip = series.get("tooltip").adapters.add("labelText", function (text, target) {
  var targetDataItem = target.dataItem;
  if (targetDataItem) {
    var values = [];
    text = "X: {valueX}\nY: {valueY}";
    am5.array.each(series.dataItems, function (dataItem) {
      if (
        dataItem.get("valueX") == targetDataItem.get("valueX") &&
        dataItem.get("valueY") == targetDataItem.get("valueY")
      ) {
        values.push(dataItem.dataContext.title);
      }
    });
    text += "\nNames: " + values.join(", ");
  }
  return text;
});

// Add bullet
// https://docs.amcharts.com/v5/charts/xy-chart/series/#bullets
var circleTemplate = am5.Template.new({});
series.bullets.push(function () {
  var graphics = am5.Circle.new(
    root,
    {
      fill: series.get("fill"),
      fillOpacity: 0.5
    },
    circleTemplate
  );
  return am5.Bullet.new(root, {
    sprite: graphics
  });
});

// Add heat rule
// https://docs.amcharts.com/v5/concepts/settings/heat-rules/
series.set("heatRules", [
  {
    target: circleTemplate,
    min: 3,
    max: 35,
    dataField: "value",
    key: "radius"
  }
]);

series.strokes.template.set("strokeOpacity", 0);

// Add cursor
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
chart.set(
  "cursor",
  am5xy.XYCursor.new(root, {
    xAxis: xAxis,
    yAxis: yAxis,
    snapToSeries: [series]
  })
);

// Add scrollbars
// https://docs.amcharts.com/v5/charts/xy-chart/scrollbars/
chart.set(
  "scrollbarX",
  am5.Scrollbar.new(root, {
    orientation: "horizontal"
  })
);

chart.set(
  "scrollbarY",
  am5.Scrollbar.new(root, {
    orientation: "vertical"
  })
);

var data = [
  {
    y: 10,
    x: 14,
    value: 59,
    title: "First"
  },
  {
    y: 5,
    x: 3,
    value: 50,
    title: "Second"
  },
  {
    y: -10,
    x: 8,
    value: 19,
    title: "Third"
  },
  {
    y: -10,
    x: 8,
    value: 65,
    title: "Fourth"
  },
  {
    y: 13,
    x: 1,
    value: 92,
    title: "Fifth"
  },
  {
    y: 13,
    x: 1,
    value: 8,
    title: "Sixth"
  },
  {
    y: 1,
    x: 6,
    value: 35,
    title: "Seventh"
  }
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
