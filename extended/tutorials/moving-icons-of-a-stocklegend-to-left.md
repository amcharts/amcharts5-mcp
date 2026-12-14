---
title: "Moving icons of a StockLegend to left"
source: "https://docs.amcharts.com/v5/tutorials/moving-icons-of-a-stocklegend-to-left/"
scraped: "2026-12-14"
---

> This demo shows how we can use events to re-arrange items within a StockLegend. Specifically, it moves settings and close icon buttons to the left - before the actual legend label.

This demo shows how we can use events to re-arrange items within a [StockLegend](https://docs.amcharts.com/v5/charts/stock/stock-legend/). Specifically, it moves settings and close icon buttons to the left - before the actual legend label.

## Related code

TypeScript:

```ts
valueLegend.settingsButtons.template.events.on("dataitemchanged", function(e) {
  e.target.set("marginRight", 5);
  root.events.once("frameended", function() {
    e.target.toBack()
  });
});

valueLegend.closeButtons.template.events.on("dataitemchanged", function(e) {
  root.events.once("frameended", function() {
    e.target.toBack()
  });
});
```

JavaScript:

```js
valueLegend.settingsButtons.template.events.on("dataitemchanged", function(e) {
  e.target.set("marginRight", 5);
  root.events.once("frameended", function() {
    e.target.toBack()
  });
});

valueLegend.closeButtons.template.events.on("dataitemchanged", function(e) {
  root.events.once("frameended", function() {
    e.target.toBack()
  });
});
```

## Demo

Example: [Stock Chart, settings and close buttons in front of the legend item](https://docs.amcharts.com/embeds/v5/stock-chart-settings-and-close-buttons-in-front-of-the-legen/). Its code: get_example(path: "examples/docs-demos/stock-chart-settings-and-close-buttons-in-front-of-the-legen").

## Alternative option: custom theme

It's also possible to achieve the same result with a custom theme:

TypeScript:

```ts
const myTheme = am5.Theme.new(root);

myTheme.rule("Button", ["stocklegend", "control"]).setup = function(target) {
  target.toBack();
}

root.setThemes([
  am5themes_Animated.new(root),
  myTheme
]);
```

JavaScript:

```js
var myTheme = am5.Theme.new(root);

myTheme.rule("Button", ["stocklegend", "control"]).setup = function(target) {
  target.toBack();
}

root.setThemes([
  am5themes_Animated.new(root),
  myTheme
]);
```

Example: [Stock Chart, settings and close buttons in front of the legend item](https://docs.amcharts.com/embeds/v5/stock-chart-settings-and-close-buttons-in-front-of-the-legen-2/). Its code: get_example(path: "examples/docs-demos/stock-chart-settings-and-close-buttons-in-front-of-the-legen-2").
