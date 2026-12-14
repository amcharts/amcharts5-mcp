---
title: "Focusable pie slices with perfect outline"
source: "https://docs.amcharts.com/v5/tutorials/focusable-pie-slices-with-perfect-outline/"
scraped: "2026-12-14"
---

This demo shows how we can hide default rectangular bracket for focused pie slice as well as apply custom state to highlight focused one.

## Code

TypeScript:

```ts
series.slices.template.states.create("focused", {
  stroke: am5.color(0x000000),
  strokeWidth: 3
});

series.slices.template.setAll({
  focusable: true
});

series.slices.template.events.on("focus", function(ev) {
  ev.target.states.apply("focused");
  // above the other slices, or they cover half of the outline
  ev.target.toFront();
});

series.slices.template.events.on("blur", function(ev) {
  ev.target.states.apply("default");
});
```

JavaScript:

```js
series.slices.template.states.create("focused", {
  stroke: am5.color(0x000000),
  strokeWidth: 3
});

series.slices.template.setAll({
  focusable: true
});

series.slices.template.events.on("focus", function(ev) {
  ev.target.states.apply("focused");
  // above the other slices, or they cover half of the outline
  ev.target.toFront();
});

series.slices.template.events.on("blur", function(ev) {
  ev.target.states.apply("default");
});
```

## CSS

The following CSS will hide the built-in rectangular focus highlighter.

```css
.am5-focus-container div[role=button] {
  opacity: 0;
}
```

## Example

Example: [Focusable pie slices with perfect outline](https://docs.amcharts.com/embeds/v5/focusable-pie-slices-with-perfect-outline/). Its code: get_example(path: "examples/docs-demos/focusable-pie-slices-with-perfect-outline").
