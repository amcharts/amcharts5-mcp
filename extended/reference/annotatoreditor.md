---
title: "AnnotatorEditor"
type: "class"
source: "https://docs.amcharts.com/v5/reference/annotatoreditor/"
generatedFrom: "@amcharts/amcharts5@5.25.1"
---

The annotation mode of an `Annotator`: its toolbar, and drawing, picking and changing annotations. Loaded when annotation mode first opens.

## Import

Not exported from any `@amcharts/amcharts5` entry point (internal class).

## Inheritance

Extends: (none)

## Properties

Public properties (not settings):

- **annotator** (`Annotator`)
- **body** (`Container`)
- **cancelButton** (`Button`)
- **clearButton** (`Button`)
- **colorPicker** (`ColorPicker`)
- **deleteButton** (`Button`)
- **grip** (`Container`)
- **handlesContainer** (`Container`)
- **layoutButton** (`Button`)
- **okButton** (`Button`)
- **outline** (`Graphics`)
- **pinButton** (`Button`)
- **pinTo** (`"chart" | "screen"`)
- **redoButton** (`Button`)
- **selected** (`IAnnotatorItem`)
- **styleContainer** (`Container`)
- **surface** (`Rectangle`)
- **tool** (`Tool`)
- **toolbar** (`Container`)
- **toolButtons** (`{ [tool: string]: Button; }`)
- **toolsContainer** (`Container`)
- **undoButton** (`Button`)

## Methods

- `clear(): void`
- `close(): void` — Hides the toolbar and ends annotation mode.
- `deleteSelected(): void`
- `dispose(): void`
- `open(): void` — Shows the toolbar and starts annotation mode.
- `redo(): void`
- `select(item: IAnnotatorItem | undefined): void` — Selects an annotation, showing its grips.
- `setTool(tool: Tool, keepSelection?: boolean): void` — Picks the tool used for the next annotation.
- `undo(): void`
