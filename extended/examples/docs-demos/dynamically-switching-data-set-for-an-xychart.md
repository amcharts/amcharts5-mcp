---
title: "Dynamically switching data set for an XYChart"
source: "https://docs.amcharts.com/embeds/v5/dynamically-switching-data-set-for-an-xychart/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/dynamically-switching-data-set-for-an-xychart"]
---

A demo from the docs page "Dynamically switching data set for an XYChart" (get_doc(path: "tutorials/dynamically-switching-data-set-for-an-xychart")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

var xAxis;
var series;

function selectDataset(d) {
  xAxis.data.setAll(getData(d));
  series.data.setAll(getData(d));
}

function getData(index) {
  var data = [
    // Data set #1
    [
      { country: "Czech Republic", value: 156.9 },
      { country: "Ireland", value: 131.1 },
      { country: "Germany", value: 115.8 },
      { country: "Australia", value: 109.9 },
      { country: "Austria", value: 108.3 },
      { country: "UK", value: 99.0 }
    ],

    // Data set #2
    [
      { country: "Czech Republic", value: 101.2 },
      { country: "Ireland", value: 141.2 },
      { country: "Germany", value: 91.8 },
      { country: "Australia", value: 101.9 },
      { country: "Austria", value: 125.3 },
      { country: "UK", value: 101.5 }
    ]
  ];

  return data[index];
}

am5.ready(function () {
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

  // Create axes
  // https://docs.amcharts.com/v5/charts/xy-chart/axes/
  xAxis = chart.xAxes.push(
    am5xy.CategoryAxis.new(root, {
      categoryField: "country",
      renderer: am5xy.AxisRendererX.new(root, {
        cellStartLocation: 0.1,
        cellEndLocation: 0.9
      }),

      tooltip: am5.Tooltip.new(root, {})
    })
  );

  xAxis.data.setAll(getData(0));

  var yAxis = chart.yAxes.push(
    am5xy.ValueAxis.new(root, {
      renderer: am5xy.AxisRendererY.new(root, {})
    })
  );

  // Add series
  // https://docs.amcharts.com/v5/charts/xy-chart/series/
  series = chart.series.push(
    am5xy.ColumnSeries.new(root, {
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: "value",
      categoryXField: "country"
    })
  );

  series.columns.template.setAll({
    tooltipText: "{categoryX}: {valueY}",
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

  series.data.setAll(getData(0));
  series.appear();

  // Make stuff animate on load
  // https://docs.amcharts.com/v5/concepts/animations/
  chart.appear(1000, 100);
});
```

## HTML

```html
<div id="selector">
  Select a dataset: &nbsp;&nbsp;&nbsp;
  <label
    ><input type="radio" value="0" name="dataset" checked="checked" onclick="selectDataset(0)" />
    Data set #1</label
  >
  &nbsp;&nbsp;&nbsp;
  <label
    ><input type="radio" value="1" name="dataset" onclick="selectDataset(1)" /> Data set #2</label
  >
</div>
<div id="chartdiv"></div>
```

## CSS

```css
#chartdiv {
  width: 100%;
  height: 85vh;
}

#selector {
  font-family: Verdana;
  background-color: #efefef;
  padding: 10px;
  margin-bottom: 10px;
  border-bottom: 1px solid #ccc;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/xy.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
