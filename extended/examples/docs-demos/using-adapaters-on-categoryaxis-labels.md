---
title: "Using adapaters on CategoryAxis labels"
source: "https://docs.amcharts.com/embeds/v5/using-adapaters-on-categoryaxis-labels/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/using-adapters-on-category-axis-labels"]
---

A demo from the docs page "Using adapters on category axis labels" (get_doc(path: "tutorials/using-adapters-on-category-axis-labels")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    category: "2021 - Q1",
    categoryLabel: "Q1",
    europe: 2.5,
    namerica: 2.5
  },
  {
    category: "2021 - Q2",
    categoryLabel: "Q2",
    europe: 2.6,
    namerica: 2.7
  },
  {
    category: "2021 - Q3",
    categoryLabel: "Q3",
    europe: 2.8,
    namerica: 2.9
  },
  {
    category: "2021 - Q4",
    categoryLabel: "Q4",
    europe: 2.1,
    namerica: 1.9
  },
  {
    category: "2022 - Q1",
    categoryLabel: "Q1",
    europe: 2.1,
    namerica: 2.9
  },
  {
    category: "2022 - Q2",
    categoryLabel: "Q2",
    europe: 1.6,
    namerica: 2.4
  },
  {
    category: "2022 - Q3",
    categoryLabel: "Q3",
    europe: 2.4,
    namerica: 2.1
  },
  {
    category: "2022 - Q4",
    categoryLabel: "Q4",
    europe: 1.9,
    namerica: 2.9
  }
];

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var xAxis = chart.xAxes.push(
  am5xy.CategoryAxis.new(root, {
    categoryField: "category",
    renderer: am5xy.AxisRendererX.new(root, {
      cellStartLocation: 0.1,
      cellEndLocation: 0.9,
      minGridDistance: 30
    }),

    tooltip: am5.Tooltip.new(root, {})
  })
);

xAxis.get("renderer").labels.template.adapters.add("text", function (text, target) {
  if (target.dataItem && target.dataItem.dataContext) {
    return target.dataItem.dataContext.categoryLabel;
  }
  return text;
});

xAxis.data.setAll(data);

var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
function makeSeries(name, fieldName) {
  var series = chart.series.push(
    am5xy.ColumnSeries.new(root, {
      name: name,
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: fieldName,
      categoryXField: "category"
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

  series.data.setAll(data);
  series.appear();
  legend.data.push(series);
}

makeSeries("Europe", "europe");
makeSeries("North America", "namerica");

function makeRange(start, end, label) {
  var rangeDataItem = xAxis.makeDataItem({
    category: start,
    endCategory: end
  });

  var range = xAxis.createAxisRange(rangeDataItem);

  rangeDataItem.get("label").setAll({
    fill: am5.color(0x000000),
    text: label,
    fontWeight: "bold",
    dy: 25
  });

  rangeDataItem.get("grid").setAll({
    strokeOpacity: 0.2,
    location: 1
  });
}

makeRange("2021 - Q1", "2021 - Q4", "2021");
makeRange("2022 - Q1", "2022 - Q4", "2022");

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
