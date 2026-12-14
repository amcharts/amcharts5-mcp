---
title: "Show a range of dates in a tooltip of a DateAxis when grouping data"
source: "https://docs.amcharts.com/embeds/v5/show-a-range-of-dates-in-a-tooltip-of-a-dateaxis-when-groupi/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/show-a-range-of-dates-in-a-tooltip-of-a-dateaxis-when-grouping-data"]
---

A demo from the docs page "Show a range of dates in a tooltip of a DateAxis when grouping data" (get_doc(path: "tutorials/show-a-range-of-dates-in-a-tooltip-of-a-dateaxis-when-grouping-data")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    panY: "none",
    wheelY: "zoomX",
    layout: root.verticalLayout
  })
);

// Create Y-axis
var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererY.new(root, {}),
    tooltip: am5.Tooltip.new(root, {})
  })
);

// Create X-Axis
var xAxis = chart.xAxes.push(
  am5xy.DateAxis.new(root, {
    groupData: true,
    baseInterval: { timeUnit: "day", count: 1 },
    renderer: am5xy.AxisRendererX.new(root, {}),
    tooltip: am5.Tooltip.new(root, {})
  })
);

var xTooltip = xAxis.get("tooltip");

xTooltip.label.adapters.add("text", function (text, target) {
  var series = chart.series.getIndex(0);
  var dataItem = series.get("tooltipDataItem");
  if (dataItem) {
    var start = dataItem.get("valueX");
    var interval = xAxis.getPrivate("groupInterval");
    var end = am5.time.add(new Date(start), interval.timeUnit, interval.count).getTime() - 1;
    var text = root.dateFormatter.format(new Date(start), xAxis.get("tooltipDateFormats")["day"]);
    var endText = root.dateFormatter.format(new Date(end), xAxis.get("tooltipDateFormats")["day"]);
    if (text != endText) {
      text += " — " + endText;
    }
  }
  return text;
});

xAxis.get("dateFormats")["day"] = "MM/dd";
xAxis.get("periodChangeDateFormats")["day"] = "MMMM";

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
var data = generateDatas(50000);

// Create series
function createSeries(name, field) {
  var series = chart.series.push(
    am5xy.LineSeries.new(root, {
      name: name,
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: field,
      valueXField: "date",
      tooltip: am5.Tooltip.new(root, {})
    })
  );

  series.strokes.template.set("strokeWidth", 2);

  series.get("tooltip").label.set("text", "[bold]{name}[/]\n{valueX.formatDate()}: {valueY}");
  series.data.setAll(data);
}

createSeries("Series", "value");

// Add cursor
chart.set(
  "cursor",
  am5xy.XYCursor.new(root, {
    behavior: "zoomXY",
    xAxis: xAxis
  })
);

chart.set(
  "scrollbarX",
  am5.Scrollbar.new(root, {
    orientation: "horizontal"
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
- https://cdn.amcharts.com/lib/5/themes/Animated.js
