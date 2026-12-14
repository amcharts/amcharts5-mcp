---
title: "Pre-hiding pie chart slices"
source: "https://docs.amcharts.com/v5/tutorials/pre-hiding-pie-chart-slices/"
scraped: "2026-12-14"
---

This short tutorial will show how to pre-hide individual slices of a pie chart, in this case ones that have zero value.

## Hiding a slice

To a hide a slice on a pie series (or any other percent series for that matter), we need to call the `hide()` method of its data item.

For example, the following code will hide the second slice in series:

TypeScript:

```ts
series.dataItems[1].hide(0);
```

JavaScript:

```js
series.dataItems[1].hide(0);
```

> **Note:** The number in parameter of `hide()` means duration (in milliseconds) the hiding animation will take. Use zero for immediate hide.

## Waiting for data

Please note, that data items for the series might not be ready immediately.

To work around that we can use series' `datavalidated` event, which kicks in when data is parsed and all data items are created.

TypeScript:

```ts
series.events.on("datavalidated", function() {
  series.dataItems[1].hide(0)
});
```

JavaScript:

```js
series.events.on("datavalidated", function() {
  series.dataItems[1].hide(0)
});
```

## Filtering slices to hide

Now, one thing left is to filter out actual slices (data items) to hide:

TypeScript:

```ts
series.events.on("datavalidated", function() {
  am5.array.each(series.dataItems, function(dataItem) {
    if (dataItem.get("value") == 0) {
      dataItem.hide();
    }
  })
});
```

JavaScript:

```js
series.events.on("datavalidated", function() {
  am5.array.each(series.dataItems, function(dataItem) {
    if (dataItem.get("value") == 0) {
      dataItem.hide();
    }
  })
});
```

You could use any logic to filtering slices, too.

The following code will check for `hidden` value in source data:

TypeScript:

```ts
series.events.on("datavalidated", function() {
  am5.array.each(series.dataItems, function(dataItem) {
    if (dataItem.dataContext.hidden) {
      dataItem.hide();
    }
  })
});
```

JavaScript:

```js
series.events.on("datavalidated", function() {
  am5.array.each(series.dataItems, function(dataItem) {
    if (dataItem.dataContext.hidden) {
      dataItem.hide();
    }
  })
});
```

## Removing filtered slices from legend

We can use `datavalidated` to selectively populate legend data, too:

TypeScript:

```ts
series.events.on("datavalidated", function() {
  am5.array.each(series.dataItems, function(dataItem) {
    if (dataItem.get("value") == 0) {
      dataItem.hide();
    }
  });

  // Replace the items, as this runs after each data update
  legend.data.setAll(series.dataItems.filter(function(dataItem) {
    return dataItem.get("value") != 0;
  }));
});
```

JavaScript:

```js
series.events.on("datavalidated", function() {
  am5.array.each(series.dataItems, function(dataItem) {
    if (dataItem.get("value") == 0) {
      dataItem.hide();
    }
  });

  // Replace the items, as this runs after each data update
  legend.data.setAll(series.dataItems.filter(function(dataItem) {
    return dataItem.get("value") != 0;
  }));
});
```

## Example

Example: [Pre-hiding slices with zero values](https://docs.amcharts.com/embeds/v5/pre-hiding-slices-with-zero-values/). Its code: get_example(path: "examples/docs-demos/pre-hiding-slices-with-zero-values").
