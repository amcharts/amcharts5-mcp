---
title: "IAnnotationPin"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/iannotationpin/"
generatedFrom: "@amcharts/amcharts5@5.25.1"
---

What an annotation is pinned to, so that it moves with it.

## Inheritance

Extends: (none)
TypeScript: `am5plugins_exporting.IAnnotationPin` (`import type { IAnnotationPin } from "@amcharts/amcharts5/plugins/exporting"`)

## Properties

- **kind** (`"xy" | "geo" | "item"`) — • `"xy"` - values of an XY chart's axes. • `"geo"` - geographic coordinates on a map. • `"item"` - a pie slice, a hierarchy node, a flow node, or a column or data point of a radar or timeline chart.
- **target** (`string | number`) — The chart or series: its `id` setting, or its index among the charts and series annotations can be pinned to, in the order they are drawn.
- **xAxis** (`string | number`) — For `"xy"`: the X axis, as its `id` or its index in `xAxes`.
- **yAxis** (`string | number`) — For `"xy"`: the Y axis, as its `id` or its index in `yAxes`.
- **item** (`string | number | number[]`) — For `"item"`: the item, as its ID, category, or index path from the top of a hierarchy. On a radar or timeline chart: the index of the series and of its data item.
- **space** (`"radial" | "box" | "polar" | "point"`) — For `"item"`: `"polar"` for a slice, `"point"` for a data point (the annotation's points are pixel offsets from it), `"radial"` for a line's end on a round node (distance from its center, in radii, and an angle; the end is drawn on the side facing the line's other end), `"box"` otherwise.
