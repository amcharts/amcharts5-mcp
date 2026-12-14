---
title: "Adaptively-rounded corners on mixed stacks"
source: "https://docs.amcharts.com/embeds/v5/adaptively-rounded-corners-on-mixed-stacks/"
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
    europe: 0.5,
    namerica: 0.9,
    asia: 2.1
  },
  {
    year: "2022",
    europe: 0.6,
    //namerica: 0.6,
    asia: 2.2
  },
  {
    year: "2023",
    europe: 0.8,
    namerica: 1.9,
    asia: 2.4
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
function makeSeries(name, fieldName, stacked, position) {
  var series = chart.series.push(
    am5xy.ColumnSeries.new(root, {
      name: name,
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: fieldName,
      categoryXField: "year",
      stacked: stacked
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

  function getCategoryDataItems(dataItem) {
    var targetSeries = dataItem.component;
    var currentStack = false;
    var index = xAxis.categoryToIndex(dataItem.get("categoryX"));
    var items = [];
    chart.series.each(function (series) {
      if (!series.get("stacked")) {
        if (currentStack) {
          return items;
        } else {
          items = [];
        }
      }
      if (series == targetSeries) {
        currentStack = true;
      }
      if (series.get("visible")) {
        items.push(series.dataItems[index]);
      }
    });
    return items;
  }

  // Handle bottom corners
  var bottomSetting = "";
  if (position == "left") {
    bottomSetting = "cornerRadiusBL";
  } else if (position == "right") {
    bottomSetting = "cornerRadiusBR";
  }

  if (bottomSetting != "") {
    series.columns.template.adapters.add(bottomSetting, function (radius, target) {
      return isBottom(target.dataItem) ? 10 : 0;
    });
  }

  // Corner handling functions
  function isBottom(dataItem) {
    var items = getCategoryDataItems(dataItem);
    var targetBottom = 0;
    var maxBottom = 0;
    am5.array.each(items, function (item) {
      var bottom = item.get("bottom");
      if (item === dataItem) {
        targetBottom = bottom;
      }
      if (maxBottom < bottom) {
        maxBottom = bottom;
      }
    });
    return targetBottom == maxBottom;
  }

  function isTop(dataItem) {
    var items = getCategoryDataItems(dataItem);
    var targetTop = 0;
    var maxTop = 100000;
    am5.array.each(items, function (item) {
      var top = item.get("top");
      if (item === dataItem) {
        targetTop = top;
      }
      if (maxTop > top) {
        maxTop = top;
      }
    });
    return targetTop == maxTop;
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

makeSeries("Europe", "europe", true, "left");
makeSeries("North America", "namerica", true, "left");
makeSeries("Asia", "asia", false, "right");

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
