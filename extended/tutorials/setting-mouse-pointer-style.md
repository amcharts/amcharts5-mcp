---
title: "Setting mouse pointer style"
source: "https://docs.amcharts.com/v5/tutorials/setting-mouse-pointer-style/"
scraped: "2026-12-14"
---

This tutorial will show how we can change cursor style when hovering over some chart element.

## Setting cursor style

We can use any element's `cursorOverStyle` setting to specify which cursor to show when it is hovered by a mouse cursor.

TypeScript:

```ts
series.slices.template.setAll({
  cursorOverStyle: "pointer"
});
```

JavaScript:

```js
series.slices.template.setAll({
  cursorOverStyle: "pointer"
});
```

## Available styles

The following table lists a few of the most common cursor styles. For a full list refer to this [Mozilla doc](https://developer.mozilla.org/en-US/docs/Web/CSS/cursor).

| Style       | Example                                                                                                    |
| ----------- | ---------------------------------------------------------------------------------------------------------- |
| `"default"` | ![Arrow pointer](https://docs.amcharts.com/v5/images/tutorials/setting-mouse-pointer-style/default.gif)                             |
| `"pointer"` | ![Pointing hand pointer](https://docs.amcharts.com/v5/images/tutorials/setting-mouse-pointer-style/pointer.gif)                     |
| `"grab"`    | ![Open hand pointer](https://docs.amcharts.com/v5/images/tutorials/setting-mouse-pointer-style/grab.gif)                            |
| `"zoom-in"` | ![Magnifying glass pointer with a plus sign](https://docs.amcharts.com/v5/images/tutorials/setting-mouse-pointer-style/zoom-in.gif) |

## Example

Example: [Setting mouse pointer style](https://docs.amcharts.com/embeds/v5/setting-mouse-pointer-style/). Its code: get_example(path: "examples/docs-demos/setting-mouse-pointer-style").
