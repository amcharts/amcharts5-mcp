---
title: "Daisy-chain multiple chart rendering"
source: "https://docs.amcharts.com/v5/tutorials/daisy-chain-multiple-chart-rendering/"
scraped: "2026-12-14"
---

This tutorial shows how we can implement a simple daisy-chain to render multiple charts one at a time, with a custom delay. This approach might help ease the initial load on a chart-heavy pages.

## Implementing the queue

The idea is this: instead of creating a chart instantly, we wrap it into a function and push the function reference into an array (queue).

TypeScript:

```ts
let queue = [];
let delay = 1000;

function nextChart() {
  let nextFunc = queue.shift();
  nextFunc.call();
  if (queue.length) {
    setTimeout(nextChart, delay);
  }
}
```

JavaScript:

```js
var queue = [];
var delay = 1000;

function nextChart() {
  var nextFunc = queue.shift();
  nextFunc.call();
  if (queue.length) {
    setTimeout(nextChart, delay);
  }
}
```

## Queueing the charts

We can now start adding charts to the queue:

TypeScript:

```ts
queue.push(function() {
  // Create chart #1
});

queue.push(function() {
  // Create chart #2
});

queue.push(function() {
  // Create chart #3
});
```

JavaScript:

```js
queue.push(function() {
  // Create chart #1
});

queue.push(function() {
  // Create chart #2
});

queue.push(function() {
  // Create chart #3
});
```

## Processing the queue

Once we're ready, we start picking one function at a time, calling it, and waiting a bit, before repeating.

TypeScript:

```ts
nextChart();
```

JavaScript:

```js
nextChart();
```

The `nextChart()` function should be called only once. It will check if there are other charts in the queue and will schedule next run of itself automatically.

## Demo

Example: [Daisy-chaining charts](https://docs.amcharts.com/embeds/v5/daisy-chaining-charts/). Its code: get_example(path: "examples/docs-demos/daisy-chaining-charts").
