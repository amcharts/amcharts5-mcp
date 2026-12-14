---
title: "Applying custom formatting logic to PieChart legend values"
source: "https://docs.amcharts.com/v5/tutorials/applying-custom-formatting-logic-to-piechart-legend-values/"
scraped: "2026-12-14"
---

This demo shows how we can use adapters to apply custom formatting logic to legend labels based on their value.

## Code

TypeScript:

```ts
legend.valueLabels.template.adapters.add("text", function(text, target) {
  if (target.dataItem && (target.dataItem.get("valuePercentTotal") < 5)) {
    return "<5%";
  }
  return text;
});
```

JavaScript:

```js
legend.valueLabels.template.adapters.add("text", function(text, target) {
  if (target.dataItem && (target.dataItem.get("valuePercentTotal") < 5)) {
    return "<5%";
  }
  return text;
});
```

## Example

Example: [Applying custom formatting logic to PieChart legend values](https://docs.amcharts.com/embeds/v5/applying-custom-formatting-logic-to-piechart-legend-values/). Its code: get_example(path: "examples/docs-demos/applying-custom-formatting-logic-to-piechart-legend-values").
