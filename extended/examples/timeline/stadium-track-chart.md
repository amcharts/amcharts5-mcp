---
title: "Stadium Track Chart"
source: "https://www.amcharts.com/demos/stadium-track-chart/"
category: "timeline"
scraped: "2026-12-14"
---

Six values as a race: each runner has a lane on an oval track, and their bar runs from the start line around the oval as far as their value takes it. Photos in the middle name the runners.

When a race track works: Drawing a ranking as a race makes it feel like one: who is ahead, and by how much, reads at a glance. It suits a handful of contestants with one number each, and a maximum to race towards, here 1,000 for a full lap.

Good for:
- Contests, challenges and leaderboards
- Progress towards a goal, like steps or sales
- Campaign pages and team screens

Think twice when:
- Precise comparisons: a bar chart is easier to read
- More than eight runners: the lanes get thin
- Values with no maximum to race towards

Prompt: Create a stadium track chart: an oval running track with one lane per runner, where each runner’s value is a bar running round their lane from the start line. In the middle, a legend shows a photo of each runner; pointing at one lights up their bar. Use the amCharts 5 library with its ResponsiveMax theme.

The demo's page on amcharts.com adds controls that are not part of this code: Full lap, Bar opacity, Distance markers.

## JavaScript

```javascript
var root = am5.Root.new("chartdiv");

// Set themes
// https://docs.amcharts.com/v5/concepts/themes/
root.setThemes([
  am5themes_Animated.new(root),
  am5themes_ResponsiveMax.new(root)
]);

// Create chart
var chart = root.container.children.push(am5timeline.CurveChart.new(root, {
  wheelY: "zoomX" // the mouse wheel zooms along the track
}));

// The track's markings (the lines, the names and distances, the bars and dots) in the theme's background color: white,
// or dark in dark mode, where the theme makes the lanes lighter
var markColor = root.interfaceColors.get("background");

var narrow = root.width() <= 400; // a phone: the track is small, so the names and photos are smaller too

var yRenderer = am5timeline.AxisRendererCurveY.new(root, {
  axisLength: 250,     // the lanes take 250px across the track
  minGridDistance: 10, // lanes close together: let every name show
  axisLocation: 0      // the lane names sit where the track starts
})

yRenderer.labels.template.setAll({
  fontSize: narrow ? 8 : 11, // small text...
  layer: 30,        // ...drawn on layer 30, over the track...
  fill: markColor,  // ...in the markings' color
  fontWeight: "bold",
  centerX: am5.p100
});

yRenderer.grid.template.setAll({
  stroke: markColor, // lines between the lanes...
  strokeOpacity: 1,  // ...fully opaque...
  layer: 30          // ...over the track
})

// the lanes: each in its own color of the theme, set in the axis's fillRule below
yRenderer.axisFills.template.setAll({
  forceHidden: false, // shown even if a theme hides axis fills...
  fillOpacity: 1,     // ...solid
  visible: true
});

// Create axes and their renderers
var xRenderer = am5timeline.AxisRendererCurveX.new(root, {
  yRenderer: yRenderer,
  rotateLabels: true,          // the labels turn with the track
  points: getPoints(),         // the track's shape, from getPoints at the bottom
  minGridDistance: 200,        // at least 200px between the distance marks
  stroke: root.interfaceColors.get("alternativeBackground"), // a band along the track, in the theme's text color...
  strokeOpacity: 0.1, // ...faint...
  strokeWidth: 20     // ...and 20px wide
});

xRenderer.grid.template.setAll({
  stroke: markColor, // distance lines across the lanes...
  strokeOpacity: 1,  // ...fully opaque...
  layer: 30          // ...over the track
})

xRenderer.labels.template.setAll({
  maxPosition: 0.98, // no label at the very end, where the loop meets its start
  fontSize: 13,
  layer: 30,         // over the track
  fill: markColor,   // in the markings' color
  fontWeight: "bold",
  centerY: am5.p100
});

// centers each label across the lanes: half the 250px axis length, scaled with the chart
xRenderer.labels.template.adapters.add("centerX", function (centerX, target) {
  return 125 * xRenderer.getPrivate("scale");
})

// a quarter turn more, so the labels read across the track
xRenderer.labels.template.adapters.add("rotation", function (rotation, target) {
  return rotation + 90;
})

var yAxis = chart.yAxes.push(am5xy.CategoryAxis.new(root, {
  categoryField: "name",
  renderer: yRenderer,
  // every lane gets a fill, not only every other one, each in the next color of the chart's color set
  fillRule: function (dataItem) {
    const axisFill = dataItem.get("axisFill");
    if (axisFill) {
      axisFill.setAll({
        visible: true,
        fill: chart.get("colors").getIndex(yAxis.dataItems.indexOf(dataItem))
      });
    }
  }
}));

var xAxis = chart.xAxes.push(am5xy.ValueAxis.new(root, {
  renderer: xRenderer,
  min: 0,            // the track runs from 0...
  max: 1000,         // ...to 1,000...
  strictMinMax: true // ...exactly, with no rounding to nicer numbers
}));

var series = chart.series.push(am5timeline.CurveColumnSeries.new(root, {
  maskBullets: false, // the dots aren't cut off at the plot's edge
  xAxis: xAxis,
  yAxis: yAxis,
  valueXField: "value",
  categoryYField: "name",
  tooltip: am5.Tooltip.new(root, {})
}))

series.columns.template.setAll({
  fill: markColor,   // bars in the markings' color...
  strokeOpacity: 0,  // ...with no outline...
  fillOpacity: 0.5,  // ...half see-through...
  layer: 30,         // ...over the track
  tooltipText: "{categoryY}: {valueX}" // hover a bar for the runner and the distance
});

series.columns.template.states.create("hover", {
  fillOpacity: 1 // solid under the pointer
});

// a dot at the end of each bar
series.bullets.push(function (root, series, dataItem) {
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: 5, // a 5px dot
      fillOpacity: 1,
      fill: markColor
    })
  })
})

var data = [{ name: "Chandler", file: "https://www.amcharts.com/static/assets/timeline/chandler.jpg", track: 1, value: 450 }, { name: "Ross", file: "https://www.amcharts.com/static/assets/timeline/ross.jpg", track: 2, value: 650 }, { name: "Joey", file: "https://www.amcharts.com/static/assets/timeline/joey.jpg", track: 3, value: 578 }, { name: "Monica", file: "https://www.amcharts.com/static/assets/timeline/monica.jpg", track: 4, value: 730 }, { name: "Phoebe", file: "https://www.amcharts.com/static/assets/timeline/phoebe.jpg", track: 5, value: 490 }, { name: "Rachel", file: "https://www.amcharts.com/static/assets/timeline/rachel.jpg", track: 6, value: 532 }];
yAxis.data.setAll(data);
series.data.setAll(data);
series.appear(3000, 100); // the bars grow over 3 seconds

// Add the legend: each runner's photo and name, in the middle of the track
// https://docs.amcharts.com/v5/charts/xy-chart/legend-xy-series/
var photoSize = narrow ? 22 : 30; // in pixels
var legend = chart.curveContainer.children.push(am5.Legend.new(root, {
  centerX: am5.p50,       // in the middle of the track...
  centerY: am5.p50,       // ...both ways
  useDefaultMarker: true, // plain markers, swapped for the photos below
  nameField: "categoryY", // the names come from each bar's category
  maxWidth: narrow ? 180 : 350 // more runners wrap to a new row: four a row, two on a phone
}));

legend.valueLabels.template.setAll({
  forceHidden: true
});

// each legend marker shows the runner's photo instead of a color square
legend.markers.template.setup = function (marker) {
  marker.events.on("dataitemchanged", function () {
    var dataItem = marker.dataItem
    var seriesDataItem = dataItem.dataContext;
    var picture = marker.children.push(am5.Picture.new(root, {
      width: photoSize, // a square photo
      height: photoSize,
      src: seriesDataItem.dataContext.file
    }));

    marker.set("width", photoSize); // the marker as big as the photo
    marker.set("height", photoSize);

    // Round photos
    marker.set("mask", am5.Circle.new(root, {
      radius: photoSize / 2,
      x: photoSize / 2,
      y: photoSize / 2 // centered on the photo
    }));

    dataItem.on("markerRectangle", function (rectangle) {
      rectangle.set("forceHidden", true); // hide the default color square
    })
  });
}

// pointing at a name in the legend highlights that runner's bar
legend.itemContainers.template.events.on("pointerover", function (e) {
  var seriesDataItem = e.target.dataItem.dataContext;
  if (seriesDataItem) {
    var graphics = seriesDataItem.get("graphics"); // the runner's bar
    if (graphics) {
      graphics.hover(); // show the bar's hover state
    }
  }
});

legend.itemContainers.template.events.on("pointerout", function (e) {
  var seriesDataItem = e.target.dataItem.dataContext;
  if (seriesDataItem) {
    var graphics = seriesDataItem.get("graphics");
    if (graphics) {
      graphics.unhover();
    }
  }
});

legend.data.setAll(series.dataItems);

// Accessibility: keyboard and screen reader support
// https://docs.amcharts.com/v5/concepts/accessibility/
chart.setAll({
  focusable: true, // Tab reaches the chart, and a screen reader names it
  ariaLabel: "Stadium track chart of six runners' values from 0 to 1,000, each a bar in its own lane running around an oval track: Monica 730, Ross 650, Joey 578, Rachel 532, Phoebe 490 and Chandler 450. Tab to the bars, then move between the runners with the up and down arrow keys"
});
// the bars: one Tab stop (a focusable group), the arrow keys step through them
series.columns.template.setAll({
  focusable: true,
  focusableGroup: "runners",
  // no hoverOnFocus: a focused bar's tooltip would show in the middle of the oval, away from the bar
  ariaLabel: "{categoryY}: {valueX}"
});
// the legend: one Tab stop too, after the bars; the arrow keys step through its items, and Enter hides or shows one
legend.itemContainers.template.setAll({
  focusableGroup: "legend",
  tabindexOrder: 10 // the chart's parts are focused in this order, from low to high (0 if not set)
});

// the track's shape for the X axis to follow: two straights joined by half circles
function getPoints() {
  var points = [];
  var radius = 300;                 // the curves' radius, in the same units as the points
  points.push({ x: 0, y: -300 });   // the top straight...
  points.push({ x: 300, y: -300 }); // ...from the middle to the right

  // the right half circle, in 50 steps
  for (var k = 1; k < 50; k++) {
    var angle = -180 - k / 50 * 180;
    points.push({ y: radius * am5.math.cos(angle), x: 300 + radius * am5.math.sin(angle) });
  }

  points.push({ x: -300, y: 300 }); // the bottom straight, to the left

  // the left half circle, back up to the top
  for (var k = 1; k < 50; k++) {
    var angle = -k / 50 * 180;
    points.push({ y: radius * am5.math.cos(angle), x: -300 + radius * am5.math.sin(angle) });
  }
  points.push({ x: 0, y: -300 }); // close the loop
  return points;
}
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
- https://cdn.amcharts.com/lib/5/timeline.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
- https://cdn.amcharts.com/lib/5/themes/ResponsiveMax.js
