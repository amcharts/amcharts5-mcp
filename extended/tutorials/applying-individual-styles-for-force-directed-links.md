---
title: "Applying individual styles for Force-directed links"
source: "https://docs.amcharts.com/v5/tutorials/applying-individual-styles-for-force-directed-links/"
scraped: "2026-12-14"
---

> This tutorial will show how we can use adapters to style each link in a Force-directed chart individually.

This tutorial will show how we can use adapters to style each link in a [Force-directed chart](https://docs.amcharts.com/v5/charts/hierarchy/force-directed/) individually.

## Adding styles to data

The easiest way to associate specific styles with a link is to that information to actual data, e.g.:

```json
[{
  name: "Browsers",
  children: [{
    name: "Chrome",
    value: 1,
    stroke: am5.color(0xff0000)
  }, {
    name: "Firefox",
    value: 1
  }, {
    name: "IE",
    value: 1,
  }, {
    name: "Safari",
    value: 1
  }, {
    name: "Opera",
    value: 1,
    stroke: am5.color(0x00ff00)
  }]
}]
```

However, just adding it there will not accomplish anything. We will use an adapter to apply the styles in data to the actual links.

## Using an adapter

As mentioned before, we will use an [adapter](https://docs.amcharts.com/v5/concepts/settings/adapters/) - a custom function which can dynamically modify value of any setting - to look up style info in data, and modify actual setting.

TypeScript:

```ts
series.links.template.adapters.add("stroke", function(width, target) {
  // Get link target data item
  const dataItem = target.get("target");

  // Look up style data in data context
  return dataItem.dataContext.stroke ? dataItem.dataContext.stroke : width;
});
```

JavaScript:

```js
series.links.template.adapters.add("stroke", function(width, target) {
  // Get link target data item
  var dataItem = target.get("target");

  // Look up style data in data context
  return dataItem.dataContext.stroke ? dataItem.dataContext.stroke : width;
});
```

## Applying multiple styles

We can create as many adapters as we need, e.g.:

TypeScript:

```ts
series.links.template.adapters.add("strokeWidth", function(width, target) {
  const dataItem = target.get("target");
  return dataItem.dataContext.strokeWidth ? dataItem.dataContext.strokeWidth : width;
});

series.links.template.adapters.add("strokeOpacity", function(width, target) {
  const dataItem = target.get("target");
  return dataItem.dataContext.strokeOpacity ? dataItem.dataContext.strokeOpacity : width;
});

series.links.template.adapters.add("stroke", function(width, target) {
  const dataItem = target.get("target");
  return dataItem.dataContext.stroke ? dataItem.dataContext.stroke : width;
});
```

JavaScript:

```js
series.links.template.adapters.add("strokeWidth", function(width, target) {
  var dataItem = target.get("target");
  return dataItem.dataContext.strokeWidth ? dataItem.dataContext.strokeWidth : width;
});

series.links.template.adapters.add("strokeOpacity", function(width, target) {
  var dataItem = target.get("target");
  return dataItem.dataContext.strokeOpacity ? dataItem.dataContext.strokeOpacity : width;
});

series.links.template.adapters.add("stroke", function(width, target) {
  var dataItem = target.get("target");
  return dataItem.dataContext.stroke ? dataItem.dataContext.stroke : width;
});
```

## Example

Example: [Applying individual styles for Force-directed links](https://docs.amcharts.com/embeds/v5/applying-individual-styles-for-force-directed-links/). Its code: get_example(path: "examples/docs-demos/applying-individual-styles-for-force-directed-links").
