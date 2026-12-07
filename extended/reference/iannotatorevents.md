---
title: "IAnnotatorEvents"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/iannotatorevents/"
generatedFrom: "@amcharts/amcharts5@5.25.1"
---

## Inheritance

Extends: IEntityEvents
TypeScript: not exported by name from the package.

## Events

- **opened** (`{}`) — Annotation mode opened. _Since 5.25.0._
- **closed** (`{ cancelled: boolean; }`) — Annotation mode closed. `cancelled` is `true` if the changes were discarded. _Since 5.25.0._
- **annotationschanged** (`{}`) — The user changed the annotations. _Since 5.25.0._
