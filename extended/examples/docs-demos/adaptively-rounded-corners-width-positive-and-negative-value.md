---
title: "Adaptively-rounded corners width positive and negative values"
source: "https://docs.amcharts.com/embeds/v5/adaptively-rounded-corners-width-positive-and-negative-value/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/adaptively-rounded-corners-on-mixed-column-stacks"]
---

A demo from the docs page "Adaptively-rounded corners on mixed column stacks" (get_doc(path: "tutorials/adaptively-rounded-corners-on-mixed-column-stacks")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

var data = [
  {
    year: "2021",
    europe: 5,
    namerica: 9,
    asia: 21
  },
  {
    year: "2022",
    europe: 6,
    namerica: -6,
    asia: 22
  },
  {
    year: "2023",
    europe: 8,
    namerica: -9,
    asia: -2
  },
  {
    year: "2024",
    europe: -8,
    namerica: -4,
    asia: -6
  }
];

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

xAxis.data.setAll(data);

var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    calculateTotals: true,
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
function makeSeries(name, fieldName, position) {
  var series = chart.series.push(
    am5xy.ColumnSeries.new(root, {
      name: name,
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: fieldName,
      categoryXField: "year",
      stacked: true
    })
  );

  series.columns.template.setAll({
    tooltipText: "{name}, {categoryX}:{valueY}",
    width: am5.p100,
    tooltipY: 0,
    cornerRadiusTL: 0,
    cornerRadiusTR: 0,
    cornerRadiusBL: 0,
    cornerRadiusBR: 0
  });

  // Handle top corners
  series.columns.template.adapters.add("cornerRadiusTL", function (radius, target) {
    return isTop(target.dataItem) ? 10 : 0;
  });
  series.columns.template.adapters.add("cornerRadiusTR", function (radius, target) {
    return isTop(target.dataItem) ? 10 : 0;
  });
  series.columns.template.adapters.add("cornerRadiusBL", function (radius, target) {
    return isBottom(target.dataItem) ? 10 : 0;
  });
  series.columns.template.adapters.add("cornerRadiusBR", function (radius, target) {
    return isBottom(target.dataItem) ? 10 : 0;
  });

  function getCategoryDataItems(dataItem) {
    var targetSeries = dataItem.component;
    var index = xAxis.categoryToIndex(dataItem.get("categoryX"));
    var items = [];
    chart.series.each(function (series) {
      if (series.get("visible")) {
        var item = series.dataItems[index];
        if (item.get("valueY") >= 0) {
          items.push(item);
        } else {
          items.unshift(item);
        }
      }
    });
    return items;
  }

  // Corner handling functions
  function isBottom(dataItem) {
    var items = getCategoryDataItems(dataItem);
    if (dataItem.get("valueY") >= 0) {
      return items.indexOf(dataItem) == 0;
    } else {
      return items.indexOf(dataItem) == items.length - 1;
    }
  }

  function isTop(dataItem) {
    var items = getCategoryDataItems(dataItem);
    if (dataItem.get("valueY") >= 0) {
      return items.indexOf(dataItem) == items.length - 1;
    } else {
      return items.indexOf(dataItem) == 0;
    }
  }

  series.bullets.push(function () {
    return am5.Bullet.new(root, {
      locationY: 0.5,
      sprite: am5.Label.new(root, {
        text: "{valueY}",
        fill: root.interfaceColors.get("alternativeText"),
        centerY: am5.p50,
        centerX: am5.p50,
        populateText: true,
        oversizedBehavior: "hide"
      })
    });
  });

  series.data.setAll(data);
  series.appear();
  legend.data.push(series);
}

makeSeries("Europe", "europe");
makeSeries("North America", "namerica");
makeSeries("Asia", "asia");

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
  height: 95vh;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/xy.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
