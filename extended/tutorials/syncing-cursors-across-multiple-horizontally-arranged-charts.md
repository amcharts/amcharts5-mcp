---
title: "Syncing cursors across multiple horizontally-arranged charts"
source: "https://docs.amcharts.com/v5/tutorials/syncing-cursors-across-multiple-horizontally-arranged-charts/"
scraped: "2026-12-14"
---

> This demo shows how we can use XYCursor's cursormoved event to position cursors on other charts simulating the same position.

This demo shows how we can use `XYCursor`'s `cursormoved` event to position cursors on other charts simulating the same position.

## Related code

TypeScript:

```ts
// Sync cursors
const syncedCursors = [
  chart1.get("cursor"), chart2.get("cursor"), chart3.get("cursor")
];

let activeCursor;

am5.array.each(syncedCursors, function(cursor) {
  cursor.events.on("cursormoved", syncCursor);
  cursor.events.on("cursorhidden", hideCursors);
});

function syncCursor(ev) {
  activeCursor = ev.target;
  am5.array.each(syncedCursors, function(cursor) {
    if (cursor !== ev.target) {
      cursor.setTimeout(function() {
        cursor.handleMove(ev.target.getPrivate("lastPoint"), true);
        cursor.set("alwaysShow", true);
      }, 1);
    }
    else {
      cursor.set("alwaysShow", false);
    }
  })
}

function hideCursors(ev) {
  if (ev.target === activeCursor) {
    activeCursor = undefined;
    am5.array.each(syncedCursors, function(cursor) {
      if (cursor !== ev.target) {
        cursor.set("alwaysShow", false);
        cursor.hide(0);
      }
    });
  }
}
```

JavaScript:

```js
// Sync cursors
var syncedCursors = [
  chart1.get("cursor"), chart2.get("cursor"), chart3.get("cursor")
];

var activeCursor;

am5.array.each(syncedCursors, function(cursor) {
  cursor.events.on("cursormoved", syncCursor);
  cursor.events.on("cursorhidden", hideCursors);
});

function syncCursor(ev) {
  activeCursor = ev.target;
  am5.array.each(syncedCursors, function(cursor) {
    if (cursor !== ev.target) {
      cursor.setTimeout(function() {
        cursor.handleMove(ev.target.getPrivate("lastPoint"), true);
        cursor.set("alwaysShow", true);
      }, 1);
    }
    else {
      cursor.set("alwaysShow", false);
    }
  })
}

function hideCursors(ev) {
  if (ev.target === activeCursor) {
    activeCursor = undefined;
    am5.array.each(syncedCursors, function(cursor) {
      if (cursor !== ev.target) {
        cursor.set("alwaysShow", false);
        cursor.hide(0);
      }
    });
  }
}
```

## Demo

Example: [Syncing cursors across multiple horizontally-arranged charts](https://docs.amcharts.com/embeds/v5/syncing-cursors-across-multiple-horizontally-arranged-charts/). Its code: get_example(path: "examples/docs-demos/syncing-cursors-across-multiple-horizontally-arranged-charts").
