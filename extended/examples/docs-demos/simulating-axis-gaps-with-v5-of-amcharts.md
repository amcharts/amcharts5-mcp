---
title: "Simulating axis gaps with v5 of amCharts"
source: "https://docs.amcharts.com/embeds/v5/simulating-axis-gaps-with-v5-of-amcharts/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/simulating-axis-gaps"]
---

A demo from the docs page "Simulating axis gaps (break)" (get_doc(path: "tutorials/simulating-axis-gaps")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    panX: true,
    panY: true,
    wheelX: "panX",
    wheelY: "zoomX",
    pinchZoomX: true
  })
);

chart.leftAxesContainer.setAll({
  layout: root.verticalLayout,
  reverseChildren: true
});

// Add cursor
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
var cursor = chart.set("cursor", am5xy.XYCursor.new(root, {}));
cursor.lineY.set("visible", false);

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var xRenderer = am5xy.AxisRendererX.new(root, { minGridDistance: 30 });
xRenderer.labels.template.setAll({
  rotation: -90,
  centerY: am5.p50,
  centerX: am5.p100,
  paddingRight: 15
});

xRenderer.grid.template.setAll({
  location: 1
});

var xAxis = chart.xAxes.push(
  am5xy.CategoryAxis.new(root, {
    maxDeviation: 0.3,
    categoryField: "country",
    renderer: xRenderer,
    tooltip: am5.Tooltip.new(root, {})
  })
);

// Set data
var data = [
  {
    country: "USA",
    value: 14025
  },
  {
    country: "China",
    value: 10882
  },
  {
    country: "Japan",
    value: 1809
  },
  {
    country: "Germany",
    value: 1322
  },
  {
    country: "UK",
    value: 1122
  },
  {
    country: "France",
    value: 1114
  },
  {
    country: "India",
    value: 984
  },
  {
    country: "Spain",
    value: 711
  },
  {
    country: "Netherlands",
    value: 665
  },
  {
    country: "South Korea",
    value: 443
  },
  {
    country: "Canada",
    value: 441
  }
];

xAxis.data.setAll(data);

var gapCover = chart.plotContainer.children.push(
  am5.Rectangle.new(root, {
    fill: am5.color(0xffffff),
    fillOpacity: 0.8
  })
);

gapCover.on("fillOpacity", function (fillOpacity) {
  fixAxisHeights(1 - fillOpacity);
});

gapCover.events.on("pointerover", function () {
  handleOver();
});

gapCover.events.on("pointerout", function () {
  handleOut();
});

var timeout;

function handleOver() {
  if (timeout) {
    clearTimeout(timeout);
  }

  timeout = setTimeout(function () {
    handleOverReal();
  }, 100);
}

function handleOverReal() {
  gapCover.animate({
    key: "fillOpacity",
    to: 0,
    duration: 600,
    easing: am5.ease.out(am5.ease.cubic)
  });
}

function handleOut() {
  if (timeout) {
    clearTimeout(timeout);
  }

  timeout = setTimeout(function () {
    handleOutReal();
  }, 100);
}

function handleOutReal() {
  gapCover.animate({
    key: "fillOpacity",
    to: 0.9,
    duration: 600,
    easing: am5.ease.out(am5.ease.cubic)
  });
}

function createAxisAndSeries(min, max, gap) {
  var yRenderer = am5xy.AxisRendererY.new(root, {
    strokeOpacity: 0.1
  });

  var yAxis = chart.yAxes.push(
    am5xy.ValueAxis.new(root, {
      maxDeviation: 0.3,
      min: min,
      max: max,
      strictMinMax: true,
      renderer: yRenderer,
      x: am5.p100,
      centerX: am5.p100
    })
  );

  // Create series
  // https://docs.amcharts.com/v5/charts/xy-chart/series/
  var series = chart.series.push(
    am5xy.ColumnSeries.new(root, {
      clustered: false,
      name: "Series 1",
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: "value",
      sequencedInterpolation: true,
      categoryXField: "country"
    })
  );

  series.columns.template.setAll({
    strokeOpacity: 0,
    tooltipText: "{valueY}"
  });

  series.columns.template.adapters.add("fill", function (fill, target) {
    return chart.get("colors").getIndex(series.columns.indexOf(target));
  });

  series.columns.template.adapters.add("stroke", function (stroke, target) {
    return chart.get("colors").getIndex(series.columns.indexOf(target));
  });

  if (gap) {
    yRenderer.labels.template.setAll({
      minPosition: 0.02,
      maxPosition: 0.98
    });

    yAxis.events.on("positionchanged", function (e) {
      fixCoverPosition(e.target);
    });

    yAxis.events.on("boundschanged", function (e) {
      fixCoverPosition(e.target);
    });
  }

  series.data.setAll(data);

  // Make stuff animate on load
  // https://docs.amcharts.com/v5/concepts/animations/
  series.appear(1000);

  fixAxisHeights(0.1);
}

function fixCoverPosition(axis) {
  gapCover.setAll({
    height: axis.height() - 1,
    width: chart.plotContainer.width(),
    y: axis.y()
  });
}

function fixAxisHeights(gapRelativeHeight) {
  var bottomAxis = chart.yAxes.getIndex(0);
  var gapAxis = chart.yAxes.getIndex(1);
  var topAxis = chart.yAxes.getIndex(2);

  if (bottomAxis && gapAxis && topAxis) {
    var difference = topAxis.get("max") - bottomAxis.get("min");
    var bottomDifference = bottomAxis.get("max") - bottomAxis.get("min");
    var gapDifference = gapAxis.get("max") - gapAxis.get("min");
    var topDifference = topAxis.get("max") - topAxis.get("min");

    var valueHeight = 1 / difference;
    var gapHeight = valueHeight * gapDifference * gapRelativeHeight;

    var restHeight = 1 - gapHeight;
    var restDifference = bottomDifference + topDifference;

    var bottomHeight = (restHeight * bottomDifference) / restDifference;
    var topHeight = (restHeight * topDifference) / restDifference;

    bottomAxis.set("height", am5.percent(bottomHeight * 100));
    gapAxis.set("height", am5.percent(gapHeight * 100));
    topAxis.set("height", am5.percent(topHeight * 100));
  }
}

createAxisAndSeries(0, 2000, false);
createAxisAndSeries(2000, 10000, true);
createAxisAndSeries(10000, 15000, false);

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
