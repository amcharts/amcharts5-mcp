---
title: "Waterfall Chart"
source: "https://www.amcharts.com/demos/waterfall-chart/"
category: "column-bar"
scraped: "2026-12-14"
---

A waterfall chart walks from one total to another a step at a time: here, from net revenue to operating income. Decreases hang down in red, increases climb in green, and dashed lines carry each level on.

When a waterfall works: A waterfall explains how one figure became another: revenue into profit, last year’s budget into this year’s. Each step floats where the one before it ended, so readers see its size and the running total at once. Keep it to a dozen steps or so, with the totals at the ends.

Good for:
- Revenue to profit, step by step
- Budget or headcount changes over a year
- Explaining a difference in a report

Think twice when:
- Many small steps: group them, or the bricks get too thin
- Parts that don’t add up to the total: the chart relies on the sum
- A trend over time: a line chart shows it better

Prompt: Create a waterfall chart from net revenue to operating income, each cost or gain floating from where the step before ended, with totals, increases and decreases in their own colors, joined by a dashed line. Label each column with its amount. Use the amCharts 5 library with its ResponsiveMax theme.

The demo's page on amcharts.com adds controls that are not part of this code: Connector line dash, Decrease color, Rounded corners, Vertical grid, Horizontal grid.

## JavaScript

