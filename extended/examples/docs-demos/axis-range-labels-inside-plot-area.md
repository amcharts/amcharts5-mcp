---
title: "Axis range labels inside plot area"
source: "https://docs.amcharts.com/embeds/v5/axis-range-labels-inside-plot-area/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/aligning-axis-range-labels"]
---

A demo from the docs page "Aligning axis range labels" (get_doc(path: "tutorials/aligning-axis-range-labels")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Create root and chart
var root = am5.Root.new("chartdiv");

root.setThemes([am5themes_Animated.new(root)]);

var chart = root.container.children.push(
  am5xy.XYChart.new(root, {
    wheelY: "zoomX"
  })
);

// Define data
var data = [
  {
    date: new Date(2021, 0, 1).getTime(),
    value: 10000,
    value2: 220000
  },
  {
    date: new Date(2021, 0, 2).getTime(),
    value: 32000,
    value2: 300000
  },
  {
    date: new Date(2021, 0, 3).getTime(),
    value: 21600,
    value2: 120000
  },
  {
    date: new Date(2021, 0, 4).getTime(),
    value: 15000,
    value2: 190000
  },
  {
    date: new Date(2021, 0, 5).getTime(),
    value: 15600,
    value2: 190000
  },
  {
    date: new Date(2021, 0, 6).getTime(),
    value: 19900,
    value2: 120000
  },
  {
    date: new Date(2021, 0, 7).getTime(),
    value: 11400,
    value2: 300000
  },
  {
    date: new Date(2021, 0, 8).getTime(),
    value: 26900,
    value2: 290000
  },
  {
    date: new Date(2021, 0, 9).getTime(),
    value: 190,
    value2: 290000
  },
  {
    date: new Date(2021, 0, 10).getTime(),
    value: 38000,
    value2: 170000
  },
  {
    date: new Date(2021, 0, 11).getTime(),
    value: 25000,
    value2: 200000
  },
  {
    date: new Date(2021, 0, 12).getTime(),
    value: 11000,
    value2: 210000
  },
  {
    date: new Date(2021, 0, 13).getTime(),
    value: 18500,
    value2: 85000
  },
  {
    date: new Date(2021, 0, 14).getTime(),
    value: 10500,
    value2: 244000
  }
];

// Create Y-axis
var yAxis1 = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    extraTooltipPrecision: 1,
    renderer: am5xy.AxisRendererY.new(root, {
      minGridDistance: 30
    })
  })
);

var yAxis2 = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    extraTooltipPrecision: 1,
    renderer: am5xy.AxisRendererY.new(root, {
      minGridDistance: 30
    })
  })
);

var yAxis3 = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    extraTooltipPrecision: 1,
    renderer: am5xy.AxisRendererY.new(root, {
      opposite: true,
      minGridDistance: 30
    })
  })
);

// Create X-Axis
let xAxis = chart.xAxes.push(
  am5xy.DateAxis.new(root, {
    baseInterval: { timeUnit: "day", count: 1 },
    renderer: am5xy.AxisRendererX.new(root, {
      minGridDistance: 20,
      cellStartLocation: 0.2,
      cellEndLocation: 0.8
    })
  })
);

// Create series
function createSeries(name, field, yAxis) {
  var series = chart.series.push(
    am5xy.ColumnSeries.new(root, {
      name: name,
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: field,
      valueXField: "date",
      tooltip: am5.Tooltip.new(root, {}),
      clustered: true
    })
  );

  series.get("tooltip").label.set("text", "[bold]{name}[/]\n{valueX.formatDate()}: {valueY}");
  series.data.setAll(data);
}

createSeries("Series #1", "value", yAxis1);
createSeries("Series #2", "value2", yAxis2);
createSeries("Series #3", "value2", yAxis3);

// Create axis ranges
function createRange(value, color, yAxis) {
  var right = yAxis.get("renderer").get("opposite");

  var rangeDataItem = yAxis.makeDataItem({
    value: value
  });

  var range = yAxis.createAxisRange(rangeDataItem);

  var label = range.get("label");

  label.setAll({
    fill: am5.color(0xffffff),
    text: value,
    centerX: right ? am5.p100 : am5.p0,
    dx: right ? -15 : 15,
    background: am5.RoundedRectangle.new(root, {
      fill: color
    })
  });

  label.adapters.add("x", function (x, target) {
    return right ? am5.p100 : am5.p0;
  });

  chart.plotContainer.children.push(label);

  range.get("grid").setAll({
    visible: false
  });
}

createRange(17500, am5.color(0xff621f), yAxis1);
createRange(120000, am5.color(0x297373), yAxis2);
createRange(120000, am5.color(0x297373), yAxis3);

// Add cursor
chart.set(
  "cursor",
  am5xy.XYCursor.new(root, {
    behavior: "zoomX",
    xAxis: xAxis
  })
);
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
- https://cdn.amcharts.com/lib/5/radar.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
