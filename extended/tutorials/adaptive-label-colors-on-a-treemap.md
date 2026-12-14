---
title: "Adaptive label colors on a Treemap"
source: "https://docs.amcharts.com/v5/tutorials/adaptive-label-colors-on-a-treemap/"
scraped: "2026-12-14"
---

This demo shows how we can use adapters to automatically color Treemap labels so they standout over node background.

## Related code

TypeScript:

```ts
series.labels.template.adapters.add("fill", function(fill, target) {
  if (target.dataItem) {
    let bgcolor = target.dataItem.get("rectangle").get("fill");
    return am5.Color.alternative(bgcolor, am5.color(0x000000), am5.color(0xffffff))
    
  }
  return fill;
});
```

JavaScript:

```js
series.labels.template.adapters.add("fill", function(fill, target) {
  if (target.dataItem) {
    var bgcolor = target.dataItem.get("rectangle").get("fill");
    return am5.Color.alternative(bgcolor, am5.color(0x000000), am5.color(0xffffff))
    
  }
  return fill;
});
```

## Demo

Example: [Adaptive label colors on a Treemap](https://docs.amcharts.com/embeds/v5/adaptive-label-colors-on-a-treemap/). Its code: get_example(path: "examples/docs-demos/adaptive-label-colors-on-a-treemap").
