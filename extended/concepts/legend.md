---
title: "Legend"
source: "https://docs.amcharts.com/v5/concepts/legend/"
scraped: "2026-12-15"
---

Legend is a universal control that can be used on virtually any chart type, fed by series or other sources. This tutorial will cover common techniques of using a legend.

## Adding

We create a legend just like any other visual element: by calling its class' `new()` method and pushing it to some sore of container, most commonly a chart:

TypeScript:

```ts
let legend = chart.children.push(am5.Legend.new(root, {}));
legend.data.setAll(chart.series.values);
```

JavaScript:

```js
var legend = chart.children.push(am5.Legend.new(root, {}));
legend.data.setAll(chart.series.values);
```

## Legend data

As per code snipped above, legend data is set via its `data` property.

It has a number of methods to add single or a few data items at once.

For more information, refer to the "[Data](https://docs.amcharts.com/v5/concepts/data/)" tutorial.

Now, let's take a look at two types of data we can set on legend.

### Data item list

The most common and convenient way is to pass in an array of `DataItem` objects.

The good news is that most things that may be represented by legend already have such list readily available.

For example, chart's `series` property is a list, which has `values` property, which is an array of data items representing each series.

We can use that to automatically feed the legend:

TypeScript:

```ts
legend.data.setAll(chart.series.values);
```

JavaScript:

```js
legend.data.setAll(chart.series.values);
```

Or, if we would like each data item in series to have its own legend item, we can use series' `dataItems` property, which too is an array of data items:

TypeScript:

```ts
legend.data.setAll(series.dataItems);
```

JavaScript:

```js
legend.data.setAll(series.dataItems);
```

Please note, that non-standard setups might need a little extra configuration.

For example if we would try to use column series' data items as data for the legend, we would need to specify which data field holds the name to use in legend:

TypeScript:

```ts
let legend = chart.children.push(am5.Legend.new(root, {
  nameField: "categoryX"
}));

legend.data.setAll(series.dataItems);
```

JavaScript:

```js
var legend = chart.children.push(am5.Legend.new(root, {
  nameField: "categoryX"
})); 

legend.data.setAll(series.dataItems);
```

Here's an example of legend feed its items from actual columns in a column series:

