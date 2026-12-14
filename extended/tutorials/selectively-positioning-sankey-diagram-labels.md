---
title: "Selectively positioning Sankey diagram labels"
source: "https://docs.amcharts.com/v5/tutorials/selectively-positioning-sankey-diagram-labels/"
scraped: "2026-12-14"
---

> It's possible to selectively specify the location of Sankey diagram labels, based on the position of their parent Nodes. This tutorial will show how.

It's possible to selectively specify the location of [Sankey diagram](https://docs.amcharts.com/v5/charts/flow-charts/sankey-diagram/) labels, based on the position of their parent Nodes. This tutorial will show how.

## Moving labels

We're going to use an [adapter](https://docs.amcharts.com/v5/concepts/settings/adapters/) to dynamically change value of a label's `centerX` setting.

If the node is a left-most node (does not have any incoming links) we'll position its labels aligned to the right.

For right-most nodes (no outgoing links) we'll align the label to the left (`centerX: am5.p100`).

The rest of the intermediate nodes will have their labels centered.

TypeScript:

```ts
series.nodes.labels.template.setAll({
  fontWeight: "bold",
  x: am5.p50,
  paddingLeft: 15,
  paddingRight: 15
});

series.nodes.labels.template.adapters.add("centerX", function(center, target) {
  if (target.dataItem.get("incomingLinks", []) == 0) {
    return am5.p0;
  }
  else if (target.dataItem.get("outgoingLinks", []) == 0) {
    return am5.p100;
  }
  return am5.p50;
});
```

JavaScript:

```js
series.nodes.labels.template.setAll({
  fontWeight: "bold",
  x: am5.p50,
  paddingLeft: 15,
  paddingRight: 15
});

series.nodes.labels.template.adapters.add("centerX", function(center, target) {
  if (target.dataItem.get("incomingLinks", []) == 0) {
    return am5.p0;
  }
  else if (target.dataItem.get("outgoingLinks", []) == 0) {
    return am5.p100;
  }
  return am5.p50;
});
```

## Example

Example: [Selectively positioning Sankey diagram labels](https://docs.amcharts.com/embeds/v5/selectively-positioning-sankey-diagram-labels/). Its code: get_example(path: "examples/docs-demos/selectively-positioning-sankey-diagram-labels").
