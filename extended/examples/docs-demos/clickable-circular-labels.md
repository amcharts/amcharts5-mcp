---
title: "Clickable circular labels"
source: "https://docs.amcharts.com/embeds/v5/clickable-circular-labels/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/clickable-circular-labels"]
---

A demo from the docs page "Clickable circular labels" (get_doc(path: "tutorials/clickable-circular-labels")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
// https://docs.amcharts.com/v5/charts/radar-chart/
var chart = root.container.children.push(
  am5radar.RadarChart.new(root, {
    panX: false,
    panY: false,
    wheelX: "panX",
    wheelY: "zoomX"
  })
);

// Add cursor
// https://docs.amcharts.com/v5/charts/radar-chart/#cursor
var cursor = chart.set(
  "cursor",
  am5radar.RadarCursor.new(root, {
    behavior: "zoomX"
  })
);

cursor.lineY.set("visible", false);

// Create axes and their renderers
// https://docs.amcharts.com/v5/charts/radar-chart/#adding-axes
var xAxis = chart.xAxes.push(
  am5xy.DateAxis.new(root, {
    maxDeviation: 0.1,
    groupData: false,
    baseInterval: {
      timeUnit: "month",
      count: 1
    },

    renderer: am5radar.AxisRendererCircular.new(root, {
      minGridDistance: 50
    }),

    tooltip: am5.Tooltip.new(root, {})
  })
);

// adds a slice under the label
xAxis.get("renderer").labels.template.setup = function (label) {
  var slice = label.set(
    "background",
    am5.Slice.new(root, {
      fill: am5.color(0x000000),
      fillOpacity: 0,
      cursorOverStyle: "pointer"
    })
  );

  label.on("labelAngle", function () {
    slice.markDirtyKey("radius");
  });

  slice.adapters.add("radius", function (radius, target) {
    // make text non-interactive
    label.text.set("forceInactive", true);
    // remove if it's range
    if (label.dataItem?.get("isRange")) {
      label.set("background", undefined);
    }
    return label.getPrivate("radius") + 30;
  });

  slice.adapters.add("startAngle", function (startAngle, target) {
    return label.get("labelAngle") - (xAxis.getCellWidthPosition() * 360) / 2;
  });

  slice.adapters.add("arc", function (startAngle, target) {
    return xAxis.getCellWidthPosition() * 360;
  });

  slice.adapters.add("innerRadius", function (innerRadius, target) {
    return xAxis.get("renderer").getPrivate("radius");
  });
};

xAxis.get("renderer").labels.template.events.on("click", function (event) {
  console.log(event.target.dataItem?.get("label").text.get("text"));
});

var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5radar.AxisRendererRadial.new(root, {})
  })
);

// Create series
// https://docs.amcharts.com/v5/charts/radar-chart/#adding-series
function createSeries(name, field) {
  var series = chart.series.push(
    am5radar.RadarLineSeries.new(root, {
      name: name,
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: field,
      valueXField: "date",
      tooltip: am5.Tooltip.new(root, {
        labelText: "{valueY}"
      })
    })
  );

  series.bullets.push(function () {
    return am5.Bullet.new(root, {
      sprite: am5.Circle.new(root, {
        radius: 5,
        fill: series.get("fill")
      })
    });
  });

  return series;
}

var series1 = createSeries("Series #1", "value1");
var series2 = createSeries("Series #2", "value2");

// Add scrollbars
chart.set("scrollbarX", am5.Scrollbar.new(root, { orientation: "horizontal" }));
chart.set("scrollbarY", am5.Scrollbar.new(root, { orientation: "vertical" }));

// Generate and set data
// https://docs.amcharts.com/v5/charts/radar-chart/#setting-data
var data = [
  {
    date: 1704114995289,
    value1: 492,
    value2: 616
  },
  {
    date: 1706793395289,
    value1: 540,
    value2: 645
  },
  {
    date: 1709298995289,
    value1: 575,
    value2: 609
  },
  {
    date: 1711977395289,
    value1: 549,
    value2: 620
  },
  {
    date: 1714569395289,
    value1: 553,
    value2: 658
  },
  {
    date: 1717247795289,
    value1: 549,
    value2: 649
  },
  {
    date: 1719839795289,
    value1: 562,
    value2: 599
  },
  {
    date: 1722518195289,
    value1: 530,
    value2: 598
  },
  {
    date: 1725196595289,
    value1: 569,
    value2: 634
  },
  {
    date: 1727788595290,
    value1: 618,
    value2: 655
  },
  {
    date: 1730466995290,
    value1: 620,
    value2: 673
  },
  {
    date: 1733058995290,
    value1: 592,
    value2: 641
  }
];

var value1 = 500;
var value2 = 600;

series1.data.setAll(data);
series2.data.setAll(data);

// Animate chart and series in
// https://docs.amcharts.com/v5/concepts/animations/#initial-animation
series1.appear(1000);
series2.appear(1000);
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
- https://cdn.amcharts.com/lib/5/radar.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
