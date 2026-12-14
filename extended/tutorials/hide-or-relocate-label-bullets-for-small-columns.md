---
title: "Hide or relocate label bullets for small columns"
source: "https://docs.amcharts.com/v5/tutorials/hide-or-relocate-label-bullets-for-small-columns/"
scraped: "2026-12-14"
---

Sometimes, showing a label on a very small column is not an option. This tutorial will take a look at two ways to fix that issue.

## Hiding labels

First option is to hide labels for small columns.

We can use a private setting `height` change event handler to automatically hide or show the bullet based on height.

The beautiful thing is that it will happen automatically, even across data updates.

TypeScript:

```ts
series.columns.template.onPrivate("height", function(height, target) {
  am5.array.each(target.dataItem.bullets, function(bullet) {
    if (height > 50) {
      bullet.get("sprite").show();
    }
    else {
      bullet.get("sprite").hide();
    }
  });
});
```

JavaScript:

```js
series.columns.template.onPrivate("height", function(height, target) {
  am5.array.each(target.dataItem.bullets, function(bullet) {
    if (height > 50) {
      bullet.get("sprite").show();
    }
    else {
      bullet.get("sprite").hide();
    }
  });
});
```

Example: [Hide bullets for small columns](https://docs.amcharts.com/embeds/v5/hide-bullets-for-small-columns/). Its code: get_example(path: "examples/docs-demos/hide-bullets-for-small-columns").

## Relocating labels

Another option is to relocate the label to a more suitable place, e.g. to place it on top of the label.

We'll use the same approach as we did when hiding labels, but instead of toggling the bullet on or off we'll modify it's `locationY` and some other settings.

TypeScript:

```ts
series.columns.template.onPrivate("height", function(height, target) {
  am5.array.each(target.dataItem.bullets, function(bullet) {
    if (height > 50) {
      bullet.set("locationY", 0.5);
      bullet.get("sprite").set("centerY", am5.p50);
    }
    else {
      bullet.set("locationY", 1);
      bullet.get("sprite").set("centerY", am5.p100);
    }
  });
});
```

JavaScript:

```js
series.columns.template.onPrivate("height", function(height, target) {
  am5.array.each(target.dataItem.bullets, function(bullet) {
    if (height > 50) {
      bullet.set("locationY", 0.5);
      bullet.get("sprite").set("centerY", am5.p50);
    }
    else {
      bullet.set("locationY", 1);
      bullet.get("sprite").set("centerY", am5.p100);
    }
  });
});
```

Example: [Relocating bullets for small columns](https://docs.amcharts.com/embeds/v5/relocating-bullets-for-small-columns/). Its code: get_example(path: "examples/docs-demos/relocating-bullets-for-small-columns").
