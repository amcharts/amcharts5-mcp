---
title: "Using adapters on category axis labels"
source: "https://docs.amcharts.com/v5/tutorials/using-adapters-on-category-axis-labels/"
scraped: "2026-12-14"
---

> This demo shows how we can dynamically modify labels of the CategoryAxis using an adapter.

This demo shows how we can dynamically modify labels of the `CategoryAxis` using [an adapter](https://docs.amcharts.com/v5/concepts/settings/adapters/).

We need to add an adapter on an axis label template, which is accessible via axis' renderer:

TypeScript:

```ts
xAxis.get("renderer").labels.template.adapters.add("text", function(text, target) {
  if (target.dataItem && target.dataItem.dataContext) {
    return target.dataItem.dataContext.categoryLabel;
  }
  return text;
});
```

JavaScript:

```js
xAxis.get("renderer").labels.template.adapters.add("text", function(text, target) {
  if (target.dataItem && target.dataItem.dataContext) {
    return target.dataItem.dataContext.categoryLabel;
  }
  return text;
});
```

In this particular example, actual category name is being replaced with a different value extracted from data.

Example: [Using adapaters on CategoryAxis labels](https://docs.amcharts.com/embeds/v5/using-adapaters-on-categoryaxis-labels/). Its code: get_example(path: "examples/docs-demos/using-adapaters-on-categoryaxis-labels").
