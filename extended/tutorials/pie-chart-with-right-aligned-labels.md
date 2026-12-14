---
title: "Pie chart with right-aligned labels"
source: "https://docs.amcharts.com/v5/tutorials/pie-chart-with-right-aligned-labels/"
scraped: "2026-12-14"
---

This demo shows how we can right-align Legend's labels and value labels.

## Code

TypeScript:

```ts
legend.labels.template.setAll({
  width: 100,
  textAlign: "right"
});

legend.valueLabels.template.setAll({
  width: 70,
  textAlign: "right"
});
```

JavaScript:

```js
legend.labels.template.setAll({
  width: 100,
  textAlign: "right"
});

legend.valueLabels.template.setAll({
  width: 70,
  textAlign: "right"
});
```

## Demo

Example: [Pie chart with right-aligned labels](https://docs.amcharts.com/embeds/v5/pie-chart-with-right-aligned-labels/). Its code: get_example(path: "examples/docs-demos/pie-chart-with-right-aligned-labels").
