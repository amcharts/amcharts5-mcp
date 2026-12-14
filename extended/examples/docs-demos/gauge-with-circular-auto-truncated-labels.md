---
title: "Gauge with circular auto-truncated labels"
source: "https://docs.amcharts.com/embeds/v5/gauge-with-circular-auto-truncated-labels/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/gauge-with-circular-auto-truncated-labels"]
---

A demo from the docs page "Gauge with circular auto-truncated labels" (get_doc(path: "tutorials/gauge-with-circular-auto-truncated-labels")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Set themes
// https://docs.amcharts.com/v5/concepts/themes/
root.setThemes([am5themes_Animated.new(root)]);

// Create chart
// https://docs.amcharts.com/v5/charts/radar-chart/
var chart = root.container.children.push(
  am5radar.RadarChart.new(root, {
    startAngle: -180,
    endAngle: 0
  })
);

// Create axis and its renderer
// https://docs.amcharts.com/v5/charts/radar-chart/gauge-charts/#axes
var axisRenderer = am5radar.AxisRendererCircular.new(root, {
  innerRadius: -30
});

axisRenderer.grid.template.setAll({
  forceHidden: true
});

axisRenderer.ticks.template.setAll({
  visible: true,
  strokeOpacity: 1
});

var xAxis = chart.xAxes.push(
  am5xy.ValueAxis.new(root, {
    min: 0,
    max: 100,
    strictMinMax: true,
    renderer: axisRenderer
  })
);

// Responsive font size
axisRenderer.labels.template.onPrivate("radius", function (size) {
  var radius = axisRenderer.getPrivate("radius");
  var fontSize = Math.min(20, radius / 10);
  axisRenderer.labels.template.set("fontSize", fontSize);
});

// Add clock hand
// https://docs.amcharts.com/v5/charts/radar-chart/gauge-charts/#clock-hands
var axisDataItem = xAxis.makeDataItem({});

var clockHand = am5radar.ClockHand.new(root, {
  pinRadius: am5.percent(7),
  radius: am5.percent(80),
  bottomWidth: 20
});

var bullet = axisDataItem.set(
  "bullet",
  am5xy.AxisBullet.new(root, {
    sprite: clockHand
  })
);

xAxis.createAxisRange(axisDataItem);

var label = chart.radarContainer.children.push(
  am5.Label.new(root, {
    fill: am5.color(0x000000),
    centerX: am5.percent(50),
    textAlign: "center",
    centerY: am5.percent(50),
    fontSize: "2em"
  })
);

axisDataItem.set("value", 2);

bullet.get("sprite").on("rotation", function () {
  var value = axisDataItem.get("value");
  var text = Math.round(axisDataItem.get("value")).toString();
  var fill = am5.color(0x000000);
  xAxis.axisRanges.each(function (axisRange) {
    if (value > axisRange.get("value") && value <= axisRange.get("endValue")) {
      fill = axisRange.get("axisFill").get("fill");
    }
  });
  clockHand.pin.animate({
    key: "fill",
    to: fill,
    duration: 500,
    easing: am5.ease.out(am5.ease.cubic)
  });

  clockHand.hand.animate({
    key: "fill",
    to: fill,
    duration: 500,
    easing: am5.ease.out(am5.ease.cubic)
  });
});
setInterval(function () {
  axisDataItem.animate({
    key: "value",
    to: Math.random() * 90 - 1,
    duration: 500,
    easing: am5.ease.out(am5.ease.cubic)
  });
}, 5000);

chart.bulletsContainer.set("mask", undefined);

// Create axis ranges bands
// https://docs.amcharts.com/v5/charts/radar-chart/gauge-charts/#bands
var bandsData = [
  {
    title: "Safe",
    color: am5.color(0x4281a4),
    from: 0,
    to: 10
  },
  {
    title: "Low risk",
    color: am5.color(0x9cafb7),
    from: 10,
    to: 20
  },
  {
    title: "Medium risk",
    color: am5.color(0xead2ac),
    from: 20,
    to: 40
  },
  {
    title: "High risk",
    color: am5.color(0xe6b89c),
    from: 40,
    to: 70
  },
  {
    title: "Danger",
    color: am5.color(0xfe938c),
    from: 70,
    to: 100
  }
];

// Create tooltip for bands
var tooltip = am5.Tooltip.new(root, {
  getFillFromSprite: false,
  autoTextColor: false
});

tooltip.get("background").set("fill", am5.color(0x000000));
tooltip.label.set("fill", am5.color(0xffffff));

am5.array.each(bandsData, function (data) {
  var axisRange = xAxis.createAxisRange(xAxis.makeDataItem({}));
  var tick = axisRange.get("tick");
  if (tick) {
    tick.set("visible", false);
  }

  axisRange.setAll({
    value: data.from,
    endValue: data.to
  });

  axisRange.get("axisFill").setAll({
    visible: true,
    fill: data.color,
    tooltipText: data.title,
    fillOpacity: 1,
    tooltip: tooltip
  });

  axisRange.get("label").setAll({
    text: data.title,
    inside: true,
    tooltipPosition: "pointer",
    forceInactive: true,
    fill: root.interfaceColors.get("background") && am5.color(0x000000),
    fontWeight: "500",
    maxWidth: 20,
    oversizedBehavior: "truncate"
  });

  var label = axisRange.get("label");

  label.onPrivate("radius", function () {
    label.set("maxWidth", label.get("maxWidth"));
  });

  // Set maxWidth adapter on circular labels
  label.adapters.add("maxWidth", function (maxWidth, target) {
    var dataItem = target.dataItem;
    if (dataItem) {
      var value = dataItem.get("value", 0);
      var endValue = dataItem.get("endValue", 0);

      var position = xAxis.valueToPosition(value);
      var endPosition = xAxis.valueToPosition(endValue);

      var angle = axisRenderer.positionToAngle(position);
      var endAngle = axisRenderer.positionToAngle(endPosition);

      var radius = target.getPrivate("radius", 0);

      var arcLength = (2 * Math.PI * radius * Math.abs(endAngle - angle)) / 360 - 10;

      if (arcLength < 40) {
        target.set("forceHidden", true);
      } else {
        target.set("forceHidden", false);
      }

      return arcLength;
    }
  });
});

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
