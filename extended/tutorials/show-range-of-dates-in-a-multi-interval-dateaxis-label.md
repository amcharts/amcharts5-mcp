---
title: "Show range of dates in a multi-interval DateAxis label"
source: "https://docs.amcharts.com/v5/tutorials/show-range-of-dates-in-a-multi-interval-dateaxis-label/"
scraped: "2026-12-14"
---

> This demo shows how we can make a DateAxis automatically show a range of dates if its cell spans multiple periods, using an adapter.

This demo shows how we can make a [DateAxis](https://docs.amcharts.com/v5/charts/xy-chart/axes/date-axis/) automatically show a range of dates if its cell spans multiple periods, using an [adapter](https://docs.amcharts.com/v5/concepts/settings/adapters/).

## Code

TypeScript:

```ts
xAxis.get("renderer").labels.template.adapters.add("text", function(text, target) {
  if (target.dataItem) {
    let interval = xAxis.getPrivate("gridInterval");
    if (interval.count > 1) {
      // Label covers more than one period
      let date = new Date(target.dataItem.get("value"));
      let formats = xAxis.get("dateFormats");
      let format = formats[interval.timeUnit]
      let text = root.dateFormatter.format(date, format);
      text += " - " + root.dateFormatter.format(am5.time.add(date, interval.timeUnit, interval.count - 1), format);
      return text;
    }
  }
  return text;
});
```

JavaScript:

```js
xAxis.get("renderer").labels.template.adapters.add("text", function(text, target) {
  if (target.dataItem) {
    var interval = xAxis.getPrivate("gridInterval");
    if (interval.count > 1) {
      // Label covers more than one period
      var date = new Date(target.dataItem.get("value"));
      var formats = xAxis.get("dateFormats");
      var format = formats[interval.timeUnit]
      var text = root.dateFormatter.format(date, format);
      text += " - " + root.dateFormatter.format(am5.time.add(date, interval.timeUnit, interval.count - 1), format);
      return text;
    }
  }
  return text;
});
```

## Example

Example: [Show range of dates in a multi-interval DateAxis label](https://docs.amcharts.com/embeds/v5/show-range-of-dates-in-a-multi-interval-dateaxis-label/). Its code: get_example(path: "examples/docs-demos/show-range-of-dates-in-a-multi-interval-dateaxis-label").