Example: [Legend with column series data items](https://docs.amcharts.com/embeds/v5/legend-with-column-series-data-items/). Its code: get_example(path: "examples/docs-demos/legend-with-column-series-data-items").

> **Note:** Not all series types support passing in their data items as data for the legend. For example, `LineSeries` does not have notion of fill for each individual data item, so it won't work for legend.

For a more advanced version of the above demo (with hover support), check out "[Individual legend item for each column in series](https://docs.amcharts.com/v5/tutorials/individual-legend-item-for-each-column-in-series/)".

### Standalone data

Another option to supply data to legend is via plain array of objects, e.g.:

TypeScript:

```ts
let legend = chart.children.push(am5.Legend.new(root, {
  nameField: "name",
  fillField: "color",
  strokeField: "color",
  centerX: am5.percent(50),
  x: am5.percent(50)
}));

legend.data.setAll([{
  name: "Under budget",
  color: am5.color(0x297373)
}, {
  name: "Over budget",
  color: am5.color(0xff621f)
}]);
```

JavaScript:

```js
var legend = chart.children.push(am5.Legend.new(root, {
  nameField: "name",
  fillField: "color",
  strokeField: "color",
  centerX: am5.percent(50),
  x: am5.percent(50)
}));

legend.data.setAll([{
  name: "Under budget",
  color: am5.color(0x297373)
}, {
  name: "Over budget",
  color: am5.color(0xff621f)
}]);
```

Since we are supplying completely custom data, we will need to specify which keys in data hold item name and colors using `nameField`, `fillField`, and `strokeField` respectively.

Example: [Legend with custom data](https://docs.amcharts.com/embeds/v5/legend-with-custom-data/). Its code: get_example(path: "examples/docs-demos/legend-with-custom-data").

## Positioning

Legend does not have any specific position setting.

Where it is placed is determined by the `layout` setting of parent container.

In most chart setups, legend container will be chart itself.

By default, chart does not have any layout, so pushing a legend will just plop it on the top. It will also not affect size of the plot itself.

If we need to arrange chart and legend neatly, in a non-overlapping, orderly way, we need to add a `layout` setting to the chart.

TypeScript:

```ts
let chart = root.container.children.push( 
  am5percent.PieChart.new(root, {
    layout: root.verticalLayout
  }) 
);

let legend = chart.children.push(am5.Legend.new(root, {}));
```

JavaScript:

```js
var chart = root.container.children.push( 
  am5percent.PieChart.new(root, {
    layout: root.verticalLayout
  }) 
);

var legend = chart.children.push(am5.Legend.new(root, {}));
```

![Pie chart with the legend below it, one item per row](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_bottom-1024x590.png "`layout: root.verticalLayout`")

![Pie chart with the legend to its right](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_right-1024x590.png "`layout: root.horizontalLayout`")

![Pie chart with the legend drawn over its top](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_unpositioned-1024x590.png "`layout` not set")

The legend appears on the bottom (or right) because it's the last element we've added to the chart.

If we'd like the legend to appear on top (or left), we'd need to ensure it's the first child of the chart by using `children.unshift()` method instead of `push()`.

TypeScript:

```ts
let chart = root.container.children.push( 
  am5percent.PieChart.new(root, {
    layout: root.verticalLayout
  }) 
);

let legend = chart.children.unshift(am5.Legend.new(root, {}));
```

JavaScript:

```js
var chart = root.container.children.push( 
  am5percent.PieChart.new(root, {
    layout: root.verticalLayout
  }) 
);

var legend = chart.children.unshift(am5.Legend.new(root, {}));
```

![Pie chart with the legend above it, one item per row](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_top-1024x590.png "`layout: root.verticalLayout`")

![Pie chart with the legend to its left](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_left-1024x590.png "`layout: root.horizontalLayout`")

![Pie chart with the legend drawn over its top](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_unpositioned-1024x590.png "`layout` not set")

> **More info:** For more information about layouts, visit our "[Containers: Layout](https://docs.amcharts.com/v5/concepts/common-elements/containers/#layout)" tutorial.

## Aligning

We can also fine-tune legend's position by specifying `x` and/or `y` values as well as using `centerX` and `centerY` settings to indicate what should be considered the center of the legend.

The following will align the legend vertically to the middle of the chart:

TypeScript:

```ts
let legend = chart.children.push(am5.Legend.new(root, {
  y: am5.percent(50),
  centerY: am5.percent(50)
}));
```

JavaScript:

```js
legend = chart.children.push(am5.Legend.new(root, {
  y: am5.percent(50),
  centerY: am5.percent(50)
}));
```

![Pie chart with the legend to its right, aligned to the top](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_top_align.png "`y: am5.percent(0)` | `centerY: am5.percent(0)`")

![Pie chart with the legend to its right, centered vertically](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_bottom_align.png "`y: am5.percent(50)` | `centerY: am5.percent(50)`")

![Pie chart with the legend to its right, aligned to the bottom](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_center_align.png "`y: am5.percent(100)` | `centerY: am5.percent(100)`")

## Layout

### Setting layout

Legend's items can be arranged horizontally, vertically, or as a grid (default).

Just like with any container, e.g. chart, it is controlled by the `layout` setting.

In legend, it's set to `root.gridLayout` by default, which means that legend items are arranged horizontally in rows, wrapping to new lines when they don't fit, as well as aligned into columns.

TypeScript:

```ts
let legend = chart.children.push(am5.Legend.new(root, {
  x: am5.percent(50),
  centerX: am5.percent(50),
  layout: root.verticalLayout
}));
```

JavaScript:

```js
legend = chart.children.push(am5.Legend.new(root, {
  x: am5.percent(50),
  centerX: am5.percent(50),
  layout: root.verticalLayout
}));
```

![Legend items in a grid of three columns below the pie chart](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_grid_layout.png "`layout: root.gridLayout` (default)")

![Legend items in a single row below the pie chart, overflowing its edges](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_horizontal_layout.png "`layout: root.horizontalLayout`")

![Legend items in a single column below the pie chart](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_vertical_layout.png "`layout: root.verticalLayout`")

Obviously, when choosing layout, we need to think of the place the legend will appear in, as well as a number of potential items in it.

> **More info:** For more information about layouts, visit our "[Containers: Layout](https://docs.amcharts.com/v5/concepts/common-elements/containers/#layout)" tutorial.

### Grid layout

Grid layout can also be tweaked with a couple of settings of its own:

* `maxColumns` - maximum number of columns to allow in the grid.
* `fixedWidthGrid` - if set to `true` will make all columns equal in width, as opposed to best fit.

Since we don't want to modify a global instance of the grid layout (it may be used by other chart elements), we will need to create a unique instance of `GridLayout` specifically for the legend:

TypeScript:

```ts
let legend = chart.children.push(am5.Legend.new(root, {
  centerX: am5.percent(50),
  x: am5.percent(50),
  layout: am5.GridLayout.new(root, {
    maxColumns: 3,
    fixedWidthGrid: true
  })
}));
```

JavaScript:

```js
var legend = chart.children.push(am5.Legend.new(root, {
  centerX: am5.percent(50),
  x: am5.percent(50),
  layout: am5.GridLayout.new(root, {
    maxColumns: 3,
    fixedWidthGrid: true
  })
}));
```

![Legend grid whose columns are as wide as their items](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_grid_layout.png "`fixedWidthGrid: false` (default)")

![Legend grid with three columns of equal width](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_fixedwidthcolumns.png "`fixedWidthGrid: true`")

![Legend grid with two columns](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_maxcolumns_2.png "`maxColumns: 2`")

Example: [Pie chart legend alignment](https://docs.amcharts.com/embeds/v5/pie-chart-legend-alignment/). Its code: get_example(path: "examples/docs-demos/pie-chart-legend-alignment").

> **More info:** For more information about grid layout, visit our "[Containers: Grid](https://docs.amcharts.com/v5/concepts/common-elements/containers/#layout)" tutorial.

## Markers

There are a few ways a legend can build its markers:

* Markers that resemble actual look of the item, e.g. series.
* Default square markers.
* Completely custom markers.

### Marker size

Markers are 18 x18 pixels by default.

We can change that using `markers.template`:

TypeScript:

```ts
legend.markers.template.setAll({
  width: 24,
  height: 24
});
```

JavaScript:

```js
legend.markers.template.setAll({
  width: 24,
  height: 24
});
```

Note that marker template is just a container but not actual element, so there's not much we can do here besides the size, and some other settings like padding.

### Look-resembling markers

By default legend will try to build a marker that resembles its items, e.g. series.

For example, marker for line series will look like line with the same color.

Since the markers are build by each target, e.g. series, and can contain a number of elements, there's little we can do about configuring the look for those.

### Default markers

If we want to have more control on look of the markers, we can enable default markers by setting legend's setting `useDefaultMarker` to `true`.

TypeScript:

```ts
let legend = chart.children.push(am5.Legend.new(root, {
  centerX: am5.percent(50),
  x: am5.percent(50),
  useDefaultMarker: true
}));
```

JavaScript:

```js
var legend = chart.children.push(am5.Legend.new(root, {
  centerX: am5.percent(50),
  x: am5.percent(50),
  useDefaultMarker: true
}));
```

Now the legend will create its own markers for each item, using `RoundedRectangle` elements.

We can configure those rectangles using `markerRectangles.template`. It accepts all [`RoundedRectangle` settings](https://docs.amcharts.com/v5/reference/roundedrectangle/#settings).

TypeScript:

```ts
legend.markerRectangles.template.setAll({
  cornerRadiusTL: 10,
  cornerRadiusTR: 10,
  cornerRadiusBL: 10,
  cornerRadiusBR: 10
});
```

JavaScript:

```js
legend.markerRectangles.template.setAll({
  cornerRadiusTL: 10,
  cornerRadiusTR: 10,
  cornerRadiusBL: 10,
  cornerRadiusBR: 10
});
```

The above will make all legend markers round:

Example: [Pie chart legend alignment](https://docs.amcharts.com/embeds/v5/pie-chart-legend-alignment-2/). Its code: get_example(path: "examples/docs-demos/pie-chart-legend-alignment-2").

> **Note:** Some series like pie, column, and similar do not have their own custom look of the marker and will use default markers regardless of the `useDefaultMarker` setting.

### Images as markers

Markers can also be completely customized.

After we insert an item into legend's data, it creates a related data item and all the marker elements - such as rectangles.

We can grab that data item, use it to access visual elements, then modify them.

The following code will remove built-in marker elements and will replace them with an image.

TypeScript:

```ts
let legendDataItem = legend.dataItems[legend.dataItems.length - 1];
let marker = legendDataItem.get("marker")
marker.children.push(am5.Picture.new(root, {
  width: 20,
  height: 20,
  src: "/myImage.svg"
}));
legendDataItem.get("markerRectangle").set("forceHidden", true);
```

JavaScript:

```js
var legendDataItem = legend.dataItems[legend.dataItems.length - 1];
var marker = legendDataItem.get("marker")
marker.children.push(am5.Picture.new(root, {
  width: 20,
  height: 20,
  src: "/myImage.svg"
}));
legendDataItem.get("markerRectangle").set("forceHidden", true);
```

Example: [Images as legend markers](https://docs.amcharts.com/embeds/v5/images-as-legend-markers/). Its code: get_example(path: "examples/docs-demos/images-as-legend-markers").

Another way to modify legend markers is to use template's [setup function](https://docs.amcharts.com/v5/concepts/settings/list-templates/#setup-handler).

Same result, different approach.

TypeScript:

```ts
legend.markers.template.setup = function(marker) {
  marker.events.on("dataitemchanged", function() {
    let dataItem = marker._dataItem
    let series = dataItem.dataContext;
    marker.children.push(am5.Picture.new(root, {
      width: 20,
      height: 20,
      src: "https://www.amcharts.com/static/flags/" + series.get("name").toLowerCase() + ".svg"
    }));
    
    dataItem.on("markerRectangle", function(rectangle) {
      rectangle.set("forceHidden", true);
    })
  });
};
```

JavaScript:

```js
legend.markers.template.setup = function(marker) {
  marker.events.on("dataitemchanged", function() {
    var dataItem = marker._dataItem
    var series = dataItem.dataContext;
    marker.children.push(am5.Picture.new(root, {
      width: 20,
      height: 20,
      src: "https://www.amcharts.com/static/flags/" + series.get("name").toLowerCase() + ".svg"
    }));
    
    dataItem.on("markerRectangle", function(rectangle) {
      rectangle.set("forceHidden", true);
    })
  });
};
```

Example: [Images as legend markers](https://docs.amcharts.com/embeds/v5/images-as-legend-markers-2/). Its code: get_example(path: "examples/docs-demos/images-as-legend-markers-2").

## Labels

### Configuring labels

Legend has two properties related to labels: `labels` and `valueLabels`.

One contains all instances of name labels, the other - value labels.

Both are "list templates", meaning that we can use their `template` property to specify any setting for those labels.

`template` accepts any [`Label` setting](https://docs.amcharts.com/v5/reference/label/#settings).

TypeScript:

```ts
legend.labels.template.setAll({
  fontSize: 16,
  fontWeight: "300"
});

legend.valueLabels.template.setAll({
  fontSize: 16,
  fontWeight: "400"
});
```

JavaScript:

```js
legend.labels.template.setAll({
  fontSize: 16,
  fontWeight: "300"
});

legend.valueLabels.template.setAll({
  fontSize: 16,
  fontWeight: "400"
});
```

### Disabling value labels

Legend comes with both labels and value labels, with space reserved for both of them.

If you are not using the latter, you might consider disabling them, so that the legend becomes more compact, possibly freeing up more space for the chart itself.

TypeScript:

```ts
legend.valueLabels.template.set("forceHidden", true);
```

JavaScript:

```js
legend.valueLabels.template.set("forceHidden", true);
```

![Column chart with a legend grid spaced out for value labels](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_with_valuelabels.png "Value labels enabled (default)")

![Column chart with a compact legend fitting all items in one row](https://docs.amcharts.com/v5/images/concepts/legend/index/legend_without_valuelabels.png.png "Value labels disabled")

### Dynamic label content

In most charts legend's labels will be populated by its series.

The content of labels will depend on whether legend is displaying list of series, or series data items, and how those series are set up.

For series-specific configuration options refer to these tutorials:

* [Legend and XY series](https://docs.amcharts.com/v5/charts/xy-chart/legend-xy-series/).
* [Legend and Pie/Sliced series](https://docs.amcharts.com/v5/charts/percent-charts/legend-percent-series/).
* [Legend and Hierarchy series](https://docs.amcharts.com/v5/charts/hierarchy/legend-hierarchy-series/).

## Altering functionality

### Disabling toggling

Legend items are togglable by default.

To disable toggling, we need to set legend's `clickTarget` setting to `"none"`:

TypeScript:

```ts
let legend = chart.children.push(am5.Legend.new(root, {
  y: am5.percent(50),
  centerY: am5.percent(50),
  clickTarget: "none"
}));
```

JavaScript:

```js
var legend = chart.children.push(am5.Legend.new(root, {
  y: am5.percent(50),
  centerY: am5.percent(50),
  clickTarget: "none"
}));
```

Example: [Spectrum chart](https://docs.amcharts.com/embeds/v5/spectrum-chart/). Its code: get_example(path: "examples/docs-demos/spectrum-chart").

### Disabling hovers

To disable just hover effects, like when hovering on legend item triggers hover on a related object, like a slice of a pie chart, we will need to explicitly disable `pointerover` event of all created items.

TypeScript:

```ts
legend.itemContainers.template.setup = function(item) {
  item.events.disableType("pointerover")
};
```

JavaScript:

```js
legend.itemContainers.template.setup = function(item) {
  item.events.disableType("pointerover")
};
```

Example: [Disabling hovers in PieChart legend](https://docs.amcharts.com/embeds/v5/disabling-hovers-in-piechart-legend/). Its code: get_example(path: "examples/docs-demos/disabling-hovers-in-piechart-legend").

### Disabling graying out

To disable graying out of legend items when they are toggled off, simply disable propagation of a `disabled` state on item containers:

TypeScript:

```ts
legend.itemContainers.template.set("setStateOnChildren", false);
```

JavaScript:

```js
legend.itemContainers.template.set("setStateOnChildren", false);
```

## Fitting into the chart

Since version 5.22.0, `autoFit` fits the legend into the chart, a step at a time as room runs out:

TypeScript:

```ts
let legend = chart.children.push(am5.Legend.new(root, {
  centerX: am5.p50,
  x: am5.p50,
  autoFit: true
}));
```

JavaScript:

```js
var legend = chart.children.push(am5.Legend.new(root, {
  centerX: am5.p50,
  x: am5.p50,
  autoFit: true
}));
```

1. Empty value labels give their room back.
2. The legend gets smaller, down to three quarters of its size.
3. A name still too wide is shortened, and a legend still too tall scrolls.
4. When not even one row fits, the legend is hidden.

Above or below the chart, the legend takes at most 30% of the chart's height. Beside it, at most 40% of its width. A `width`, `height`, `maxWidth`, `maxHeight`, `scale` or `verticalScrollbar` set on the legend is kept.

The [`ResponsiveMax` theme](https://docs.amcharts.com/v5/concepts/responsive-max/) turns it on.

## Scrollable legend

If legend's contents do not fit into its height, we can enable scrolling by setting its `verticalScrollbar` instance of a `Scrollbar`:

TypeScript:

```ts
var legend = chart.children.push(am5.Legend.new(root, {
  centerY: am5.percent(50),
  y: am5.percent(50),
  layout: root.verticalLayout,
  height: am5.percent(100),
  verticalScrollbar: am5.Scrollbar.new(root, {
    orientation: "vertical"
  })
}));
```

JavaScript:

```js
var legend = chart.children.push(am5.Legend.new(root, {
  centerY: am5.percent(50),
  y: am5.percent(50),
  layout: root.verticalLayout,
  height: am5.percent(100),
  verticalScrollbar: am5.Scrollbar.new(root, {
    orientation: "vertical"
  })
}));
```

> **Note:** Please note that `height` needs to be set for this to work properly.

Example: [Pie chart with scrollable legend](https://docs.amcharts.com/embeds/v5/pie-chart-with-scrollable-legend/). Its code: get_example(path: "examples/docs-demos/pie-chart-with-scrollable-legend").

The wheel and touch scroll the legend. To change how far and how smoothly the wheel scrolls, see [Wheel and touch scrolling](https://docs.amcharts.com/v5/concepts/common-elements/containers/#wheel-and-touch-scrolling).

## External container

### Separate Root element

Creating a legend in an external container is as easy as creating another root element, then pushing legend into its children:

TypeScript:

```ts
let legendRoot = am5.Root.new("legenddiv");

let legend = legendRoot.container.children.push( 
  am5.Legend.new(legendRoot, {
    width: am5.percent(100),
    centerX: am5.percent(50),
    x: am5.percent(50),
    layout: legendRoot.grid
  })
);

legend.data.setAll(series.dataItems);
```

JavaScript:

```js
var legendRoot = am5.Root.new("legenddiv");

var legend = legendRoot.container.children.push( 
  am5.Legend.new(legendRoot, {
    width: am5.percent(100),
    centerX: am5.percent(50),
    x: am5.percent(50),
    layout: legendRoot.grid
  })
);

legend.data.setAll(series.dataItems);
```

Example: [Pie chart with external legend](https://docs.amcharts.com/embeds/v5/pie-chart-with-external-legend/). Its code: get_example(path: "examples/docs-demos/pie-chart-with-external-legend").

> **Note:** For information on how to include external legend when exporting chart to an image, refer to "Exporting to image formats: [Combining multiple images](https://docs.amcharts.com/v5/concepts/exporting/exporting-images/#combining-multiple-images)" tutorial.

### External legend on XY charts

> **Note:** If you are using external legend on an XY chart, make sure you apply XY [default theme](https://docs.amcharts.com/v5/concepts/themes/#default-themes) to the legend's root element as well as use proper `root` element reference for XY series bullets.

TypeScript:

```ts
let legendRoot = am5.Root.new("legenddiv");

legendRoot.setThemes([
  am5themes_Animated.new(legendRoot),
  am5xy.DefaultTheme.new(legendRoot)
]);
```

JavaScript:

```js
var legendRoot = am5.Root.new("legenddiv");

legendRoot.setThemes([
  am5themes_Animated.new(legendRoot),
  am5xy.DefaultTheme.new(legendRoot)
]);
```

### Sizing external legend container

If we'd like our external legend to auto-size according to its actual contents, we could use its `boundschanged` event:

TypeScript:

```ts
legend.events.on("boundschanged", function() {
  document.getElementById("legenddiv").style.height = legend.height() + "px"
});
```

JavaScript:

```js
legend.events.on("boundschanged", function() {
  document.getElementById("legenddiv").style.height = legend.height() + "px"
});
```

Example: [Pie chart with external legend](https://docs.amcharts.com/embeds/v5/pie-chart-with-external-legend-2/). Its code: get_example(path: "examples/docs-demos/pie-chart-with-external-legend-2").

And here's another example which creates a horizontally-scrollable external legend:

Example: [Pie chart with external horizontally-scrollable legend](https://docs.amcharts.com/embeds/v5/pie-chart-with-external-horizontally-scrollable-legend/). Its code: get_example(path: "examples/docs-demos/pie-chart-with-external-horizontally-scrollable-legend").

## Related tutorials

* [Right-to-left legend](https://docs.amcharts.com/v5/concepts/locales/right-to-left-support/#legend)
* [Adding check marks to legend markers](https://docs.amcharts.com/v5/tutorials/adding-check-marks-to-legend-markers/)
* [Auto-wrapping legend labels](https://docs.amcharts.com/v5/tutorials/auto-wrapping-legend-labels/)
* [Individual legend item for each column in series](https://docs.amcharts.com/v5/tutorials/individual-legend-item-for-each-column-in-series/)
* [Grouping legend items](https://docs.amcharts.com/v5/tutorials/grouping-legend-items/)
* [Dynamically changing legend position](https://docs.amcharts.com/v5/tutorials/dynamically-changing-legend-position/)
* [Aligning a legend with plot container](https://docs.amcharts.com/v5/tutorials/aligning-a-legend-with-plot-container/)
* [Pie chart with right-aligned labels](https://docs.amcharts.com/v5/tutorials/pie-chart-with-right-aligned-labels/)
* [Toggling all series but one using legend](https://docs.amcharts.com/v5/tutorials/toggling-all-series-but-one-using-legend/)
* [Toggle multiple pie slices via legend](https://docs.amcharts.com/v5/tutorials/toggle-multiple-pie-slices-via-legend/)
* [Using series color for legend labels](https://docs.amcharts.com/v5/tutorials/using-series-color-for-legend-labels/)
* [Applying custom hover/active states on legend markers](https://docs.amcharts.com/v5/tutorials/applying-custom-hover-active-states-on-legend-markers/)
