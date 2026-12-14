---
title: "Disabling context menu on chart"
source: "https://docs.amcharts.com/v5/tutorials/disabling-context-menu-on-chart/"
scraped: "2026-12-14"
---

> Normally, browsers will display a context menu when you press right mouse button over some element. If done over amCharts 5, it will display a context menu for a <canvas> element. This tutorial will show how you can disable default behavior of a right-click on canvas elements, as well as attach built-in rightclick event to apply your own logic.

Normally, browsers will display a context menu when you press right mouse button over some element. If done over amCharts 5, it will display a context menu for a `<canvas>` element. This tutorial will show how you can disable default behavior of a right-click on canvas elements, as well as attach built-in `rightclick` event to apply your own logic.

## Disabling built-in context menu

To disable default context menu, we'll need to cancel `contextmenu` event, on the `<div>` root element is placed in:

TypeScript:

```ts
root.dom.addEventListener("contextmenu", function(ev) {
  ev.preventDefault();
});
```

JavaScript:

```js
root.dom.addEventListener("contextmenu", function(ev) {
  ev.preventDefault();
});
```

Or we can use amCharts 5' built-in utility, which returns a `Disposer`:

TypeScript:

```ts
am5.utils.addEventListener(root.dom, "contextmenu", function(ev) {
  ev.preventDefault();
});
```

JavaScript:

```js
am5.utils.addEventListener(root.dom, "contextmenu", function(ev) {
  ev.preventDefault();
});
```

And to be completely on the safe side, we can add that disposer to root element disposer list, so when root element is disposed, the event handler goes with it:

TypeScript:

```ts
root.addDisposer(
  am5.utils.addEventListener(root.dom, "contextmenu", function(ev) {
    ev.preventDefault();
  })
);
```

JavaScript:

```js
root.addDisposer(
  am5.utils.addEventListener(root.dom, "contextmenu", function(ev) {
    ev.preventDefault();
  })
);
```

## Adding right-click event

With built-in context menu out of the way, we can add amCharts `rightclick` event on the target elements.

The following code adds one to Force-directed tree nodes:

TypeScript:

```ts
series.nodes.template.events.on("rightclick", function(ev) {
  console.log("Right click")
});
```

JavaScript:

```js
series.nodes.template.events.on("rightclick", function(ev) {
  console.log("Right click")
});
```

Example: [Disabling built-in context menu](https://docs.amcharts.com/embeds/v5/disabling-built-in-context-menu/). Its code: get_example(path: "examples/docs-demos/disabling-built-in-context-menu").
