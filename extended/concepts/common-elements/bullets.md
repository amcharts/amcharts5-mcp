---
title: "Bullets"
source: "https://docs.amcharts.com/v5/concepts/common-elements/bullets/"
scraped: "2026-12-23"
---

This tutorial will look into all aspects of using bullets on series.

## Creating a series bullet

Each series has a `bullets` property, which is a `List` of functions.

A function is responsible for returning a `Bullet` object.

Whenever series needs to create a bullet for a specific data item, it will call the function and expect it to return a new bullet, which then be displayed on actual chart.

So, creating a bullet involves pushing a custom function into series' `bullets` list:

TypeScript:

```ts
series.bullets.push(function(root) {
  return am5.Bullet.new(root, {});
});
```

JavaScript:

```js
series.bullets.push(function(root) {
  return am5.Bullet.new(root, {});
});
```

> **Note:** Bullet function receives a root object instance as a first parameter. Since bullets can be created in a lot of different places (e.g. external legend), make sure that we use the passed in object to avoid any anomalies.

## Bullet contents

Naturally, empty bullet is useless because it does not have anything to display, so we need to set its contents.

To do that, `Bullet` has a setting `sprite` which can be set to literally any other element: from something as simple as a `Circle` object to another full fledged chart.

TypeScript:

```ts
series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: 4,
      fill: series.get("fill")
    })
  });
});
```

JavaScript:

```js
series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: 4,
      fill: series.get("fill")
    })
  });
});
```

The above will create a bullet with a circle.

Please note that bullets can be complex and will not inherit series colors automatically, hence we need to explicitly set its color to series color.

