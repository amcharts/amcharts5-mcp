---
title: "AnnotationElement"
type: "class"
source: "https://docs.amcharts.com/v5/reference/annotationelement/"
generatedFrom: "@amcharts/amcharts5@5.25.1"
---

Draws one annotation of an `Annotator`.

## Import

Not exported from any `@amcharts/amcharts5` entry point (internal class).

## Inheritance

Extends: Container → Sprite → Entity → Settings

## Settings and related interfaces

- Settings: `IAnnotationElementSettings` — get_api_reference shows it after this page
- Private settings: `IAnnotationElementPrivate`
- Events: `IAnnotationElementEvents`

## Properties

Public properties (not settings):

- **annotation** (`IAnnotation`) — The annotation drawn.
- **blurred** (`boolean`) — Whether the annotation blurs what is under it.
- **body** (`Container`) — Holds the shapes. It is moved and rotated for box shapes.
- **caps** (`Graphics`) — Arrow heads and ticks.
- **graphics** (`Graphics`) — The shape itself.
- **hit** (`Graphics`) — A wider, invisible copy of a line, so it is easier to pick.
- **label** (`Label`) — Label of a text, callout or caption, if it has one.
- **points** (`IPoint[]`) — Where its points are now, relative to the `Root`.

## Methods

- `refreshBlur(): void` — Copies what is under a blurring annotation again: the chart's layers below the annotations' one, scaled down and back up.
- `render(points: Array<IPoint>): void` — Draws the annotation with its points at `points`.
- `setClip(bounds: IBounds | undefined): void` — Clips the annotation to `bounds`, or stops clipping it.

## Other inherited methods

Names only — see the declaring class's page (e.g. `get_api_reference("Container")`) for signatures and descriptions.

- _Container_: allChildren, contentHeight, contentWidth, eachChildren, innerHeight, innerWidth, scrollToChild
- _Sprite_: appear, compositeOpacity, compositeRotation, compositeScale, depth, getDateFormatter, getDurationFormatter, getNumberFormatter, getTooltip, height, hide, hideTooltip, hover, isDragging, isFocus, isHidden, isHiding, isHover, isShowing, isVisible, isVisibleDeep, markDirtyKey, maxHeight, maxWidth, show, showTooltip, toBack, toFront, toGlobal, toLocal, unhover, width, x, y
- _Entity_: get, isType, remove, set, setTimeout
- _Settings_: animate, dispose, has, isDisposed, off, offDebounced, offDebouncedPrivate, offPrivate, on, onDebounced, onPrivate, onPrivateDebounced, once, onceDebounced, removeAll, setAll
