---
title: "Column labels as categories"
source: "https://docs.amcharts.com/v5/tutorials/column-labels-as-categories/"
scraped: "2026-12-14"
---

This tutorial will explain how individual column labels (bullets) can be used as Category axis labels.

## The task

During the course of this tutorial, we are going to give a fairly basic clustered column chart a makeup.

![Clustered column chart with year labels below the columns](https://docs.amcharts.com/v5/images/tutorials/column-labels-as-categories/chrome_2019-04-02_21-47-33-1024x587.png "Starting point")

![Clustered column chart with years at the top and rotated region names under each column](https://docs.amcharts.com/v5/images/tutorials/column-labels-as-categories/2019-04-02_21-48-01-1024x587.png "Target")

Let's do this step by step.

## Moving categories up

First task is to move those year categories up top.

To do so, we need to first put category labels inside the plot area as well as align them to top. While we're at it, let's also make them larger.

We're going to set labels' `dy` setting (vertical shift) to move them upwards by the height of the chart's plot container, and set it again whenever the size of the plot container changes.

TypeScript:

```ts
xAxis.get("renderer").labels.template.setAll({
  inside: true,
  fontSize: 22
});

chart.plotContainer.events.on("boundschanged", function() {
  xAxis.get("renderer").labels.template.set("dy", -chart.plotContainer.height());
});
```

JavaScript:

```js
xAxis.get("renderer").labels.template.setAll({
  inside: true,
  fontSize: 22
});

chart.plotContainer.events.on("boundschanged", function() {
  xAxis.get("renderer").labels.template.set("dy", -chart.plotContainer.height());
});
```

![Clustered column chart with year labels moved to the top of the plot area](https://docs.amcharts.com/v5/images/tutorials/column-labels-as-categories/2019-04-02_21-57-42-1024x587.png)

Notice how putting labels inside plot area frees up the space they previously occupied.

## Label bullets

To add labels to columns we use [bullets](https://docs.amcharts.com/v5/concepts/common-elements/bullets/).

We're going to add those to our Column series, have them rotated and displaying series name.

To move the bullet to the bottom of the column, we're going to set bullet's `locationY: 0`.

We'll also rotate the label, so it's vertical. How settings `rotation`, `centerX`, and `centerY` work together is [explained here](https://docs.amcharts.com/v5/charts/xy-chart/axes/#label-rotation).

TypeScript:

```ts
series.bullets.push(function () {
  return am5.Bullet.new(root, {
    locationY: 0,
    sprite: am5.Label.new(root, {
      text: "{name}",
      fill: am5.color(0x000000),
      centerY: am5.p50,
      centerX: am5.p0,
      populateText: true,
      rotation: 90
    })
  });
});
```

JavaScript:

```js
series.bullets.push(function () {
  return am5.Bullet.new(root, {
    locationY: 0,
    sprite: am5.Label.new(root, {
      text: "{name}",
      fill: am5.color(0x000000),
      centerY: am5.p50,
      centerX: am5.p0,
      populateText: true,
      rotation: 90
    })
  });
});
```

![Clustered column chart with years at the top and no region labels visible](https://docs.amcharts.com/v5/images/tutorials/column-labels-as-categories/2019-04-02_22-20-30-1024x587.png)

OK, now were did the labels go?

There are two things: now that they are outside and there is no space at the bottom of the chart, they do not fit.

Another thing is that whole plot area is masked, so any bullet "protruding" from it is effectively immediately.

We'll need to fix that by setting fixed `height` for our X-axis, as well as [unmasking bullets](https://docs.amcharts.com/v5/concepts/common-elements/bullets/#bullet-masking).

TypeScript:

```ts
let xAxis = chart.xAxes.push(am5xy.CategoryAxis.new(root, {
  categoryField: "year",
  height: 100, // <-- set fixed height of the axis
  renderer: am5xy.AxisRendererX.new(root, {
    cellStartLocation: 0.1,
    cellEndLocation: 0.9
  }),
  tooltip: am5.Tooltip.new(root, {})
}));

// ...

let series = chart.series.push(am5xy.ColumnSeries.new(root, {
  name: name,
  xAxis: xAxis,
  yAxis: yAxis,
  valueYField: fieldName,
  categoryXField: "year",
  maskBullets: false // <-- unmask bullets
}));
```

JavaScript:

```js
var xAxis = chart.xAxes.push(am5xy.CategoryAxis.new(root, {
  categoryField: "year",
  height: 100, // <-- set fixed height of the axis
  renderer: am5xy.AxisRendererX.new(root, {
    cellStartLocation: 0.1,
    cellEndLocation: 0.9
  }),
  tooltip: am5.Tooltip.new(root, {})
}));

// ...

var series = chart.series.push(am5xy.ColumnSeries.new(root, {
  name: name,
  xAxis: xAxis,
  yAxis: yAxis,
  valueYField: fieldName,
  categoryXField: "year",
  maskBullets: false // <-- unmask bullets
}));
```

![Clustered column chart with rotated region names now visible under each column](https://docs.amcharts.com/v5/images/tutorials/column-labels-as-categories/2019-04-02_22-39-34-1024x587.png)

All done.

## Working example

Example: [Moving category labels to the top of the chart](https://docs.amcharts.com/embeds/v5/moving-category-labels-to-the-top-of-the-chart/). Its code: get_example(path: "examples/docs-demos/moving-category-labels-to-the-top-of-the-chart").
