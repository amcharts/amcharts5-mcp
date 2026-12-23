---
title: "IPart"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/ipart/"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

A part an object's `properties` can configure.

• `listTemplate`: a list of parts made from a template, configured with `{"properties": {"template": {...}}}` (a series' `columns`) • `template`: a template, configured with `{"settings": {...}}` • `object`: one object that exists, configured in place (a chart's `plotContainer`) • `list`: a list to put objects in (a chart's `series`) • `value`: anything else

## Inheritance

Extends: (none)
TypeScript: `am5plugins_ai.IPart` (`import type { IPart } from "@amcharts/amcharts5/plugins/ai"`)

## Properties

- **kind** (`"object" | "list" | "value" | "listTemplate" | "template"`)
- **of** (`string`) — The class of the part, or of the list's items
- **ofAny** (`string[]`) — All the classes a list's items can be, when there is a choice
