---
title: "Using slice color for PieChart label backgrounds"
source: "https://docs.amcharts.com/embeds/v5/using-slice-color-for-piechart-label-backgrounds/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/using-slice-color-for-piechart-label-backgrounds"]
---

A demo from the docs page "Using slice color for PieChart label backgrounds" (get_doc(path: "tutorials/using-slice-color-for-piechart-label-backgrounds")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
  am5percent.PieChart.new(root, {
    layout: root.verticalLayout
  })
);

// Define data
var data = [
  {
    country: "France",
    sales: 100000,
    sliceSettings: {
      fill: am5.color(0x50c5b7),
      stroke: am5.color(0x50c5b7)
    }
  },

  {
    country: "Spain",
    sales: 160000,
    sliceSettings: {
      fill: am5.color(0x9cec5b),
      stroke: am5.color(0x9cec5b)
    }
  },

  {
    country: "United Kingdom",
    sales: 80000,
    sliceSettings: {
      fill: am5.color(0xf0f465),
      stroke: am5.color(0xf0f465)
    }
  }
];

// Create series
var series = chart.series.push(
  am5percent.PieSeries.new(root, {
    name: "Series",
    valueField: "sales",
    categoryField: "country"
  })
);

series.slices.template.setAll({
  templateField: "sliceSettings"
});

series.labels.template.setup = function (label) {
  var background = label.set("background", am5.RoundedRectangle.new(root, {}));
  background.adapters.add("fill", function (fill) {
    return label.dataItem ? label.dataItem.get("slice").get("fill") : fill;
  });
};

series.data.setAll(data);

// Add legend
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerX: am5.percent(50),
    x: am5.percent(50),
    layout: root.horizontalLayout
  })
);

legend.data.setAll(series.dataItems);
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
- https://cdn.amcharts.com/lib/5/percent.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
