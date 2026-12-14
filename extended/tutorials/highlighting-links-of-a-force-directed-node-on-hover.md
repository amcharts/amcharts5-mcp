---
title: "Highlighting links of a force-directed node on hover"
source: "https://docs.amcharts.com/v5/tutorials/highlighting-links-of-a-force-directed-node-on-hover/"
scraped: "2026-12-14"
---

> This demo uses pointerover and pointerout events on force-directed series' nodes, to automatically highlight all links going out of it. It makes use of an array of links contained in node's data item's links setting to automatically apply or remove "active" state.

This demo uses `pointerover` and `pointerout` events on force-directed series' nodes, to automatically highlight all links going out of it. It makes use of an array of [links](https://docs.amcharts.com/v5/charts/hierarchy/force-directed/#links) contained in node's data item's `links` setting to automatically apply or remove `"active"` [state](https://docs.amcharts.com/v5/concepts/settings/states/).

## Code

TypeScript:

```ts
series.links.template.setAll({
  strokeWidth: 1,
  strokeOpacity: 0.5
});

series.links.template.states.create("active", {
  strokeWidth: 3,
  strokeOpacity: 1
});

series.nodes.template.events.on("pointerover", function(ev) {
  am5.array.each(ev.target.dataItem.get("links"), function(link) {
    link.set("active", true);
  });
});

series.nodes.template.events.on("pointerout", function(ev) {
  am5.array.each(ev.target.dataItem.get("links"), function(link) {
    link.set("active", false);
  });
});
```

JavaScript:

```js
series.links.template.setAll({
  strokeWidth: 1,
  strokeOpacity: 0.5
});

series.links.template.states.create("active", {
  strokeWidth: 3,
  strokeOpacity: 1
});

series.nodes.template.events.on("pointerover", function(ev) {
  am5.array.each(ev.target.dataItem.get("links"), function(link) {
    link.set("active", true);
  });
});

series.nodes.template.events.on("pointerout", function(ev) {
  am5.array.each(ev.target.dataItem.get("links"), function(link) {
    link.set("active", false);
  });
});
```

## Demo

Example: [Highlighting force-directed node's links on hover](https://docs.amcharts.com/embeds/v5/highlighting-force-directed-nodes-links-on-hover/). Its code: get_example(path: "examples/docs-demos/highlighting-force-directed-nodes-links-on-hover").
