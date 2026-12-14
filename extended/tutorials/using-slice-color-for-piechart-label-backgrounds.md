---
title: "Using slice color for PieChart label backgrounds"
source: "https://docs.amcharts.com/v5/tutorials/using-slice-color-for-piechart-label-backgrounds/"
scraped: "2026-12-14"
---

> This demo shows how we can use template's setup handler to automatically add a background to Pie chart's slice labels, matching the slice color.

This demo shows how we can use template's [`setup` handler](https://docs.amcharts.com/v5/concepts/settings/list-templates/#setup-handler) to automatically add a background to [Pie chart](https://docs.amcharts.com/v5/charts/percent-charts/pie-chart/)'s slice labels, matching the slice color.

## Code

TypeScript:

```ts
series.labels.template.setup = function(label) {
  let background = label.set("background", am5.RoundedRectangle.new(root, {}));
  background.adapters.add("fill", function(fill) {
    return label.dataItem ? label.dataItem.get("slice").get("fill") : fill;
  });
}
```

JavaScript:

```js
series.labels.template.setup = function(label) {
  var background = label.set("background", am5.RoundedRectangle.new(root, {}));
  background.adapters.add("fill", function(fill) {
    return label.dataItem ? label.dataItem.get("slice").get("fill") : fill;
  });
}
```

## Example

Example: [Using slice color for PieChart label backgrounds](https://docs.amcharts.com/embeds/v5/using-slice-color-for-piechart-label-backgrounds/). Its code: get_example(path: "examples/docs-demos/using-slice-color-for-piechart-label-backgrounds").
