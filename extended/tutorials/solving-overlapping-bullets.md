---
title: "Solving overlapping bullets"
source: "https://docs.amcharts.com/v5/tutorials/solving-overlapping-bullets/"
scraped: "2026-12-14"
---

This short tutorial shows a couple of ways to solve the situations where multiple series can have label bullets shown, and thus may overlap with each other.

## Hiding the labels that overlap

If not every label has to be shown, set [`autoLabels: true`](https://docs.amcharts.com/v5/concepts/common-elements/bullets/#hiding-overlapping-labels) on each series. A label that would overlap one shown before it, also one of another series, is hidden, and comes back when there is room:

TypeScript:

```ts
series1.set("autoLabels", true);
series2.set("autoLabels", true);
```

JavaScript:

```js
series1.set("autoLabels", true);
series2.set("autoLabels", true);
```

To keep all the labels, move them apart.

## Repositioning with an event

We can use the labels' `positionchanged` event to check for overlap with the other series' bullets, and change the label's `centerY` setting, so it is either moved down or up.

Example: [Solving bullet overlapping](https://docs.amcharts.com/embeds/v5/solving-bullet-overlapping/). Its code: get_example(path: "examples/docs-demos/solving-bullet-overlapping").

## Differentiating alignment

Another option, is to use different [alignment of bullets](https://docs.amcharts.com/v5/concepts/common-elements/bullets/#positioning) for series.

Example: [Solving bullet overlapping](https://docs.amcharts.com/embeds/v5/solving-bullet-overlapping-2/). Its code: get_example(path: "examples/docs-demos/solving-bullet-overlapping-2").
