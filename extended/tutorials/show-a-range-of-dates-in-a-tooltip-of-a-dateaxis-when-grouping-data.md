---
title: "Show a range of dates in a tooltip of a DateAxis when grouping data"
source: "https://docs.amcharts.com/v5/tutorials/show-a-range-of-dates-in-a-tooltip-of-a-dateaxis-when-grouping-data/"
scraped: "2026-12-14"
---

This demo shows how we can show a data range of a grouped data items in a DateAxis tooltip.

## Code

TypeScript:

```ts
let xAxis = chart.xAxes.push(
  am5xy.DateAxis.new(root, {
    groupData: true,
    baseInterval: { timeUnit: "day", count: 1 },
    renderer: am5xy.AxisRendererX.new(root, {}),
    tooltip: am5.Tooltip.new(root, {})
  })
);

let xTooltip = xAxis.get("tooltip");

xTooltip.label.adapters.add("text", function(text, target) {
  let series = chart.series.getIndex(0);
  let dataItem = series.get("tooltipDataItem");
  if (dataItem) {
    let start = dataItem.get("valueX");
    let interval = xAxis.getPrivate("groupInterval");
    let end = am5.time.add(new Date(start), interval.timeUnit, interval.count).getTime() - 1;
    let text = root.dateFormatter.format(new Date(start), xAxis.get("tooltipDateFormats")["day"]);
    let endText = root.dateFormatter.format(new Date(end), xAxis.get("tooltipDateFormats")["day"]);
    if (text != endText) {
      text += " — " + endText;
    }
  }
  return text;
});
```

JavaScript:

```js
var xAxis = chart.xAxes.push(
  am5xy.DateAxis.new(root, {
    groupData: true,
    baseInterval: { timeUnit: "day", count: 1 },
    renderer: am5xy.AxisRendererX.new(root, {}),
    tooltip: am5.Tooltip.new(root, {})
  })
);

var xTooltip = xAxis.get("tooltip");

xTooltip.label.adapters.add("text", function(text, target) {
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
```

## Related info

* [Data item grouping](https://docs.amcharts.com/v5/charts/xy-chart/axes/date-axis/#dynamic-data-item-grouping)
* [Adapters](https://docs.amcharts.com/v5/concepts/settings/adapters/)
* [Date formatter](https://docs.amcharts.com/v5/concepts/formatters/formatting-dates/)

## Demo

Example: [Show a range of dates in a tooltip of a DateAxis when grouping data](https://docs.amcharts.com/embeds/v5/show-a-range-of-dates-in-a-tooltip-of-a-dateaxis-when-groupi/). Its code: get_example(path: "examples/docs-demos/show-a-range-of-dates-in-a-tooltip-of-a-dateaxis-when-groupi").
