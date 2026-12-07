---
title: "IAnnotationPoint"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/iannotationpoint/"
generatedFrom: "@amcharts/amcharts5@5.25.1"
---

A point of an annotation. What `x` and `y` mean depends on the annotation's `pin`:

• No pin: share of the chart's width and height (0-1). • `"xy"`: values of the X and Y axes (a timestamp on a date axis, a category on a category axis). • `"geo"`: longitude (`x`) and latitude (`y`). • `"item"`: share of the item's width and height (0-1), or for a slice the share of its arc (`x`) and its thickness (`y`).

## Inheritance

Extends: (none)
TypeScript: `am5plugins_exporting.IAnnotationPoint` (`import type { IAnnotationPoint } from "@amcharts/amcharts5/plugins/exporting"`)

## Properties

- **pin** (`IAnnotationPin`) — What this point is pinned to, if not the annotation's `pin`: e.g. a line from one node to another has its end pinned to the other node. `x` and `y` are then relative to this pin. _Since 5.25.0._
- **x** (`string | number`) — Horizontal position.
- **y** (`string | number`) — Vertical position.
- **xl** (`number`) — For a category on the X axis: where in its cell (0-1).
- **yl** (`number`) — For a category on the Y axis: where in its cell (0-1).
