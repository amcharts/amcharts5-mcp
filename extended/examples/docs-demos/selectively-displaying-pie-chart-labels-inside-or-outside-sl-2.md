---
title: "Selectively displaying pie chart labels inside or outside slices (aligned labels)"
source: "https://docs.amcharts.com/embeds/v5/selectively-displaying-pie-chart-labels-inside-or-outside-sl-2/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/selectively-displaying-pie-chart-labels-inside-or-outside-slices"]
---

A demo from the docs page "Selectively displaying pie chart labels inside or outside slices" (get_doc(path: "tutorials/selectively-displaying-pie-chart-labels-inside-or-outside-slices")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    sales: 100000
  },
  {
    country: "Spain",
    sales: 160000
  },
  {
    country: "UK",
    sales: 80000
  },
  {
    country: "Portugal",
    sales: 50000
  },
  {
    country: "Ireland",
    sales: 20000,
    radius: 20
  },
  {
    country: "Germany",
    sales: 15000,
    radius: 30
  }
];

// Create series
var series = chart.series.push(
  am5percent.PieSeries.new(root, {
    name: "Series",
    valueField: "sales",
    categoryField: "country",
    alignLabels: true
  })
);

// series.labels.template.setAll({
//   text: "{category}",
//   textType: "circular",
//   centerX: am5.percent(100),
//   radius: -30
// });

series.labels.template.adapters.add("text", function (text, target) {
  if (target.dataItem) {
    if (target.dataItem.get("valuePercentTotal") < 5) {
      target.setAll({
        textType: "aligned",
        fill: am5.color(0x000000),
        centerX: am5.percent(100),
        radius: null,
        paddingLeft: 20,
        paddingRight: 20
      });

      target.dataItem.get("tick").set("forceHidden", false);
    } else {
      target.setAll({
        textType: "regular",
        fill: am5.color(0xffffff),
        centerX: am5.percent(50),
        radius: -70,
        paddingLeft: 0,
        paddingRight: 0
      });

      target.dataItem.get("tick").set("forceHidden", true);
    }
  }
  return text;
});

series.data.setAll(data);

// Add legend
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerX: am5.percent(50),
    x: am5.percent(50),
    layout: root.gridLayout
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
