---
title: "Stacking series with mismatched categories"
source: "https://docs.amcharts.com/embeds/v5/stacking-series-with-mismatched-categories/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/stacking-series-with-mismatched-categories-dates"]
---

A demo from the docs page "Stacking series with mismatched categories/dates" (get_doc(path: "tutorials/stacking-series-with-mismatched-categories-dates")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Add legend
// https://docs.amcharts.com/v5/charts/xy-chart/legend-xy-series/
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerX: am5.p50,
    x: am5.p50
  })
);

// Define data and merge it
var data1 = [
  {
    year: "2022",
    value: 2.6
  },
  {
    year: "2023",
    value: 2.8
  }
];

var data2 = [
  {
    year: "2021",
    value: 2.5
  },
  {
    year: "2022",
    value: 2.7
  },
  {
    year: "2023",
    value: 2.9
  }
];

var data3 = [
  {
    year: "2021",
    value: 2.1
  },
  {
    year: "2023",
    value: 2.4
  }
];

var combinedData = [];

mergeData(data1, "year", "value", "value1");
mergeData(data2, "year", "value", "value2");
mergeData(data3, "year", "value", "value3");

function mergeData(data, positionField, sourceValueField, targetValueField) {
  am5.array.each(data, function (item) {
    var found = false;
    am5.array.each(combinedData, function (item2) {
      if (item2[positionField] == item[positionField]) {
        found = true;
        item2[targetValueField] = item[sourceValueField];
      }
    });
    if (!found) {
      var newItem = {};
      newItem[positionField] = item[positionField];
      newItem[targetValueField] = item[sourceValueField];
      combinedData.push(newItem);
    }
  });

  combinedData.sort(function (a, b) {
    if (a[positionField] > b[positionField]) return 1;
    if (a[positionField] < b[positionField]) return -1;
    return 0;
  });
}

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var xAxis = chart.xAxes.push(
  am5xy.CategoryAxis.new(root, {
    categoryField: "year",
    renderer: am5xy.AxisRendererX.new(root, {
      cellStartLocation: 0.1,
      cellEndLocation: 0.9
    }),

    tooltip: am5.Tooltip.new(root, {})
  })
);

xAxis.data.setAll(combinedData);

var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    min: 0,
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
function makeSeries(name, valueField) {
  var series = chart.series.push(
    am5xy.ColumnSeries.new(root, {
      name: name,
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: valueField,
      categoryXField: "year",
      stacked: true
    })
  );

  series.columns.template.setAll({
    tooltipText: "{name}, {categoryX}:{valueY}",
    width: am5.percent(90),
    tooltipY: 0
  });

  series.bullets.push(function () {
    return am5.Bullet.new(root, {
      locationY: 0.5,
      sprite: am5.Label.new(root, {
        text: "{valueY}",
        fill: root.interfaceColors.get("alternativeText"),
        centerY: am5.p50,
        centerX: am5.p50,
        populateText: true
      })
    });
  });

  series.data.setAll(combinedData);
  series.appear();
  legend.data.push(series);
}

makeSeries("Europe", "value1");
makeSeries("North America", "value2");
makeSeries("Asia", "value3");

// Make stuff animate on load
// https://docs.amcharts.com/v5/concepts/animations/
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
  height: 98vh;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/xy.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
