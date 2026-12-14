---
title: "Gantt chart with columns that span multiple categories"
source: "https://docs.amcharts.com/embeds/v5/gantt-chart-with-columns-that-span-multiple-categories/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/gantt-chart-with-columns-that-span-multiple-categories"]
---

A demo from the docs page "Gantt chart with columns that span multiple categories" (get_doc(path: "tutorials/gantt-chart-with-columns-that-span-multiple-categories")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
  dateFormat: "yyyy-MM-dd",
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

var colors = chart.get("colors");

// Data
var data = [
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
    category: "Melania",
    fromDate: "2018-01-01 16:00",
    toDate: "2018-01-01 20:00",
    columnSettings: {
      fill: am5.Color.brighten(colors.getIndex(6), 0)
    }
  },

  {
    category: "Melania",
    fromDate: "2018-01-01 20:30",
    toDate: "2018-01-02 00:00",
    columnSettings: {
      fill: am5.Color.brighten(colors.getIndex(6), 0.4)
    }
  },

  {
    category: "Donald",
    fromDate: "2018-01-01 13:00",
    toDate: "2018-01-02 00:00",
    columnSettings: {
      fill: am5.Color.brighten(colors.getIndex(8), 0)
    }
  }
];

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var yAxis = chart.yAxes.push(
  am5xy.CategoryAxis.new(root, {
    categoryField: "category",
    renderer: am5xy.AxisRendererY.new(root, {
      inversed: true,
      cellStartLocation: 0.2,
      cellEndLocation: 0.8
    }),

    tooltip: am5.Tooltip.new(root, {
      themeTags: ["axis"],
      animationDuration: 200
    })
  })
);

yAxis.data.setAll([
  { category: "John" },
  { category: "Jane" },
  { category: "Peter" },
  { category: "Melania" },
  { category: "Donald" }
]);

var xAxis = chart.xAxes.push(
  am5xy.DateAxis.new(root, {
    baseInterval: { timeUnit: "minute", count: 1 },
    renderer: am5xy.AxisRendererX.new(root, {})
  })
);

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
var series = chart.series.push(
  am5xy.ColumnSeries.new(root, {
    xAxis: xAxis,
    yAxis: yAxis,
    openValueXField: "fromDate",
    valueXField: "toDate",
    categoryYField: "category",
    sequencedInterpolation: true
  })
);

series.columns.template.setAll({
  height: am5.p100,
  templateField: "columnSettings",
  strokeOpacity: 0,
  tooltipText:
    "{category}: {openValueX.formatDate('yyyy-MM-dd HH:mm')} - {valueX.formatDate('yyyy-MM-dd HH:mm')}"
});

series.data.processor = am5.DataProcessor.new(root, {
  dateFields: ["fromDate", "toDate"],
  dateFormat: "yyyy-MM-dd HH:mm"
});

series.data.setAll(data);

// Add scrollbars
chart.set(
  "scrollbarX",
  am5.Scrollbar.new(root, {
    orientation: "horizontal"
  })
);

// Make stuff animate on load
// https://docs.amcharts.com/v5/concepts/animations/
series.appear();
chart.appear(1000, 100);

function createFill(category, date, openDate, color, span) {
  var fillAxis = chart.yAxes.push(
    am5xy.CategoryAxis.new(root, {
      categoryField: "category",
      renderer: am5xy.AxisRendererY.new(root, {
        inversed: true,
        cellStartLocation: yAxis.get("renderer").get("cellStartLocation", 0),
        cellEndLocation: span - yAxis.get("renderer").get("cellStartLocation", 0)
      })
    })
  );

  fillAxis.get("renderer").labels.template.set("forceHidden", true);

  fillAxis.data.setAll(yAxis.data.values);

  var series = chart.series.push(
    am5xy.ColumnSeries.new(root, {
      xAxis: xAxis,
      yAxis: fillAxis,
      openValueXField: "fromDate",
      valueXField: "toDate",
      categoryYField: "category",
      sequencedInterpolation: true,
      clustered: false,
      fill: color,
      stroke: color
    })
  );

  series.columns.template.setAll({
    height: am5.p100,
    templateField: "columnSettings",
    strokeOpacity: 0,
    fillOpacity: 0.5,
    tooltipText:
      "{category}: {openValueX.formatDate('yyyy-MM-dd HH:mm')} - {valueX.formatDate('yyyy-MM-dd HH:mm')}"
  });

  series.data.processor = am5.DataProcessor.new(root, {
    dateFields: ["fromDate", "toDate"],
    dateFormat: "yyyy-MM-dd HH:mm"
  });

  series.data.setAll([
    {
      fromDate: openDate,
      toDate: date,
      category: category
    }
  ]);
}

createFill("John", "2018-01-01 13:30", "2018-01-01 18:30", am5.color(0xff0000), 2);
createFill("Peter", "2018-01-01 10:00", "2018-01-01 16:30", am5.color(0x00ff00), 3);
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
