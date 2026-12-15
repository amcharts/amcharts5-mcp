---
title: "Handling bullet masking"
source: "https://docs.amcharts.com/v5/tutorials/handling-bullet-masking/"
scraped: "2026-12-15"
---

This tutorial is a collection of techniques that can be used to tackle various approaches to masking of bullets on an XY chart.

## Default behavior

By default, an XY chart will contain all plots, including bullets within its plot area.

This means that if bullets extent beyond plot area edge, they'll be cut off.

![Line chart with bullets cut off at the plot area edges](https://docs.amcharts.com/v5/images/tutorials/handling-bullet-masking/chrome_2022-08-09_09-51-30-1024x588.png)

## Unmasking bullets

### Disabling the bullet mask

To disable bullet masking, set `maskBullets` to `false` in your series settings:

TypeScript:

```ts
let series = chart.series.push(am5xy.ColumnSeries.new(root, { 
  xAxis: xAxis, 
  yAxis: yAxis, 
  valueYField: field, 
  valueXField: "date",
  maskBullets: false
}));
```

JavaScript:

```js
var series = chart.series.push(am5xy.ColumnSeries.new(root, { 
  xAxis: xAxis, 
  yAxis: yAxis, 
  valueYField: field, 
  valueXField: "date",
  maskBullets: false
}));
```

![Line chart with edge bullets shown in full over the plot area edges](https://docs.amcharts.com/v5/images/tutorials/handling-bullet-masking/maskBullets_false-1-1024x588.png)

If our chart did not have zoom capabilities, we'd be all set.

However, if the chart can be zoomed, we'll need to do some further tweaks. Read on.

### Out-of-bounds bullets

Now that we have disabled bullet masking, they're no longer constrained to plot container, which could lead to visual issues when chart is zoomed.

![Zoomed line chart with bullets drawn outside the plot area, beside the axes](https://docs.amcharts.com/v5/images/tutorials/handling-bullet-masking/out-of-bounds-bullets-1024x588.png)

Since version 5.25.2, set `maskBullets` to `"hide"`. Bullets at the edge are shown in full, and those attached to a point outside the axes are hidden:

TypeScript:

```ts
series.set("maskBullets", "hide");
```

JavaScript:

```js
series.set("maskBullets", "hide");
```

In earlier versions, we can use bullet element's events to capture the moment when its X coordinate changes, then check if it falls within plot container, and hide or show it accordingly.

TypeScript:

```ts
series.bullets.push(function () {
  let circle = am5.Circle.new(root, {
    radius: 8,
    fill: series.get("fill"),
    stroke: am5.color(0xffffff),
    strokeWidth: 2
  });
  
  circle.on("x", function(x, circle) {
    if ((x < 0) || (x > chart.plotContainer.width())) {
      circle.hide(0)
    }
    else {
      circle.show(0)
    }
  });
  
  return am5.Bullet.new(root, {
    sprite: circle
  });
});
```

JavaScript:

```js
series.bullets.push(function () {
  var circle = am5.Circle.new(root, {
    radius: 8,
    fill: series.get("fill"),
    stroke: am5.color(0xffffff),
    strokeWidth: 2
  });
  
  circle.on("x", function(x, circle) {
    if ((x < 0) || (x > chart.plotContainer.width())) {
      circle.hide(0)
    }
    else {
      circle.show(0)
    }
  });
  
  return am5.Bullet.new(root, {
    sprite: circle
  });
});
```

![Zoomed line chart with bullets outside the plot area hidden](https://docs.amcharts.com/v5/images/tutorials/handling-bullet-masking/bullets_hiding_by_x-1024x588.png)

Example: [Hiding unmasked bullets by their X coordinate](https://docs.amcharts.com/embeds/v5/hiding-unmasked-bullets-by-their-x-coordinate/). Its code: get_example(path: "examples/docs-demos/hiding-unmasked-bullets-by-their-x-coordinate").

## Padding plot area

Another approach for dealing for bullets that get clipped because they're too close to the edge of the plot container, is to slightly increase the scale of axis.

This can be achieve with axis' `extraMin` and `extraMax` settings, that indicate how to [relatively expand its scale](https://docs.amcharts.com/v5/charts/xy-chart/axes/value-axis/#relative-scope-extension).

These settings will work on both value and date axes.

TypeScript:

```ts
let yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    extraMin: 0.05,
    extraMax: 0.05,
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);
```

JavaScript:

```js
var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    extraMin: 0.05,
    extraMax: 0.05,
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);
```

![Line chart with extra space around the data, all bullets clear of the edges](https://docs.amcharts.com/v5/images/tutorials/handling-bullet-masking/axis_extra_min-1024x588.png)

Example: [Relatively expanding axis scale](https://docs.amcharts.com/embeds/v5/relatively-expanding-axis-scale/). Its code: get_example(path: "examples/docs-demos/relatively-expanding-axis-scale").
