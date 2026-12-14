---
title: "Tooltip with a pointer on the side"
source: "https://docs.amcharts.com/v5/tutorials/tooltip-with-a-pointer-on-the-side/"
scraped: "2026-12-14"
---

> This demo shows how we can use an adapter to dynamically update tooltip bounds, so that tooltip pointer is attached to its left side, rather than in the middle.

This demo shows how we can use an [adapter](https://docs.amcharts.com/v5/concepts/settings/adapters/) to dynamically update [tooltip](https://docs.amcharts.com/v5/concepts/common-elements/tooltips/) bounds, so that tooltip pointer is attached to its left side, rather than in the middle.

## Code

TypeScript:

```ts
tooltip.adapters.add("bounds", function(bounds, target) {
  if (bounds) {
    bounds.left = target.get("pointTo").x - 20;
  }
  return bounds;
});
```

JavaScript:

```js
tooltip.adapters.add("bounds", function(bounds, target) {
  if (bounds) {
    bounds.left = target.get("pointTo").x - 20;
  }
  return bounds;
});
```

## Demo

Example: [Tooltip with a pointer on the side](https://docs.amcharts.com/embeds/v5/tooltip-with-a-pointer-on-the-side/). Its code: get_example(path: "examples/docs-demos/tooltip-with-a-pointer-on-the-side").
