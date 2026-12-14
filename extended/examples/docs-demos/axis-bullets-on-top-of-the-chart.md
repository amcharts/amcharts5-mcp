---
title: "Axis bullets on top of the chart"
source: "https://docs.amcharts.com/embeds/v5/axis-bullets-on-top-of-the-chart/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/axis-bullets-on-top-of-the-chart"]
---

A demo from the docs page "Axis bullets on top of the chart" (get_doc(path: "tutorials/axis-bullets-on-top-of-the-chart")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
var cursor = chart.set(
  "cursor",
  am5xy.XYCursor.new(root, {
    behavior: "none"
  })
);

cursor.lineY.set("visible", false);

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
    maxDeviation: 0.2,
    baseInterval: {
      timeUnit: "day",
      count: 1
    },

    renderer: am5xy.AxisRendererX.new(root, {}),
    tooltip: am5.Tooltip.new(root, {})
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

// Make stuff animate on load
// https://docs.amcharts.com/v5/concepts/animations/
series.appear(1000);
chart.appear(1000, 100);

var date = new Date();
for (var i = 0; i < 1200; i = i + 100) {
  am5.time.add(date, "month", 3);
  var position = "top";
  if (Math.random() < 0.5) {
    position = "bottom";
  }
  addAxisBullet(date, position);
}

function addAxisBullet(date, position) {
  var range = xAxis.createAxisRange(
    xAxis.makeDataItem({
      value: date.getTime()
    })
  );

  range.get("grid").set("forceHidden", true);
  range.get("label").set("forceHidden", true);

  var sprite = am5.Graphics.new(root, {
    svgPath:
      "M 4.25 3 A 0.75 0.75 90 0 0 3.5 3.75 L 3.5 21.25 A 0.75 0.75 90 1 0 5 21.25 L 5 16.5 L 20.75 16.5 A 0.75 0.75 90 0 0 21.35 15.3 L 17.2 9.75 L 21.35 4.2 A 0.75 0.75 90 0 0 20.75 3 L 4.25 3 z",
    fill: am5.color(0x000000),
    centerY: am5.p100,
    centerX: 0,
    toggleKey: "active"
  });

  sprite.states.create("active", { fill: am5.color(0x00ff00) });

  sprite.events.on("click", function () {
    xAxis.axisRanges.each(function (range) {
      range.get("bullet").get("sprite").set("active", false);
    });
  });

  if (position == "top") {
    chart.plotContainer.children.push(sprite);
    sprite.set("fill", am5.color(0xff0000));
    sprite.set("rotation", 180);
  }

  range.set(
    "bullet",
    am5xy.AxisBullet.new(root, {
      sprite: sprite
    })
  );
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