Example: [Line series with bullets](https://docs.amcharts.com/embeds/v5/line-series-with-bullets/). Its code: get_example(path: "examples/docs-demos/line-series-with-bullets").

For an example of how to use images as bullets, refer to "[Images](https://docs.amcharts.com/v5/concepts/common-elements/images/#images-as-bullets)" tutorial.

## Adding directly to data item

It is possible to create bullets one by one, by adding them directly to the actual series' data items.

For that, series does have an `addBullet(dataItem, bullet)` method.

It accepts two parameters:

* `dataItem` - a series data item to add bullet to.
* `bullet` - an instance of `Bullet`. Note that this is not a bullet-creating function, but an actual `Bullet` instance.

There are three steps to the process:

1. Waiting for series to process data, i.e. its `datavalidated` event kicks in.
2. Finding series data item to add bullet to.
3. Adding the actual bullet using series method `addBullet()`.

### Waiting for data

In order for data items to be available, we need to wait until series finishes processing its data. For that we'll need to watch for its `datavalidated` event kicking in.

TypeScript:

```ts
series.events.once("datavalidated", function() {
  // Series data ready
});
```

JavaScript:

```js
series.events.once("datavalidated", function() {
  // Series data ready
});
```

### Finding the data item

We will use axis' method `getSeriesItem()` to get the data item from series at specific position in axis.

Before that

On a `DateAxis` we will use its method `dateToPosition()` to convert specific data/time to an axis position, we can then use in `getSeriesItem()`.

TypeScript:

```ts
series.events.once("datavalidated", function() {
  let axisPosition = xAxis.dateToPosition(new Date(2023, 5, 12));
  let seriesDataItem = xAxis.getSeriesItem(series, axisPosition, 0);
  // ...
});
```

JavaScript:

```js
series.events.once("datavalidated", function() {
  var axisPosition = xAxis.dateToPosition(new Date(2023, 5, 12));
  var seriesDataItem = xAxis.getSeriesItem(series, axisPosition, 0);
  // ...
});
```

Similarly, on a `CategoryAxis` we will use `categoryToPosition()` to find out what the position specific category is at.

TypeScript:

```ts
series.events.once("datavalidated", function() {
  let axisPosition = xAxis.categoryToPosition("Research");
  let seriesDataItem = xAxis.getSeriesItem(series, axisPosition, 0);
  // ...
});
```

JavaScript:

```js
series.events.once("datavalidated", function() {
  var axisPosition = xAxis.categoryToPosition("Research");
  var seriesDataItem = xAxis.getSeriesItem(series, axisPosition, 0);
  // ...
});
```

### Adding data item bullet

Now that we know the specific data item, we can use series' `addBullet()` method to add a bullet to it.

TypeScript:

```ts
series.events.once("datavalidated", function() {
  let axisPosition = xAxis.categoryToPosition("Research");
  let seriesDataItem = xAxis.getSeriesItem(series, axisPosition, 0);

  series.addBullet(seriesDataItem, am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: 10,
      fill: am5.color(0xffffff),
      stroke: series.get("stroke")
    });
  }));
});
```

JavaScript:

```js
series.events.once("datavalidated", function() {
  var axisPosition = xAxis.categoryToPosition("Research");
  var seriesDataItem = xAxis.getSeriesItem(series, axisPosition, 0);

  series.addBullet(seriesDataItem, am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: 10,
      fill: am5.color(0xffffff),
      stroke: series.get("stroke")
    });
  }));
});
```

Below example adds several bullets at specific points on chart:

Example: [Adding bullets at specific dates](https://docs.amcharts.com/embeds/v5/adding-bullets-at-specific-dates/). Its code: get_example(path: "examples/docs-demos/adding-bullets-at-specific-dates").

## Positioning

### By relative location

A `Bullet` object has two properties that help position them within the parent element/data item: `locationX` and `locationY`.

Those accept numeric values from `0` (zero) to `1` (one) indicating relative position within target element, with zero indicating beginning and one the end.

Some series (e.g. line series) do not have any dimension, so location settings will be ignored.

However in those series that do have elements with actual shapes (e.g. column series), location settings are super useful as it gives us flexibility over positioning of a bullet.

Let's put a `Label` bullet in the middle of a column in a column series:

TypeScript:

```ts
series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    locationX: 0.5,
    locationY: 0.5,
    sprite: am5.Label.new(root, {
      text: "{valueY}",
      centerX: am5.percent(50),
      centerY: am5.percent(50),
      populateText: true
    })
  });
});
```

JavaScript:

```js
series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    locationX: 0.5,
    locationY: 0.5,
    sprite: am5.Label.new(root, {
      text: "{valueY}",
      centerX: am5.percent(50),
      centerY: am5.percent(50),
      populateText: true
    })
  });
});
```

> **Note:** Please note the `populateText` use above. This is needed to force `Label` to populate data placeholders with actual data.

Example: [Column series with label bullets](https://docs.amcharts.com/embeds/v5/column-series-with-label-bullets/). Its code: get_example(path: "examples/docs-demos/column-series-with-label-bullets").

Some series are represented by a single line. For example `Chord`, `Sankey`, or `MapLineSeries`.

In those cases, only `locationX` or `locationY` is used. I.e. on a horizontal Sankey diagram, `locationX` will be used, and `locationY` will be ignored altogether.

### By data field

> **Important:** Positioning bullets by data fields works only on an `XYChart`.

Some XY series can have multiple values - like for instance Candlesticks have open, high, low, close. We can instruct the bullet to attach to that specific value by using bullet's `field` setting.

It accepts these values: `"open"`, `"high"`, `"low"`, `"value"` (default).

TypeScript:

```ts
series.bullets.push(function(root, series) {
  return am5.Bullet.new(root, {
    field: "open",
    sprite: am5.Circle.new(root, {
      radius: 8,
      stroke: am5.color(0x000000),
      strokeWidth: 4,
      fill: am5.color(0xffffff)
    })
  });
});
```

JavaScript:

```js
series.bullets.push(function(root, series) {
  return am5.Bullet.new(root, {
    field: "open",
    sprite: am5.Circle.new(root, {
      radius: 8,
      stroke: am5.color(0x000000),
      strokeWidth: 4,
      fill: am5.color(0xffffff)
    })
  });
});
```

> **Note:** Setting `field` makes the bullet completely ignore the `locationX` and `locationY` settings.

![Candlestick chart with circle bullets at each candle's open value](https://docs.amcharts.com/v5/images/concepts/common-elements/bullets/bullet_dield_open-1024x768.png "`field: 'open'`")

![Candlestick chart with circle bullets at each candle's close value](https://docs.amcharts.com/v5/images/concepts/common-elements/bullets/bullet_dield_value-1024x768.png "`field: 'value'` (default)")

![Candlestick chart with circle bullets at the top of each high wick](https://docs.amcharts.com/v5/images/concepts/common-elements/bullets/bullet_dield_high-1024x767.png "`field: 'high'`")

![Candlestick chart with circle bullets at the bottom of each low wick](https://docs.amcharts.com/v5/images/concepts/common-elements/bullets/bullet_dield_low-1024x768.png "`field: 'low'`")

Example: [Positioning series bullets by data field](https://docs.amcharts.com/embeds/v5/positioning-series-bullets-by-data-field/). Its code: get_example(path: "examples/docs-demos/positioning-series-bullets-by-data-field").

## Stacked bullets

Normally, bullets will be displayed at the specific location, regardless if there are any other bullets present in the same position.

We can instruct them to stack instead by setting bullet's `stacked` setting.

It accepts three values:

* `"up"` - will stack bullets upwards.
* `"down"` - will stack bullets downards.
* `"auto"` - will stack bullets upwards or downwards depending on their relative vertical position in the chart.

Example: [Stacked bullets](https://docs.amcharts.com/embeds/v5/stacked-bullets/). Its code: get_example(path: "examples/docs-demos/stacked-bullets").

## Relation to data

Among other things, series will also pass relevant data item to the bullet.

That's why bullets can use [data placeholders](https://docs.amcharts.com/v5/concepts/formatters/data-placeholders/) to populate text, as well as [heat rules](https://docs.amcharts.com/v5/concepts/settings/heat-rules/#bullets).

### Data placeholders

Bullets that use `Label` as their `sprite` property can have its text populated using curly bracket enclosed data placeholders.

TypeScript:

```ts
series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    sprite: am5.Label.new(root, {
      text: "{valueY}",
      populateText: true
    })
  });
});
```

JavaScript:

```js
series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    sprite: am5.Label.new(root, {
      text: "{valueY}",
      populateText: true
    })
  });
});
```

The above label will be replaced by the actual Y value of the related data item.

For more information on how data placeholders work, refer to "[Data placeholders](https://docs.amcharts.com/v5/concepts/formatters/data-placeholders/)" tutorial.

### Heat rules

Bullets can also benefit from heat rules.

For example circle bullet can have its radius assigned dynamically, according to range of values in the series.

For more information and examples, visit "Heat rules: [Bullets](https://docs.amcharts.com/v5/concepts/settings/heat-rules/#bullets)".

### Template fields

Template fields are way to override some settings for a series item, such as a bullet, via data.

It works by specifying `templateField` setting on an object, which should point to a key in data that holds that element's settings we want to override.

For an in-depth explanation how this works, refer to "[Template fields](https://docs.amcharts.com/v5/concepts/settings/template-fields/)" tutorial.

That said, there are some caveats when using template fields with a bullet.

The main one is that bullets are different from any other series object in that they are not created via template, but rather by custom function as a new element. This means that settings supplied during its creations will take precedence over ones that would be inherited via a template field.

The below code **will not function correctly**:

TypeScript:

```ts
series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: 5,
      // ERROR:
      // "fill" set directly on a new element will take precedence over one pulled in via templateField
      fill: am5.color(0xff0000),
      templateField: "bulletSettings"
    })
  });
});

series.data.setAll([{
  category: "C1",
  value: 100,
  bulletSettings: {
    fill: am5.color(0x00ff00)
  }
}, {
  category: "C2",
  value: 200,
  bulletSettings: {
    fill: am5.color(0x0000ff)
  }
}]);
```

JavaScript:

```js
series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: 5,
      // ERROR:
      // "fill" set directly on a new element will take precedence over one pulled in via templateField
      fill: am5.color(0xff0000),
      templateField: "bulletSettings"
    })
  });
});

series.data.setAll([{
  category: "C1",
  value: 100,
  bulletSettings: {
    fill: am5.color(0x00ff00)
  }
}, {
  category: "C2",
  value: 200,
  bulletSettings: {
    fill: am5.color(0x0000ff)
  }
}]);
```

The correct workaround is to use a separate template to set bullet's "default" settings, and pass it in as a third parameter to its `new()` method.

The following code **will function correctly**:

TypeScript:

```ts
let bulletTemplate = am5.Template.new({
  // This will be default fill for bullets that do not have
  // it set via templateField
  fill: am5.color(0xE6E6E6)
});

series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: 5,
      templateField: "bulletSettings"
    }, bulletTemplate)
  });
});

series.data.setAll([{
  category: "C1",
  value: 100,
  bulletSettings: {
    fill: am5.color(0x00ff00)
  }
}, {
  category: "C2",
  value: 200,
  bulletSettings: {
    fill: am5.color(0x0000ff)
  }
}]);
```

JavaScript:

```js
var bulletTemplate = am5.Template.new({
  // This will be default fill for bullets that do not have
  // it set via templateField
  fill: am5.color(0xE6E6E6)
});

series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: 5,
      templateField: "bulletSettings"
    }, bulletTemplate)
  });
});

series.data.setAll([{
  category: "C1",
  value: 100,
  bulletSettings: {
    fill: am5.color(0x00ff00)
  }
}, {
  category: "C2",
  value: 200,
  bulletSettings: {
    fill: am5.color(0x0000ff)
  }
}]);
```

Example: [Using templateField with bullets](https://docs.amcharts.com/embeds/v5/using-templatefield-with-bullets/). Its code: get_example(path: "examples/docs-demos/using-templatefield-with-bullets").

## Selectively displaying bullets

The function that returns a bullet, can also return nothing.

If this happens, the bullet is not displayed.

This allows us to include our own logic into bullet function to display bullets only in places where we want them.

The following code will only show bullets if data for the data item contains `showBullets: true`:

TypeScript:

```ts
series.bullets.push(function(root, series, dataItem) {
  if (dataItem.dataContext.showBullets == true) {
    return am5.Bullet.new(root, {
      sprite: am5.Circle.new(root, {
        radius: 7,
        fill: series.get("fill")
      })
    });
  }
});
```

JavaScript:

```js
series.bullets.push(function(root, series, dataItem) {
  if (dataItem.dataContext.showBullets == true) {
    return am5.Bullet.new(root, {
      sprite: am5.Circle.new(root, {
        radius: 7,
        fill: series.get("fill")
      })
    });
  }
});
```

The demo below uses this approach to display a dot and a label on the last data item of the line series:

Example: [Selectively displaying bullets](https://docs.amcharts.com/embeds/v5/selectively-displaying-bullets/). Its code: get_example(path: "examples/docs-demos/selectively-displaying-bullets").

## Multiple bullets

Series can contain any number of bullets. Each function pushed into `bullets` will create a separate bullet for each data item.

TypeScript:

```ts
series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    locationX: 0.5,
    locationY: 0.5,
    sprite: am5.Circle.new(root, {
      radius: 15,
      fill: am5.color(0xffffff)
    })
  });
});

series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    locationX: 0.5,
    locationY: 0.5,
    sprite: am5.Label.new(root, {
      text: "{valueY}",
      centerX: am5.percent(50),
      centerY: am5.percent(50),
      populateText: true
    })
  });
});
```

JavaScript:

```js
series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    locationX: 0.5,
    locationY: 0.5,
    sprite: am5.Circle.new(root, {
      radius: 15,
      fill: am5.color(0xffffff)
    })
  });
});

series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    locationX: 0.5,
    locationY: 0.5,
    sprite: am5.Label.new(root, {
      text: "{valueY}",
      centerX: am5.percent(50),
      centerY: am5.percent(50),
      populateText: true
    })
  });
});
```

Example: [Column series with multiple bullets](https://docs.amcharts.com/embeds/v5/column-series-with-multiple-bullets/). Its code: get_example(path: "examples/docs-demos/column-series-with-multiple-bullets").

## Auto-hiding bullets

We can set up series to automatically hide its bullets if there are a lot of data points and bullets would just overcrowd the chart.

For that purpose, XY chart series has a setting `minBulletDistance`.

It's a numeric value which means this: if the distance between data items in series is less than X pixels, hide all bullets.

This setting is dynamic, and will react to changing conditions. I.e. when chart is zoomed in and distances between data items increase, hidden bullets may reappear.

## Hiding overlapping labels

Since version 5.22.0, a series' `autoLabels` hides a label in its bullets where it would overlap a label shown before it, or be cut off at the edge:

TypeScript:

```ts
series.set("autoLabels", true);
```

JavaScript:

```js
series.set("autoLabels", true);
```

* Labels of earlier series come first, then those of earlier data items. A hidden label comes back once it fits.
* Only labels are hidden. A bullet's circle or other shape stays.
* A label with its own `forceHidden`, or in a bullet with `stacked` set, is left as it is.
* Labels of series without the setting are never hidden. The others make room for them.

The [`ResponsiveMax` theme](https://docs.amcharts.com/v5/concepts/responsive-max/) turns it on.

## Bullet masking

Normally, bullets are constrained to the plot area of the chart.

If some bullet or part of it goes outside, it's clipped.

To disable such clipping, set `maskBullets` to `false` in your series settings:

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

![Column chart with the tallest column's bullet cut off at the plot area's top edge](https://docs.amcharts.com/v5/images/concepts/common-elements/bullets/masked_bullets.png "`maskBullets: true` (default)")

![Column chart with the tallest column's bullet shown in full above the plot area](https://docs.amcharts.com/v5/images/concepts/common-elements/bullets/unmasked_bullets.png "`maskBullets: false`")

Example: [Column series with bullet masking disabled](https://docs.amcharts.com/embeds/v5/column-series-with-bullet-masking-disabled/). Its code: get_example(path: "examples/docs-demos/column-series-with-bullet-masking-disabled").

On a chart that can be zoomed, `false` also shows bullets that are completely outside the plot area. Since version 5.25.2, set `"hide"` to hide those, and still show bullets at the edge in full:

TypeScript:

```ts
series.set("maskBullets", "hide");
```

JavaScript:

```js
series.set("maskBullets", "hide");
```

> **More info:** For more information on how to work around bullet masking and related issues, refer to "[Handling bullet masking](https://docs.amcharts.com/v5/tutorials/handling-bullet-masking/)" tutorial.

## Event handlers

### Adding events

There is a couple of ways to attach event handlers to bullets:

* Creating a standalone template, adding event handlers to it, then using that template to create bullet sprite element.
* Attaching events to each sprite element in bullet function.

The following snippet adds a `click` event to a bullet using template:

TypeScript:

```ts
let bulletTemplate = am5.Template.new({});

bulletTemplate.events.on("click", function(ev) {
  console.log("Clicked on a bullet!", ev.target);
});

series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: 5,
      fill: series.get("fill")
    }, bulletTemplate)
  });
});
```

JavaScript:

```js
var bulletTemplate = am5.Template.new({});

bulletTemplate.events.on("click", function(ev) {
  console.log("Clicked on a bullet!", ev.target);
});

series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: 5,
      fill: series.get("fill")
    }, bulletTemplate)
  });
});
```

And below is the snippet that will achieve the same behavior, albeit by attaching an event to each new bullet being created:

TypeScript:

```ts
series.bullets.push(function(root) {
  const circle = am5.Circle.new(root, {
    radius: 5,
    fill: series.get("fill")
  });
  circle.events.on("click", function(ev) {
    console.log("Clicked on a bullet!", ev.target);
  });
  return am5.Bullet.new(root, {
    sprite: circle
  });
});
```

JavaScript:

```js
series.bullets.push(function(root) {
  var circle = am5.Circle.new(root, {
    radius: 5,
    fill: series.get("fill")
  });
  circle.events.on("click", function(ev) {
    console.log("Clicked on a bullet!", ev.target);
  });
  return am5.Bullet.new(root, {
    sprite: circle
  });
});
```

Example: [Adding events to bullets](https://docs.amcharts.com/embeds/v5/adding-events-to-bullets/). Its code: get_example(path: "examples/docs-demos/adding-events-to-bullets").

### Events on series bullets

A series bullet event handler will contain all the information about target data item and series:

TypeScript:

```ts
let bulletTemplate = am5.Template.new({});

bulletTemplate.events.on("click", function(ev) {
  // Bullet id
  console.log("Clicked on a column", ev.target.uid);

  // Data item
  console.log(ev.target.dataItem);

  // Original data object
  console.log(ev.target.dataItem.dataContext);

  // Series
  console.log(ev.target.dataItem.component)
});

series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: 5,
      fill: series.get("fill")
    }, bulletTemplate)
  });
});
```

JavaScript:

```js
var bulletTemplate = am5.Template.new({});

bulletTemplate.events.on("click", function(ev) {
  // Bullet id
  console.log("Clicked on a column", ev.target.uid);

  // Data item
  console.log(ev.target.dataItem);

  // Original data object
  console.log(ev.target.dataItem.dataContext);

  // Series
  console.log(ev.target.dataItem.component)
});

series.bullets.push(function(root) {
  return am5.Bullet.new(root, {
    sprite: am5.Circle.new(root, {
      radius: 5,
      fill: series.get("fill")
    }, bulletTemplate)
  });
});
```

## Removing series bullets

There are two steps to completely remove bullets from series:

* Clear series' `bulletsContainer`.
* Clear series' `bullets` list.

TypeScript:

```ts
series.bulletsContainer.children.clear();
series.bullets.clear();
```

JavaScript:

```js
series.bulletsContainer.children.clear();
series.bullets.clear();
```

## Related tutorials

* [Axis range bullets](https://docs.amcharts.com/v5/charts/xy-chart/axes/axis-ranges/#bullet)
* [Hide or relocate label bullets for small columns](https://docs.amcharts.com/v5/tutorials/hide-or-relocate-label-bullets-for-small-columns/)
* [Triggering bullet hover effects with chart cursor](https://docs.amcharts.com/v5/tutorials/triggering-bullet-hover-effects-with-chart-cursor/)
* [Totals on column stacks](https://docs.amcharts.com/v5/tutorials/totals-on-column-stacks/)
* [Totals on clustered column stacks](https://docs.amcharts.com/v5/tutorials/totals-on-clustered-column-stacks/)
* [Handling bullet masking](https://docs.amcharts.com/v5/tutorials/handling-bullet-masking/)
* [Different bullet styling of grouped data items](https://docs.amcharts.com/v5/tutorials/different-bullet-styling-of-grouped-data-items/)
* [Solving overlapping bullets](https://docs.amcharts.com/v5/tutorials/solving-overlapping-bullets/)
* [Complex bullets with hover effect](https://docs.amcharts.com/v5/tutorials/complex-bullets-with-hover-effect/)
* [Column labels as categories](https://docs.amcharts.com/v5/tutorials/column-labels-as-categories/)
* [Map with custom markers and data-bound colors](https://docs.amcharts.com/v5/tutorials/map-with-custom-markers-and-data-bound-colors/)
