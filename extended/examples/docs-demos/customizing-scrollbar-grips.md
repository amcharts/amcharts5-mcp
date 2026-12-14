---
title: "Customizing scrollbar grips"
source: "https://docs.amcharts.com/embeds/v5/customizing-scrollbar-grips/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/customizing-scrollbar-grips"]
---

A demo from the docs page "Customizing scrollbar grips" (get_doc(path: "tutorials/customizing-scrollbar-grips")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Add cursor
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
var cursor = chart.set(
  "cursor",
  am5xy.XYCursor.new(root, {
    behavior: "none"
  })
);

cursor.lineY.set("visible", false);

// The data
var data = [
  {
    year: "2001",
    cars: 1298,
    motorcycles: 680,
    bicycles: 101
  },
  {
    year: "2002",
    cars: 1275,
    motorcycles: 664,
    bicycles: 97
  },
  {
    year: "2003",
    cars: 1246,
    motorcycles: 648,
    bicycles: 93
  },
  {
    year: "2004",
    cars: 1318,
    motorcycles: 697,
    bicycles: 111
  },
  {
    year: "2005",
    cars: 1213,
    motorcycles: 633,
    bicycles: 87
  },
  {
    year: "2006",
    cars: 1199,
    motorcycles: 521,
    bicycles: 145
  },
  {
    year: "2007",
    cars: 1110,
    motorcycles: 310,
    bicycles: 91
  },
  {
    year: "2008",
    cars: 1165,
    motorcycles: 425,
    bicycles: 120
  },
  {
    year: "2009",
    cars: 1145,
    motorcycles: 319,
    bicycles: 102
  },
  {
    year: "2010",
    cars: 1163,
    motorcycles: 201,
    bicycles: 145
  },
  {
    year: "2011",
    cars: 1180,
    motorcycles: 285,
    bicycles: 100
  },
  {
    year: "2012",
    cars: 1159,
    motorcycles: 255,
    bicycles: 122
  }
];

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var xAxis = chart.xAxes.push(
  am5xy.CategoryAxis.new(root, {
    categoryField: "year",
    startLocation: 0.5,
    endLocation: 0.5,
    renderer: am5xy.AxisRendererX.new(root, {
      minorGridEnabled: true,
      minGridDistance: 70
    }),

    tooltip: am5.Tooltip.new(root, {})
  })
);

xAxis.data.setAll(data);

var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);

// Add scrollbar
// https://docs.amcharts.com/v5/charts/xy-chart/scrollbars/
var scrollbarX = am5xy.XYChartScrollbar.new(root, {
  orientation: "horizontal",
  height: 50
});

chart.set("scrollbarX", scrollbarX);

var sbxAxis = scrollbarX.chart.xAxes.push(
  am5xy.CategoryAxis.new(root, {
    categoryField: "year",
    startLocation: 0.5,
    endLocation: 0.5,
    renderer: am5xy.AxisRendererX.new(root, {
      minorGridEnabled: true,
      minGridDistance: 70
    }),

    tooltip: am5.Tooltip.new(root, {})
  })
);

sbxAxis.data.setAll(data);

var sbyAxis = scrollbarX.chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);

customizeGrip(scrollbarX.startGrip);
customizeGrip(scrollbarX.endGrip);

function customizeGrip(grip) {
  grip.get("background").setAll({
    fillOpacity: 0,
    strokeOpacity: 0
  });

  grip.get("icon").set("forceHidden", true);
  grip.children.push(
    am5.Rectangle.new(root, {
      fill: am5.color(0x000000),
      width: 12,
      height: 12,
      x: am5.p50,
      centerX: am5.p50,
      y: am5.p50,
      centerY: am5.p50,
      rotation: 45
    })
  );

  grip.children.push(
    am5.Rectangle.new(root, {
      fill: am5.color(0x000000),
      width: 3,
      height: scrollbarX.get("height"),
      x: am5.p50,
      centerX: am5.p50,
      y: am5.p50,
      centerY: am5.p50
    })
  );

  grip.setAll({
    maskContent: true
  });

  grip.events.on("pointerdown", function () {
    console.log("down");
  });
}

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/

function createSeries(name, field) {
  var series = chart.series.push(
    am5xy.SmoothedXLineSeries.new(root, {
      name: name,
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: field,
      categoryXField: "year",
      stacked: true,
      tooltip: am5.Tooltip.new(root, {
        pointerOrientation: "horizontal",
        labelText: "[bold]{name}[/]\n{categoryX}: {valueY}"
      })
    })
  );

  series.strokes.template.setAll({
    strokeWidth: 2
  });

  series.fills.template.setAll({
    fillOpacity: 0.5,
    visible: true
  });

  var sbseries = scrollbarX.chart.series.push(
    am5xy.LineSeries.new(root, {
      xAxis: sbxAxis,
      yAxis: sbyAxis,
      valueYField: field,
      categoryXField: "year"
    })
  );

  sbseries.data.setAll(data);
  series.data.setAll(data);
  series.appear(1000);
}

createSeries("Cars", "cars");
createSeries("Motorcycles", "motorcycles");
createSeries("Bicycles", "bicycles");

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
