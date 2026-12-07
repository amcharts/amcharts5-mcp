---
title: "IAnnotation"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/iannotation/"
generatedFrom: "@amcharts/amcharts5@5.25.1"
---

An annotation, as stored in the `Annotator`'s `annotations` setting.

Colors are CSS color strings. Sizes are in pixels.

## Inheritance

Extends: (none)
TypeScript: `am5plugins_exporting.IAnnotation` (`import type { IAnnotation } from "@amcharts/amcharts5/plugins/exporting"`)

## Properties

- **shape** (`AnnotationShape`) — Shape of the annotation.
- **points** (`IAnnotationPoint[]`) — Points that define the annotation: • `"rectangle"`, `"ellipse"`, `"caption"`: two opposite corners. • `"icon"`: two opposite corners of the box the icon fits in. • `"line"`: start and end. • `"curve"`: start, end and control point. • `"polyline"`: every point, in order. Each is pinned to what it is on. • `"freehand"`: every point of the line; or, for one drawn with an earlier version, two corners of `image`. • `"text"`: center. • `"callout"`: the point it points at, and the center of its box.
- **pin** (`IAnnotationPin`) — What the annotation is pinned to. Without one, it stays where it is on the chart's area.
- **closed** (`boolean`) — A `"polyline"` goes back from its last point to its first. _Since 5.25.0._
- **ariaLabel** (`string`) — What screen readers say for the annotation. If not set: its tool's name, its text, and what it is pinned to (a slice, a node, a data item). An annotation with no text that isn't pinned to such an item (a frame on an XY chart, a shape pinned to the screen) is read only if this is set. Set it to `""` to keep an annotation from screen readers. _Since 5.25.0._
- **tool** (`AnnotationTool`) — The tool the annotation was made with, if not one named after its shape.
- **stroke** (`string`) — Line color.
- **strokeWidth** (`number`) — Line width.
- **strokeDasharray** (`number[]`) — Line dash pattern, e.g. `[3, 3]`.
- **fill** (`string`) — Fill color. None if not set.
- **fillOpacity** (`number`) — Opacity of the fill (0-1).
- **opacity** (`number`) — Opacity of the whole annotation (0-1).
- **blur** (`number`) — A rectangle blurs what is under it: from `0` (no blur) to `1` (most). Its fill, if any, tints the blur. Used by the `"cover"` tool. _Since 5.25.0._
- **icon** (`string`) — SVG path of an `"icon"` annotation, drawn in a 50 by 50 box. _Since 5.25.0._
- **rotation** (`number`) — Rotation in degrees, around the center.
- **startCap** (`AnnotationCap`) — What the line has at its start.
- **endCap** (`AnnotationCap`) — What the line has at its end.
- **text** (`string`) — Text of a text, callout or caption.
- **textColor** (`string`) — Text color.
- **fontFamily** (`string`) — Font family.
- **fontSize** (`number`) — Font size.
- **width** (`number`) — Width of a text or callout box. Text wraps to it. Fits the text if not set.
- **image** (`string`) — Image of a hand-drawn line made with an earlier version, as a data URL.
- **notes** (`string`) — Notes, kept from annotations made with an earlier version.
