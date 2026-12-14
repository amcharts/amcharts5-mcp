---
title: "Dynamically adding charts to the same Root"
source: "https://docs.amcharts.com/embeds/v5/dynamically-adding-charts-to-the-same-root/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/dynamically-adding-charts-to-the-same-root"]
---

A demo from the docs page "Dynamically adding charts to the same Root" (get_doc(path: "tutorials/dynamically-adding-charts-to-the-same-root")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

var container = root.container.children.push(
  am5.Container.new(root, {
    width: am5.p100,
    height: am5.p100,
    layout: root.horizontalLayout
  })
);

var button = root.container.children.push(
  am5.Button.new(root, {
    label: am5.Label.new(root, {
      text: "Add Chart"
    })
  })
);

button.events.on("click", addChart);

function addChart() {
  var chart = container.children.push(
    am5percent.PieChart.new(root, {
      layout: root.verticalLayout
    })
  );

  // Define data
  var data = [
    {
      country: "France",
      sales: Math.round(Math.random() * 10000 + 3000)
    },
    {
      country: "Spain",
      sales: Math.round(Math.random() * 10000 + 3000)
    },
    {
      country: "United Kingdom",
      sales: Math.round(Math.random() * 10000 + 3000)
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

  series.labels.template.set("forceHidden", true);
  series.ticks.template.set("forceHidden", true);

  series.data.setAll(data);
}

addChart();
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
