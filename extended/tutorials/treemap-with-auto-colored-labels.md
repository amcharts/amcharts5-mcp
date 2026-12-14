---
title: "Treemap with auto-colored labels"
source: "https://docs.amcharts.com/v5/tutorials/treemap-with-auto-colored-labels/"
scraped: "2026-12-14"
---

> This demo shows how we can use adapters to pick a contrasting color for Treemap labels.

This demo shows how we can use [adapters](https://docs.amcharts.com/v5/concepts/settings/adapters/) to pick a contrasting color for [Treemap](https://docs.amcharts.com/v5/charts/hierarchy/treemap/) labels.

## Code

TypeScript:

```ts
series.labels.template.adapters.add("fill", function(fill, target) {
  if (target.dataItem) {
    return am5.Color.alternative(
      target.dataItem.get("rectangle").get("fill"),
      am5.color(0xffffff),
      am5.color(0x000000)
    );
  }
  return fill;
});
```

JavaScript:

```js
series.labels.template.adapters.add("fill", function(fill, target) {
  if (target.dataItem) {
    return am5.Color.alternative(
      target.dataItem.get("rectangle").get("fill"),
      am5.color(0xffffff),
      am5.color(0x000000)
    );
  }
  return fill;
});
```

## Example

Example: [Treemap with auto-colored labels](https://docs.amcharts.com/embeds/v5/treemap-with-auto-colored-labels/). Its code: get_example(path: "examples/docs-demos/treemap-with-auto-colored-labels").
