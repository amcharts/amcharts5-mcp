---
title: "Show \"no data\" warning on a PieChart"
source: "https://docs.amcharts.com/embeds/v5/show-no-data-warning-on-a-piechart/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/show-no-data-warning-on-a-chart"]
---

A demo from the docs page "Show "no data" warning on a chart" (get_doc(path: "tutorials/show-no-data-warning-on-a-chart")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Create series
var series = chart.series.push(
  am5percent.PieSeries.new(root, {
    name: "Series",
    valueField: "sales",
    categoryField: "country"
  })
);

// Create modal for a "no data" note
var modal = am5.Modal.new(root, {
  content: "The chart has no data"
});

series.events.on("datavalidated", function (ev) {
  var series = ev.target;
  if (ev.target.data.length < 1) {
    // Generate placeholder data
    var categoryField = series.get("categoryField");
    var valueField = series.get("valueField");
    var placeholder = [];
    for (i = 0; i < 3; i++) {
      var item = {};
      item[categoryField] = "";
      item[valueField] = 1;
      placeholder.push(item);
    }
    series.data.setAll(placeholder);

    // Disable ticks/labels
    series.labels.template.set("forceHidden", true);
    series.ticks.template.set("forceHidden", true);

    // Show modal
    modal.open();
  } else {
    // Re-enable ticks/labels
    series.labels.template.set("forceHidden", false);
    series.ticks.template.set("forceHidden", false);

    // Hide modal
    modal.close();
  }
});

setEmpty();

// Add legend
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerX: am5.percent(50),
    x: am5.percent(50),
    layout: root.horizontalLayout
  })
);

legend.data.setAll(series.dataItems);

function setEmpty() {
  series.data.setAll([]);
}

function setRegular() {
  series.data.setAll([
    {
      country: "France",
      sales: 100000
    },
    {
      country: "Spain",
      sales: 160000
    },
    {
      country: "United Kingdom",
      sales: 80000
    }
  ]);
}
```

## HTML

```html
<input type="button" value="Set empty data" onclick="setEmpty()" />
<input type="button" value="Set regular data" onclick="setRegular()" />
<div id="chartdiv"></div>
```

## CSS

```css
#chartdiv {
  width: 100%;
  height: 500px;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/percent.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