```javascript
// Create root element
// https://docs.amcharts.com/v5/getting-started/#root-element
var root = am5.Root.new("chartdiv");

// Set themes
// https://docs.amcharts.com/v5/concepts/themes/
root.setThemes([
  am5themes_Animated.new(root),
  am5themes_ResponsiveMax.new(root)
]);

// Create chart
// https://docs.amcharts.com/v5/charts/xy-chart/
var chart = root.container.children.push(am5xy.XYChart.new(root, {
  panX: false, // no panning
  panY: false,
  paddingLeft: 0, // the value labels sit at the chart's left edge
  layout: root.verticalLayout
}));

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var xRenderer = am5xy.AxisRendererX.new(root, {
  minGridDistance: 30, // columns can be 30px apart before names are skipped
  minorGridEnabled: true
 });

var xAxis = chart.xAxes.push(am5xy.CategoryAxis.new(root, {
  maxDeviation: 0, // no panning past the first or last column
  categoryField: "category",
  renderer: xRenderer,
  tooltip: am5.Tooltip.new(root, {}) // shows the cursor's category on the axis
}));

xRenderer.grid.template.setAll({
  location: 1 // grid lines between the columns, not through the middle of each
})

// Long names wrap onto two lines when they don't fit their column's width
xRenderer.labels.template.setAll({
  oversizedBehavior: "wrap",
  textAlign: "center" // each line centered
});

// the room for a column changes with the chart's size, and the wrap width follows it; on a phone it is narrower than
// the longest word, so the names are slanted instead, each on one line that ends at its column
chart.plotContainer.onPrivate("width", function(width) {
  var columnWidth = width / data.length;
  var slanted = columnWidth < 80;
  xRenderer.labels.template.setAll({
    maxWidth: slanted ? 150 : columnWidth,
    rotation: slanted ? -45 : 0,
    centerX: slanted ? am5.p100 : am5.p50,
    centerY: slanted ? am5.p50 : 0
  });
});

// Some room at the top for the label above the tallest column
var yAxis = chart.yAxes.push(am5xy.ValueAxis.new(root, {
  maxDeviation: 0, // no panning past the data
  min: 0,          // start at zero
  extraMax: 0.1,
  renderer: am5xy.AxisRendererY.new(root, { strokeOpacity: 0.1 }), // a faint axis line
  tooltip: am5.Tooltip.new(root, {}) // shows the cursor's value on the axis
}));

// Add cursor
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
var cursor = chart.set("cursor", am5xy.XYCursor.new(root, {
  xAxis: xAxis,
  yAxis: yAxis
}));

// Create series
// https://docs.amcharts.com/v5/charts/xy-chart/series/

// Three column series share the data: the totals, the increases and the decreases. Each draws the rows
// that have its value field, in its own color. The steps float from their open value, where the step
// before them ended.
function makeSeries(name, field, openField, color) {
  var series = chart.series.push(am5xy.ColumnSeries.new(root, {
    name: name,
    xAxis: xAxis,
    yAxis: yAxis,
    valueYField: field,
    openValueYField: openField, // where the step starts: the end of the one before
    categoryXField: "category",
    // the three series share each category's full width instead of sitting side by side
    clustered: false,
    fill: color // each series in its own color
  }));

  series.columns.template.setAll({
    strokeOpacity: 0 // no outline
  });

  // The amount at the end of each column: above a total or an increase, below a decrease
  series.bullets.push(function() {
    return am5.Bullet.new(root, {
      locationY: 1, // at the column's end value
      sprite: am5.Label.new(root, {
        text: "${displayValue} K",
        centerX: am5.p50, // centered on the column
        // a decrease's label hangs below its end, the others sit above
        centerY: field == "decrease" ? 0 : am5.p100,
        populateText: true // fills in {displayValue} from the data
      })
    });
  });

  series.data.setAll(data);
  series.appear(1000);
  return series;
}

// Set data
var data = [{
  category: "Net revenue",
  total: 8786,
  lineValue: 8786,
  displayValue: 8786
}, {
  category: "Cost of sales",
  open: 8786,
  decrease: 8786 - 2786,
  lineValue: 8786 - 2786,
  displayValue: 2786
}, {
  category: "Operating expenses",
  open: 8786 - 2786,
  decrease: 8786 - 2786 - 1786,
  lineValue: 8786 - 2786 - 1786,
  displayValue: 1786
}, {
  category: "Amortization",
  open: 8786 - 2786 - 1786,
  decrease: 8786 - 2786 - 1786 - 453,
  lineValue: 8786 - 2786 - 1786 - 453,
  displayValue: 453
}, {
  category: "Income from equity",
  open: 8786 - 2786 - 1786 - 453,
  increase: 8786 - 2786 - 1786 - 453 + 1465,
  lineValue: 8786 - 2786 - 1786 - 453 + 1465,
  displayValue: 1465
}, {
  category: "Operating income",
  total: 8786 - 2786 - 1786 - 453 + 1465,
  displayValue: 8786 - 2786 - 1786 - 453 + 1465
}];

xAxis.data.setAll(data);

// totals stand on zero, in the theme's button color; the steps in its positive and negative colors
var totalSeries = makeSeries("Total", "total", undefined, root.interfaceColors.get("primaryButton"));
var increaseSeries = makeSeries("Increase", "increase", "open", root.interfaceColors.get("positive"));
var decreaseSeries = makeSeries("Decrease", "decrease", "open", root.interfaceColors.get("negative"));

// Dashed lines join each column to the next
var lineSeries = chart.series.push(am5xy.StepLineSeries.new(root, {
  xAxis: xAxis,
  yAxis: yAxis,
  valueYField: "lineValue",
  categoryXField: "category",
  // flat lines only, without the vertical risers between the steps
  noRisers: true,
  locationX: 0.65, // each flat line starts inside its column and reaches into the next
  // the theme's contrast color: dark on light, light on dark
  stroke: root.interfaceColors.get("alternativeBackground")
}));

lineSeries.strokes.template.setAll({
  strokeDasharray: [3, 3] // 3px dashes with 3px gaps
});

lineSeries.data.setAll(data);

// Accessibility: keyboard and screen reader support
// https://docs.amcharts.com/v5/concepts/accessibility/
chart.setAll({
  focusable: true, // Tab reaches the chart, and a screen reader names it
  ariaLabel: "Waterfall chart from net revenue of $8,786 K to operating income of $5,226 K: three costs take it down and income from equity adds to it. Tab to the totals, the increases or the decreases, then move between them with the up and down arrow keys"
});
// each series' columns (totals, increases, decreases): one Tab stop each (a focusable group), the arrow keys step
// through them
totalSeries.columns.template.setAll({
  focusable: true,
  focusableGroup: "totals",
  ariaLabel: "{categoryX}: ${displayValue} K"
});
increaseSeries.columns.template.setAll({
  focusable: true,
  focusableGroup: "increases",
  ariaLabel: "{categoryX}: up ${displayValue} K"
});
decreaseSeries.columns.template.setAll({
  focusable: true,
  focusableGroup: "decreases",
  ariaLabel: "{categoryX}: down ${displayValue} K"
});
// each series has an empty column at the steps of the other kinds: those aren't focused
[totalSeries, increaseSeries, decreaseSeries].forEach(function (series) {
  series.columns.template.adapters.add("focusable", function (focusable, target) {
    return focusable && target.dataItem && target.dataItem.get("valueY") != null;
  });
});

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
  height: 500px;
  font-size: 0.875rem;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/xy.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
- https://cdn.amcharts.com/lib/5/themes/ResponsiveMax.js
