---
title: "Changing XYCursor's behavior based on SHIFT key"
source: "https://docs.amcharts.com/v5/tutorials/changing-xycursors-behavior-based-on-shift-key/"
scraped: "2026-12-14"
---

> This demo shows how we can dynamically alternate the XYCursor's behavior between zooming and panning based on whether SHIFT key pressed or not.

This demo shows how we can dynamically alternate the `XYCursor`'s behavior between zooming and panning based on whether SHIFT key pressed or not.

## Related code

TypeScript:

```ts
document.addEventListener("keydown", function(e) {
  if (e.shiftKey) {
    chart.set("panX", true);
    cursor.set("behavior", "none");
  }
});

document.addEventListener("keyup", function(e) {
  if (!e.shiftKey) {
    chart.set("panX", false);
    cursor.set("behavior", "zoomX");
  }
});
```

JavaScript:

```js
document.addEventListener("keydown", function(e) {
  if (e.shiftKey) {
    chart.set("panX", true);
    cursor.set("behavior", "none");
  }
});

document.addEventListener("keyup", function(e) {
  if (!e.shiftKey) {
    chart.set("panX", false);
    cursor.set("behavior", "zoomX");
  }
});
```

## Demo

Example: [Changing XYCursor's behavior based on SHIFT key](https://docs.amcharts.com/embeds/v5/changing-xycursors-behavior-based-on-shift-key/). Its code: get_example(path: "examples/docs-demos/changing-xycursors-behavior-based-on-shift-key").
