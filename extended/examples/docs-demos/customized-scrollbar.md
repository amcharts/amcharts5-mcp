---
title: "Customized scrollbar"
source: "https://docs.amcharts.com/embeds/v5/customized-scrollbar/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/adding-start-and-end-labels-to-a-scrollbar","tutorials/customizing-scrollbar-grips","tutorials/start-end-labels-on-scrollbar-grips"]
---

A demo from the docs pages "Start/end labels on a scrollbar" (get_doc(path: "tutorials/adding-start-and-end-labels-to-a-scrollbar")), "Customizing scrollbar grips" (get_doc(path: "tutorials/customizing-scrollbar-grips")) and "Start/end labels on scrollbar grips" (get_doc(path: "tutorials/start-end-labels-on-scrollbar-grips")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

## JavaScript

```javascript
// Create root and chart
var root = am5.Root.new("chartdiv");

var theme = am5.Theme.new(root);

// hides button background
theme.ruleRaw("RoundedRectangle", ["background", "resize", "button"]).setAll({
  fillOpacity: 0,
  strokeOpacity: 0
});

// modify the icon
theme.ruleRaw("Graphics", ["resize", "button", "icon"]).setAll({
  strokeOpacity: 1,
  strokeWidth: 1,
  stroke: am5.color(0x3f48cc),
  fill: am5.color(0x3f48cc),
  draw: (display) => {
    display.arc(0, 0, 3, -90, 270);
    display.moveTo(0, 3);
    display.lineTo(0, 50);
  }
});

// add custom theme to root
root.setThemes([am5themes_Animated.new(root), theme]);

var chart = root.container.children.push(
  am5xy.XYChart.new(root, {
    panX: true,
    panY: true,
    wheelY: "zoomX",
    layout: root.verticalLayout,
    pinchZoomX: true
  })
);

// Create Y-axis
var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    maxDeviation: 1,
    renderer: am5xy.AxisRendererY.new(root, {
      pan: "zoom"
    })
  })
);

// Create X-Axis
var xAxis = chart.xAxes.push(
  am5xy.DateAxis.new(root, {
    groupData: true,
    maxDeviation: 0.5,
    baseInterval: { timeUnit: "minute", count: 1 },
    renderer: am5xy.AxisRendererX.new(root, {
      minGridDistance: 60,
      pan: "zoom",
      minorGridEnabled: true
    })
  })
);

// xAxis.get("dateFormats")["day"] = "MM/dd";
// xAxis.get("periodChangeDateFormats")["day"] = "MMMM";

// Generate random data
function generateChartData() {
  var chartData = [];
  // current date
  var firstDate = new Date();
  // now set 500 minutes back
  firstDate.setMinutes(firstDate.getDate() - 500, 0, 0);

  // and generate 500 data items
  var visits = 500;
  for (var i = 0; i < 500; i++) {
    var newDate = new Date(firstDate);
    // each time we add one minute
    newDate.setMinutes(newDate.getMinutes() + i);
    // some random number
    visits += Math.round((Math.random() < 0.5 ? 1 : -1) * Math.random() * 10);
    // add data item to the array
    chartData.push({
      date: newDate.getTime(),
      visits: visits
    });
  }
  return chartData;
}
var data = generateChartData();

// Create series
var series = chart.series.push(
  am5xy.LineSeries.new(root, {
    name: "Series",
    xAxis: xAxis,
    yAxis: yAxis,
    valueYField: "visits",
    valueXField: "date",
    tooltip: am5.Tooltip.new(root, {
      pointerOrientation: "horizontal",
      labelText: "[bold]{name}[/]\n{valueX.formatDate()}: {valueY}"
    })
  })
);

series.strokes.template.set("strokeWidth", 2);
series.fills.template.setAll({
  visible: true,
  fillOpacity: 0.4
});

series.data.setAll(data);

// Pre-zoom X axis to last hour
series.events.once("datavalidated", function (ev, target) {
  var lastDate = new Date(data[data.length - 1].date);
  var firstDate = new Date(lastDate.getTime() - 3600000);
  xAxis.zoomToDates(firstDate, lastDate);
});

// Add cursor
chart.set(
  "cursor",
  am5xy.XYCursor.new(root, {
    behavior: "none",
    xAxis: xAxis
  })
);

xAxis.set("tooltip", am5.Tooltip.new(root, {}));

yAxis.set("tooltip", am5.Tooltip.new(root, {}));

var scrollbarX = am5xy.XYChartScrollbar.new(root, {
  orientation: "horizontal",
  height: 50,
  opposite: true // below the plot
});

chart.set("scrollbarX", scrollbarX);

var sbxAxis = scrollbarX.chart.xAxes.push(
  am5xy.DateAxis.new(root, {
    baseInterval: { timeUnit: "minute", count: 1 },
    renderer: am5xy.AxisRendererX.new(root, {
      opposite: false,
      strokeOpacity: 0,
      minorGridEnabled: true,
      minGridDistance: 60
    })
  })
);

/// THIS IS THE PART THAT ADDS LABELS TO THE SCROLLBAR
var startRange = sbxAxis.axisRanges.push(sbxAxis.makeDataItem({}));
var startLabel = startRange.get("label");
startLabel.setAll({
  maxPosition: 1,
  minPosition: 0,
  opacity: 1,
  paddingLeft: 0,
  paddingRight: 0,
  centerX: am5.p100,
  centerY: 0,
  fill: am5.color(0x3f48cc)
});

scrollbarX.on("start", function (start) {
  updateRanges();
});

// adjust position if label is too close to the edge
startLabel.adapters.add("dx", function (dx) {
  if (startLabel.x() - startLabel.width() < 0) {
    return -startLabel.x() + startLabel.width();
  }

  return 0;
});

// all the same for end
var endRange = sbxAxis.axisRanges.push(sbxAxis.makeDataItem({}));
var endLabel = endRange.get("label");
endLabel.setAll({
  maxPosition: 1,
  minPosition: 0,
  centerY: 0,
  opacity: 1,
  paddingLeft: 0,
  paddingRight: 0,
  centerX: 0,
  fill: am5.color(0x3f48cc)
});

scrollbarX.on("end", function (end) {
  updateRanges();
});

// adjust position if label is too close to the edge
endLabel.adapters.add("dx", function (dx) {
  if (endLabel.x() + endLabel.width() > scrollbarX.width()) {
    return scrollbarX.width() - endLabel.x() - endLabel.width();
  }

  return 0;
});

function updateRanges() {
  var start = sbxAxis.positionToValue(scrollbarX.get("start"));
  var end = sbxAxis.positionToValue(scrollbarX.get("end"));

  if (!isNaN(start) && !isNaN(end)) {
    if (start > end) {
      [start, end] = [end, start];
    }

    endRange.set("value", end);
    endLabel.set("text", sbyAxis.getDateFormatter().format(new Date(end), "yyyy-MM-dd HH:mm"));

    startRange.set("value", start);
    startLabel.set("text", sbyAxis.getDateFormatter().format(new Date(start), "yyyy-MM-dd HH:mm"));
  }
}

// END OF LABELS

var sbyAxis = scrollbarX.chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);

var sbseries = scrollbarX.chart.series.push(
  am5xy.LineSeries.new(root, {
    xAxis: sbxAxis,
    yAxis: sbyAxis,
    valueYField: "visits",
    valueXField: "date"
  })
);

sbseries.data.setAll(data);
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
