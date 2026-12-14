---
title: "Individual legend item for each series data item"
source: "https://docs.amcharts.com/embeds/v5/individual-legend-item-for-each-series-data-item/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/individual-legend-item-for-each-column-in-series"]
---

A demo from the docs page "Individual legend item for each column in series" (get_doc(path: "tutorials/individual-legend-item-for-each-column-in-series")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    wheelY: "zoomXY",
    pinchZoomX: true,
    pinchZoomY: true,
    layout: root.verticalLayout
  })
);

chart.get("colors").set("step", 2);

// Create axes
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var xAxis = chart.xAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererX.new(root, { minGridDistance: 50 }),
    tooltip: am5.Tooltip.new(root, {})
  })
);

var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    renderer: am5xy.AxisRendererY.new(root, {}),
    tooltip: am5.Tooltip.new(root, {})
  })
);

// Create series
// https://docs.amcharts.com/v5/charts/xy-chart/series/
var series = chart.series.push(
  am5xy.LineSeries.new(root, {
    calculateAggregates: true,
    xAxis: xAxis,
    yAxis: yAxis,
    valueYField: "y",
    valueXField: "x",
    valueField: "value",
    categoryXField: "name"
  })
);

// Add bullet
// https://docs.amcharts.com/v5/charts/xy-chart/series/#bullets
var circleTemplate = am5.Template.new({});
series.bullets.push(function () {
  var graphics = am5.Circle.new(
    root,
    {
      fill: series.get("fill"),
      tooltipText: "[bold]{name}[/b]\nx: {x}, y: {y}, value: {value}"
    },
    circleTemplate
  );

  graphics.adapters.add("fill", function (fill, target) {
    return target.dataItem?.dataContext.fill;
  });

  return am5.Bullet.new(root, {
    sprite: graphics
  });
});

// Add heat rule
// https://docs.amcharts.com/v5/concepts/settings/heat-rules/
series.set("heatRules", [
  {
    target: circleTemplate,
    min: 3,
    max: 35,
    dataField: "value",
    key: "radius"
  }
]);

series.strokes.template.set("strokeOpacity", 0);

// Set data
var colors = am5.ColorSet.new(root, {});
var data = [
  {
    y: 10,
    x: 14,
    value: 59,
    name: "One",
    fill: colors.next()
  },
  {
    y: 5,
    x: 3,
    value: 50,
    name: "Two",
    fill: colors.next()
  },
  {
    y: -10,
    x: 8,
    value: 19,
    name: "Three",
    fill: colors.next()
  },
  {
    y: -6,
    x: 5,
    value: 65,
    name: "Four",
    fill: colors.next()
  },
  {
    y: 15,
    x: -4,
    value: 92,
    name: "Five",
    fill: colors.next()
  },
  {
    y: 13,
    x: 1,
    value: 8,
    name: "Six",
    fill: colors.next()
  },
  {
    y: 1,
    x: 6,
    value: 35,
    name: "Seven",
    fill: colors.next()
  }
];

series.data.setAll(data);

// Add legend
var legend = chart.children.push(
  am5.Legend.new(root, {
    centerX: am5.percent(50),
    x: am5.percent(50),
    nameField: "name",
    fillField: "fill"
  })
);

legend.itemContainers.template.set("cursorOverStyle", "pointer");

legend.itemContainers.template.events.on("click", function (e) {
  am5.array.each(series.dataItems, function (dataItem) {
    var dataContext = dataItem.dataContext;
    var legendDataItem = e.target.dataItem;
    if (legendDataItem) {
      var legendDataContext = legendDataItem.dataContext;
      if (dataContext == legendDataContext) {
        if (dataItem.get("visible")) {
          dataItem.hide();
          legendDataItem.get("itemContainer").set("disabled", true);
        } else {
          dataItem.show();
          legendDataItem.get("itemContainer").set("disabled", false);
        }
      }
    }
  });
});

legend.itemContainers.template.events.on("pointerover", function (e) {
  am5.array.each(series.dataItems, function (dataItem) {
    var dataContext = dataItem.dataContext;
    var legendDataItem = e.target.dataItem;
    if (legendDataItem) {
      var legendDataContext = legendDataItem.dataContext;
      if (dataContext == legendDataContext) {
        var bullets = dataItem.bullets;
        if (bullets) {
          let sprite = bullets[0].get("sprite");
          if (sprite) {
            sprite.hover();
          }
        }
      }
    }
  });
});

legend.itemContainers.template.events.on("pointerout", function (e) {
  am5.array.each(series.dataItems, function (dataItem) {
    var dataContext = dataItem.dataContext;
    var legendDataItem = e.target.dataItem;
    if (legendDataItem) {
      var legendDataContext = legendDataItem.dataContext;
      if (dataContext == legendDataContext) {
        var bullets = dataItem.bullets;
        if (bullets) {
          let sprite = bullets[0].get("sprite");
          if (sprite) {
            sprite.unhover();
          }
        }
      }
    }
  });
});

legend.data.setAll(data);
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
