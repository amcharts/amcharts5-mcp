---
title: "Toggle slices of multiple nested Pie Series with a single legend"
source: "https://docs.amcharts.com/embeds/v5/toggle-slices-of-multiple-nested-pie-series-with-a-single-le/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/toggle-slices-of-multiple-nested-pie-series-with-a-single-legend"]
---

A demo from the docs page "Toggle slices of multiple nested Pie Series with a single legend" (get_doc(path: "tutorials/toggle-slices-of-multiple-nested-pie-series-with-a-single-legend")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
// https://docs.amcharts.com/v5/charts/percent-charts/pie-chart/
// start and end angle must be set both for chart and series
var chart = root.container.children.push(
  am5percent.PieChart.new(root, {
    layout: root.verticalLayout,
    innerRadius: am5.percent(40)
  })
);

// Create series
// https://docs.amcharts.com/v5/charts/percent-charts/pie-chart/#series
// start and end angle must be set both for chart and series
var series0 = chart.series.push(
  am5percent.PieSeries.new(root, {
    valueField: "bottles",
    categoryField: "country",
    alignLabels: false
  })
);

var bgColor = root.interfaceColors.get("background");

series0.ticks.template.setAll({ forceHidden: true });
series0.labels.template.setAll({ forceHidden: true });
series0.slices.template.setAll({
  stroke: bgColor,
  strokeWidth: 2,
  tooltipText: "{category}: {valuePercentTotal.formatNumber('0.00')}% ({value} bottles)"
});

series0.slices.template.states.create("hover", { scale: 0.95 });

var series1 = chart.series.push(
  am5percent.PieSeries.new(root, {
    valueField: "litres",
    categoryField: "country",
    alignLabels: true
  })
);

series1.slices.template.setAll({
  stroke: bgColor,
  strokeWidth: 2,
  tooltipText: "{category}: {valuePercentTotal.formatNumber('0.00')}% ({value} litres)"
});

var data = [
  {
    country: "Lithuania",
    litres: 501.9,
    bottles: 1500
  },
  {
    country: "Czech Republic",
    litres: 301.9,
    bottles: 990
  },
  {
    country: "Ireland",
    litres: 201.1,
    bottles: 785
  },
  {
    country: "Germany",
    litres: 165.8,
    bottles: 255
  }
];

// Set data
// https://docs.amcharts.com/v5/charts/percent-charts/pie-chart/#setting-data
series0.data.setAll(data);
series1.data.setAll(data);

// Play initial series animation
// https://docs.amcharts.com/v5/concepts/animations/#animation-of-series
series0.appear(1000, 100);
series1.appear(1000, 100);

console.log(series0);

// Legend
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerX: am5.percent(50),
    x: am5.percent(50),
    layout: root.horizontalLayout
  })
);

legend.valueLabels.template.setAll({
  width: 120
});

legend.itemContainers.template.on("disabled", function (disabled, target) {
  var category = target.dataItem.dataContext.get("category");
  am5.array.eachContinue(series1.dataItems, function (item) {
    if (item.get("category") == category) {
      if (disabled) item.hide();
      else item.show();
      return false;
    }
    return true;
  });
});

legend.valueLabels.template.adapters.add("text", function (text, target) {
  if (target.dataItem) {
    var category = target.dataItem.get("category");
    var dataItem2 = series1.dataItems.find(function (item) {
      if (item.get("category") == category) return item;
    });
    return (
      formatPercent(target.dataItem.get("valuePercentTotal")) +
      " (" +
      formatPercent(dataItem2.get("valuePercentTotal")) +
      ")"
    );
  }
  return "";
});

function formatPercent(value) {
  return root.numberFormatter.format(value, "0.00p");
}

legend.data.setAll(series0.dataItems);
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
