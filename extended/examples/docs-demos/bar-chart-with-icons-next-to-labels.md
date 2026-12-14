---
title: "Bar Chart with icons next to labels"
source: "https://docs.amcharts.com/embeds/v5/bar-chart-with-icons-next-to-labels/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/bar-chart-with-icons-on-columns-and-axis"]
---

A demo from the docs page "Bar chart with icons on columns and axis" (get_doc(path: "tutorials/bar-chart-with-icons-on-columns-and-axis")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    panX: false,
    panY: false,
    wheelX: "panX",
    wheelY: "zoomX",
    layout: root.verticalLayout
  })
);

// Add legend
// https://docs.amcharts.com/v5/charts/xy-chart/legend-xy-series/
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerX: am5.p50,
    x: am5.p50
  })
);

// Data
var data = [
  {
    year: "2017",
    income: 23.5,
    path1: "M 18 6 L 18 24 L 13 19 M 18 24 L 23 19",
    path2: "M 15 6 L 15 22 M 21 12 L 15 6 L 9 12 M 3 2 L 27 2 L 27 27 L 3 27 L 3 2"
  },
  {
    year: "2018",
    income: 26.2,
    path1: "M 18 6 L 18 24 L 13 19 M 18 24 L 23 19",
    path2:
      "M 7 15 L 23 15 M 20 12 L 23 15 L 20 18 M 10 18 L 7 15 L 10 12 M 3 2 L 27 2 L 27 27 L 3 27 L 3 2"
  },
  {
    year: "2019",
    income: 30.1,
    path1: "M 18 6 L 18 24 L 13 19 M 18 24 L 23 19",
    path2:
      "M 7 15 L 23 15 M 20 12 L 23 15 L 20 18 M 10 18 L 7 15 L 10 12 M 3 2 L 27 2 L 27 27 L 3 27 L 3 2"
  },
  {
    year: "2020",
    income: 29.5,
    path1: "M 18 6 L 18 24 M 23 11 L 18 6 L 13 11",
    path2:
      "M 7 15 L 23 15 M 20 12 L 23 15 L 20 18 M 10 18 L 7 15 L 10 12 M 3 2 L 27 2 L 27 27 L 3 27 L 3 2"
  },
  {
    year: "2021",
    income: 24.6,
    path1: "M 18 6 L 18 24 M 23 11 L 18 6 L 13 11",
    path2:
      "M 7 15 L 23 15 M 20 12 L 23 15 L 20 18 M 10 18 L 7 15 L 10 12 M 3 2 L 27 2 L 27 27 L 3 27 L 3 2"
  }
];

var yRenderer = am5xy.AxisRendererY.new(root, {
  inversed: true,
  cellStartLocation: 0.1,
  cellEndLocation: 0.9
});

// Adds space for the bullet
yRenderer.labels.template.set("paddingLeft", 30);

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var yAxis = chart.yAxes.push(
  am5xy.CategoryAxis.new(root, {
    categoryField: "year",
    renderer: yRenderer,
    bullet: function (root, axis, dataItem) {
      var sprite = am5.Graphics.new(root, {
        centerY: am5.p50,
        centerX: 0,
        stroke: am5.color(0x000000),
        strokeWidth: 1,
        strokeOpacity: 1,
        svgPath: dataItem.dataContext.path2
      });

      var label = dataItem.get("label");

      // Moves icon to the left of the label
      label.events.on("boundschanged", function () {
        sprite.set("centerX", label.width());
      });

      return am5xy.AxisBullet.new(root, {
        location: 0.5,
        sprite: sprite
      });
    }
  })
);

yAxis.data.setAll(data);

var xAxis = chart.xAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererX.new(root, {
      strokeOpacity: 0.1
    }),

    min: 0
  })
);

// Add series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
function createSeries(field, name) {
  var series = chart.series.push(
    am5xy.ColumnSeries.new(root, {
      name: name,
      xAxis: xAxis,
      yAxis: yAxis,
      valueXField: field,
      categoryYField: "year",
      sequencedInterpolation: true,
      tooltip: am5.Tooltip.new(root, {
        pointerOrientation: "horizontal",
        labelText: "[bold]{name}[/]\n{categoryY}: {valueX}"
      })
    })
  );

  series.columns.template.setAll({
    height: am5.p100,
    strokeOpacity: 0,
    cornerRadiusTR: 50,
    cornerRadiusBR: 50,
    height: am5.percent(50)
  });

  series.bullets.push(function (root, series, dataItem) {
    const container = am5.Container.new(root, {
      layout: root.horizontalLayout
    });

    container.children.push(
      am5.Label.new(root, {
        centerY: am5.p50,
        text: "{valueX}",
        populateText: true
      })
    );

    var icon = container.children.push(
      am5.Graphics.new(root, {
        centerX: am5.p100,
        centerY: am5.p50,
        svgPath: dataItem.dataContext.path1,
        stroke: am5.color(0x000000),
        strokeWidth: 1,
        strokeOpacity: 1
      })
    );

    return am5.Bullet.new(root, {
      locationX: 1,
      locationY: 0.5,
      sprite: container
    });
  });

  series.data.setAll(data);
  series.appear();

  return series;
}

createSeries("income", "Income");

// Add cursor
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
var cursor = chart.set(
  "cursor",
  am5xy.XYCursor.new(root, {
    behavior: "zoomY"
  })
);

cursor.lineY.set("forceHidden", true);
cursor.lineX.set("forceHidden", true);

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
