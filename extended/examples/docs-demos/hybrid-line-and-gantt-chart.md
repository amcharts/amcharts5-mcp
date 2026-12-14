---
title: "Hybrid line and Gantt chart"
source: "https://docs.amcharts.com/embeds/v5/hybrid-line-and-gantt-chart/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/hybrid-line-and-gantt-chart"]
---

A demo from the docs page "Hybrid line and Gantt chart" (get_doc(path: "tutorials/hybrid-line-and-gantt-chart")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
root.dateFormatter.setAll({
  dateFormat: "yyyy-MM-dd HH:mm",
  dateFields: ["valueX", "openValueX"]
});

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

// Add legend
// https://docs.amcharts.com/v5/charts/xy-chart/legend-xy-series/
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerX: am5.p50,
    x: am5.p50
  })
);

// Shared X axis
var xAxis = chart.xAxes.push(
  am5xy.DateAxis.new(root, {
    baseInterval: { timeUnit: "minute", count: 1 },
    renderer: am5xy.AxisRendererX.new(root, {})
  })
);

// Stack Y axes
chart.leftAxesContainer.set("layout", root.verticalLayout);

// Line chart part
var data1 = [
  {
    value: 120,
    date: "2018-01-01 08:00"
  },
  {
    value: 100,
    date: "2018-01-01 09:00"
  },
  {
    value: 68,
    date: "2018-01-01 10:00"
  },
  {
    value: 99,
    date: "2018-01-01 11:00"
  },
  {
    value: 172,
    date: "2018-01-01 12:00"
  },
  {
    value: 120,
    date: "2018-01-01 13:00"
  },
  {
    value: 99,
    date: "2018-01-01 14:00"
  },
  {
    value: 120,
    date: "2018-01-01 15:00"
  },
  {
    value: 100,
    date: "2018-01-01 16:00"
  },
  {
    value: 68,
    date: "2018-01-01 17:00"
  },
  {
    value: 99,
    date: "2018-01-01 18:00"
  },
  {
    value: 172,
    date: "2018-01-01 19:00"
  },
  {
    value: 120,
    date: "2018-01-01 20:00"
  },
  {
    value: 99,
    date: "2018-01-01 21:00"
  },
  {
    value: 120,
    date: "2018-01-01 22:00"
  },
  {
    value: 99,
    date: "2018-01-01 23:00"
  },
  {
    value: 120,
    date: "2018-01-02 00:00"
  }
];

var yAxis1 = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererY.new(root, { inversed: true }),
    x: am5.percent(100),
    centerX: am5.percent(100),
    paddingRight: 20,
    tooltip: am5.Tooltip.new(root, {
      themeTags: ["axis"],
      animationDuration: 200
    })
  })
);

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
var series1 = chart.series.push(
  am5xy.LineSeries.new(root, {
    xAxis: xAxis,
    yAxis: yAxis1,
    valueXField: "date",
    valueYField: "value"
  })
);

series1.data.processor = am5.DataProcessor.new(root, {
  dateFields: ["date"],
  dateFormat: "yyyy-MM-dd HH:mm"
});

series1.data.setAll(data1);

// Gantt chart part
var colors = chart.get("colors");

// Data
var data2 = [
  {
    category: "John",
    fromDate: "2018-01-01 08:00",
    toDate: "2018-01-01 10:00",
    columnSettings: {
      fill: am5.Color.brighten(colors.getIndex(0), 0)
    }
  },

  {
    category: "John",
    fromDate: "2018-01-01 12:00",
    toDate: "2018-01-01 15:00",
    columnSettings: {
      fill: am5.Color.brighten(colors.getIndex(0), 0.4)
    }
  },

  {
    category: "John",
    fromDate: "2018-01-01 15:30",
    toDate: "2018-01-01 21:30",
    columnSettings: {
      fill: am5.Color.brighten(colors.getIndex(0), 0.8)
    }
  },

  {
    category: "Jane",
    fromDate: "2018-01-01 09:00",
    toDate: "2018-01-01 12:00",
    columnSettings: {
      fill: am5.Color.brighten(colors.getIndex(2), 0)
    }
  },

  {
    category: "Jane",
    fromDate: "2018-01-01 13:00",
    toDate: "2018-01-01 17:00",
    columnSettings: {
      fill: am5.Color.brighten(colors.getIndex(2), 0.4)
    }
  },

  {
    category: "Peter",
    fromDate: "2018-01-01 11:00",
    toDate: "2018-01-01 16:00",
    columnSettings: {
      fill: am5.Color.brighten(colors.getIndex(4), 0)
    }
  },

  {
    category: "Peter",
    fromDate: "2018-01-01 16:00",
    toDate: "2018-01-01 19:00",
    columnSettings: {
      fill: am5.Color.brighten(colors.getIndex(4), 0.4)
    }
  },

  {
    category: "Katie",
    fromDate: "2018-01-01 16:00",
    toDate: "2018-01-01 20:00",
    columnSettings: {
      fill: am5.Color.brighten(colors.getIndex(6), 0)
    }
  },

  {
    category: "Katie",
    fromDate: "2018-01-01 20:30",
    toDate: "2018-01-02 00:00",
    columnSettings: {
      fill: am5.Color.brighten(colors.getIndex(6), 0.4)
    }
  },

  {
    category: "Michael",
    fromDate: "2018-01-01 13:00",
    toDate: "2018-01-02 00:00",
    columnSettings: {
      fill: am5.Color.brighten(colors.getIndex(8), 0)
    }
  }
];

var yAxis2 = chart.yAxes.push(
  am5xy.CategoryAxis.new(root, {
    categoryField: "category",
    renderer: am5xy.AxisRendererY.new(root, { inversed: true }),
    paddingRight: 20,
    marginTop: 50,
    x: am5.percent(100),
    centerX: am5.percent(100),
    tooltip: am5.Tooltip.new(root, {
      themeTags: ["axis"],
      animationDuration: 200
    })
  })
);

yAxis2.data.setAll([
  { category: "John" },
  { category: "Jane" },
  { category: "Peter" },
  { category: "Katie" },
  { category: "Michael" }
]);

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
var series2 = chart.series.push(
  am5xy.ColumnSeries.new(root, {
    xAxis: xAxis,
    yAxis: yAxis2,
    openValueXField: "fromDate",
    valueXField: "toDate",
    categoryYField: "category",
    sequencedInterpolation: true
  })
);

series2.columns.template.setAll({
  templateField: "columnSettings",
  strokeOpacity: 0,
  tooltipText: "{category}: {openValueX} - {valueX}"
});

series2.data.processor = am5.DataProcessor.new(root, {
  dateFields: ["fromDate", "toDate"],
  dateFormat: "yyyy-MM-dd HH:mm"
});

series2.data.setAll(data2);

// Add scrollbars
chart.set(
  "scrollbarX",
  am5.Scrollbar.new(root, {
    orientation: "horizontal"
  })
);

// Make stuff animate on load
// https://docs.amcharts.com/v5/concepts/animations/
series1.appear();
series2.appear();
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
