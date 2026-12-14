---
title: "Consistent radius of outer circles of a Force-Directed Tree"
source: "https://docs.amcharts.com/v5/tutorials/consistent-radius-of-outer-circles-of-a-force-directed-tree/"
scraped: "2026-12-14"
---

> This demo shows how we can use adapters to make radius of node's outer circle be consistent, regardless of the size of the node.

This demo shows how we can use [adapters](https://docs.amcharts.com/v5/concepts/settings/adapters/) to make radius of node's outer circle be consistent, regardless of the size of the node.

To make that happen, all we need to do is to create adapters to fix outer circle's `scale` at `1` as well as add fixed number of pixels to its `radius`:

TypeScript:

```ts
series.outerCircles.template.adapters.add("scale", function() {
  return 1;
});

series.outerCircles.template.adapters.add("radius", function(radius) {
  return radius + 5;
});
```

JavaScript:

```js
series.outerCircles.template.adapters.add("scale", function() {
  return 1;
});

series.outerCircles.template.adapters.add("radius", function(radius) {
  return radius + 5;
});
```

Example: [Consistent width of outer circles of a Force-Directed Tree](https://docs.amcharts.com/embeds/v5/consistent-width-of-outer-circles-of-a-force-directed-tree/). Its code: get_example(path: "examples/docs-demos/consistent-width-of-outer-circles-of-a-force-directed-tree").
