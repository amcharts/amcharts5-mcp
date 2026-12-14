---
title: "Selectively displaying pie chart labels inside or outside slices"
source: "https://docs.amcharts.com/v5/tutorials/selectively-displaying-pie-chart-labels-inside-or-outside-slices/"
scraped: "2026-12-14"
---

This demo shows how we can use an adapter on pie chart's labels to automatically determine how it is displayed: inside or outside the slice.

## Code

TypeScript:

```ts
series.labels.template.adapters.add("text", function(text, target) {
  if (target.dataItem) {
    if (target.dataItem.get("valuePercentTotal") < 5) {
      target.setAll({
        textType: "regular",
        centerX: am5.percent(50),
        radius: 20
      });
      target.dataItem.get("tick").set("forceHidden", false);
    }
    else {
      target.setAll({
        textType: "circular",
        centerX: am5.percent(100),
        radius: -30
      });
      target.dataItem.get("tick").set("forceHidden", true);
    }
  }
  return text;
});
```

JavaScript:

```js
series.labels.template.adapters.add("text", function(text, target) {
  if (target.dataItem) {
    if (target.dataItem.get("valuePercentTotal") < 5) {
      target.setAll({
        textType: "regular",
        centerX: am5.percent(50),
        radius: 20
      });
      target.dataItem.get("tick").set("forceHidden", false);
    }
    else {
      target.setAll({
        textType: "circular",
        centerX: am5.percent(100),
        radius: -30
      });
      target.dataItem.get("tick").set("forceHidden", true);
    }
  }
  return text;
});
```

## Example

Here's a simple example:

Example: [Selectively displaying pie chart labels inside or outside slices](https://docs.amcharts.com/embeds/v5/selectively-displaying-pie-chart-labels-inside-or-outside-sl/). Its code: get_example(path: "examples/docs-demos/selectively-displaying-pie-chart-labels-inside-or-outside-sl").

Another example, which aligns outside labels into a column:

Example: [Selectively displaying pie chart labels inside or outside slices (aligned labels)](https://docs.amcharts.com/embeds/v5/selectively-displaying-pie-chart-labels-inside-or-outside-sl-2/). Its code: get_example(path: "examples/docs-demos/selectively-displaying-pie-chart-labels-inside-or-outside-sl-2").
