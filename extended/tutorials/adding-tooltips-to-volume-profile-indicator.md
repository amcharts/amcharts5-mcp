---
title: "Adding tooltips to Volume Profile Indicator"
source: "https://docs.amcharts.com/v5/tutorials/adding-tooltips-to-volume-profile-indicator/"
scraped: "2026-12-14"
---

> Normally, Volume Profile Indicator (as any other indicator) would display its hover data in a legend. This demo shows how we can create a custom theme to make tooltips pop up when directly hovering indicator's bars.

Normally, Volume Profile [Indicator](https://docs.amcharts.com/v5/charts/stock/indicators/) (as any other indicator) would display its hover data in a legend. This demo shows how we can create a [custom theme](https://docs.amcharts.com/v5/concepts/themes/creating-themes/) to make tooltips pop up when directly hovering indicator's bars.

## Code

TypeScript:

```ts
const root = am5.Root.new("chartdiv");

const myTheme = am5.Theme.new(root);

myTheme.rule("Grid", ["scrollbar", "minor"]).setAll({
  visible :false
});

// The tooltip that all elements without their own share
let tooltip = root.container.get("tooltip");

tooltip.setAll({
  autoTextColor: false,
  getFillFromSprite: false
});

tooltip.get("background").setAll({
  fill: am5.color(0xffffff),
  stroke :am5.color(0x000000),
  strokeOpacity: 0.3
});

tooltip.label.setAll({
  fill: am5.color(0x000000),
  fontSize: "0.8em"
});

myTheme.rule("RoundedRectangle", ["series", "column", "volumeprofile"]).setAll({
  tooltipX: am5.p100,
  tooltipText: "[#2E78E3]down: {down.formatNumber('0.0a')}[/] [#E3B30C]up: {up.formatNumber('0.0a')}[/] total: {total.formatNumber('0.0a')}"
});

root.setThemes([
  am5themes_Animated.new(root),
  myTheme
]);
```

JavaScript:

```js
var root = am5.Root.new("chartdiv");

var myTheme = am5.Theme.new(root);

myTheme.rule("Grid", ["scrollbar", "minor"]).setAll({
  visible :false
});

// The tooltip that all elements without their own share
var tooltip = root.container.get("tooltip");

tooltip.setAll({
  autoTextColor: false,
  getFillFromSprite: false
});

tooltip.get("background").setAll({
  fill: am5.color(0xffffff),
  stroke :am5.color(0x000000),
  strokeOpacity: 0.3
});

tooltip.label.setAll({
  fill: am5.color(0x000000),
  fontSize: "0.8em"
});

myTheme.rule("RoundedRectangle", ["series", "column", "volumeprofile"]).setAll({
  tooltipX: am5.p100,
  tooltipText: "[#2E78E3]down: {down.formatNumber('0.0a')}[/] [#E3B30C]up: {up.formatNumber('0.0a')}[/] total: {total.formatNumber('0.0a')}"
});

root.setThemes([
  am5themes_Animated.new(root),
  myTheme
]);
```

## Example

Example: [Stock Chart with Volume Profile](https://docs.amcharts.com/embeds/v5/stock-chart-with-volume-profile/). Its code: get_example(path: "examples/docs-demos/stock-chart-with-volume-profile").
