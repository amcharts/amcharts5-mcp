---
title: "Annotator"
type: "class"
source: "https://docs.amcharts.com/v5/reference/annotator/"
generatedFrom: "@amcharts/amcharts5@5.25.1"
---

Lets the user draw annotations over the chart: shapes, lines, arrows, text and callouts. They are drawn as part of the chart, so they are exported with it.

Annotations can be pinned to what is under them, so they move and zoom with it: values of an XY chart's axes, a place on a map, a pie slice, or a hierarchy or flow node.

Docs: https://docs.amcharts.com/v5/concepts/exporting/annotator/

## Import

```js
import * as am5plugins_exporting from "@amcharts/amcharts5/plugins/exporting";

am5plugins_exporting.Annotator.new(root, { /* settings */ });
```

## Inheritance

Extends: Entity → Settings

## Settings and related interfaces

- Settings: `IAnnotatorSettings` — get_api_reference shows it after this page
- Private settings: `IAnnotatorPrivate`
- Events: `IAnnotatorEvents`

## Properties

Public properties (not settings):

- **annotationsContainer** (`Container`) — Container with the annotations.
- **container** (`Container`) — Layer container with the annotations, and the toolbar while annotation mode is open.

## Methods

- `cancel(): Promise<void>` — Closes annotation mode, discarding the changes made since it opened.
- `clear(): void` — Removes all annotations.
- `close(): Promise<void>` — Closes annotation mode, keeping the changes. The annotations stay on the chart.
- `getMarkerArea(): Promise<any>` — **Deprecated:** Use the Annotator's own methods, settings and events The earlier versions returned the marker.js `MarkerArea` here. This returns a stand-in with its most used members, which warn that they are deprecated and do what they can. Returns: Stand-in for MarkerArea
- `isOpen(): boolean` — Whether annotation mode is open. _Since 5.25.0._
- `open(): Promise<void>` — Opens annotation mode: shows the toolbar, and stops interaction with the chart until annotation mode is closed.
- `toggle(): Promise<void>` — Opens annotation mode, or closes it, keeping the changes, if it is open.

## Other inherited methods

Names only — see the declaring class's page (e.g. `get_api_reference("Entity")`) for signatures and descriptions.

- _Entity_: get, isType, remove, set, setTimeout
- _Settings_: animate, dispose, has, isDisposed, off, offDebounced, offDebouncedPrivate, offPrivate, on, onDebounced, onPrivate, onPrivateDebounced, once, onceDebounced, removeAll, setAll
