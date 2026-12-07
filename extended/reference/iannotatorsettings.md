---
title: "IAnnotatorSettings"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/iannotatorsettings/"
generatedFrom: "@amcharts/amcharts5@5.25.1"
---

## Inheritance

Extends: IEntitySettings
Settings of: `am5plugins_exporting.Annotator` (see its page for the class)
TypeScript: not exported by name from the package.

## Settings

- **layer** (`number`) — default `1000` _(class default)_ — Layer the annotations are drawn on, above the chart.
- **annotations** (`IAnnotation[]`) — The annotations. Setting it draws them, e.g. to restore annotations saved earlier. It is updated when annotation mode closes. _Since 5.25.0._
- **pinTo** (`"chart" | "screen"`) — default `"chart"` _(theme)_ — What new annotations are pinned to: • `"chart"` - what is under them: values of an XY chart's axes, a place on a map, a pie slice, or a hierarchy or flow node. They then move, resize and zoom with it. Where there is nothing to pin to, they stay where they are on the chart's area. • `"screen"` - where they are on the chart's area. The user can switch it in the toolbar. _Since 5.25.0._
- **toolbarLayout** (`"auto" | "horizontal" | "vertical"`) — default `"auto"` _(theme)_ — How the toolbar is laid out when annotation mode opens: in rows along the chart's top, or in a column by its left edge. `"auto"` picks a column if the chart is taller than it is wide, and rows otherwise. The user can switch it, move the toolbar by its grip, and collapse it by clicking the grip. _Since 5.25.0._
- **buttons** (`AnnotatorButton[]`) — default `["pin", "undo", "redo", "delete", "clear", "layout", "done"]` _(theme)_ — Buttons in the toolbar besides the tools, in their usual places: • `"pin"` - pins new annotations to the chart or to the screen. • `"undo"`, `"redo"`. • `"delete"` - removes the selected annotation. • `"clear"` - removes all annotations, once confirmed. • `"layout"` - lays the toolbar out in rows or in a column. • `"done"` - closes annotation mode, keeping the changes. • `"cancel"` - closes annotation mode, dropping the changes. _Since 5.25.0._
- **escapeAction** (`"none" | "cancel" | "save"`) — default `"save"` _(theme)_ — What ESC does in annotation mode, once nothing is selected: • `"save"` - closes it, keeping the changes. • `"cancel"` - closes it, dropping the changes. • `"none"` - nothing. _Since 5.25.0._
- **icons** (`IAnnotatorIcon[]`) — Icons the icon tool offers. The stock chart's arrows and icons if not set. _Since 5.25.0._
- **tools** (`AnnotationTool[]`) — default `["rectangle", "ellipse", "highlight", "cover", "line", "arrow", "curve", "measure", "polyline", "freehand", "text", "callout", "caption", "icon"]` _(theme)_ — Tools in the toolbar, in this order. _Since 5.25.0._
- **colors** (`Color[]`) — default computed at runtime _(theme)_ — Colors offered in the toolbar. _Since 5.25.0._
- **stroke** (`Color`) — default `am5.color(0xEF4444)` _(theme)_ — Line color of new annotations. _Since 5.25.0._
- **fill** (`Color`) — default `root.interfaceColors.get("background")` _(theme)_ — Fill color of new ellipses that are filled and of callouts. The chart's background color by default. _Since 5.25.0._
- **textColor** (`Color`) — default `am5.color(0xEF4444)` _(theme)_ — Text color of new annotations. _Since 5.25.0._
- **highlightColor** (`Color`) — default `am5.color(0xFFFF00)` _(theme)_ — Color of new highlights. _Since 5.25.0._
- **highlightOpacity** (`number`) — default `0.5` _(theme)_ — Opacity of new highlights. _Since 5.25.0._
- **strokeWidth** (`number`) — default `3` _(theme)_ — Line width of new annotations. _Since 5.25.0._
- **strokeWidths** (`number[]`) — default `[1, 2, 3, 5, 10]` _(theme)_ — Line widths offered in the toolbar. _Since 5.25.0._
- **strokeDasharray** (`number[]`) — Dash pattern of new annotations. _Since 5.25.0._
- **strokeDasharrays** (`number[][]`) — default `[[], [3, 3], [12, 3], [9, 6, 3, 6]]` _(theme)_ — Dash patterns offered in the toolbar. An empty one is a solid line. _Since 5.25.0._
- **opacitySteps** (`number[]`) — default `[0.1, 0.25, 0.5, 0.75, 1]` _(theme)_ — Opacities offered in the toolbar. _Since 5.25.0._
- **fontFamily** (`string`) — Font family of new annotations. The chart's if not set. _Since 5.25.0._
- **fontFamilies** (`string[]`) — default `["Helvetica, Arial, sans-serif", "Times, \"Times New Roman\", serif", "Courier, \"Courier New\", monospace", "cursive", "fantasy"]` _(theme)_ — Font families offered in the toolbar. _Since 5.25.0._
- **fontSize** (`number`) — default `16` _(theme)_ — Font size of new annotations. _Since 5.25.0._
- **fontSizes** (`number[]`) — default `[12, 16, 20, 28, 40]` _(theme)_ — Font sizes offered in the toolbar. _Since 5.25.0._
- **defaultText** (`string`) — default `root.language.translateAny("Your text here")` _(theme)_ — Text of a new text or callout. _Since 5.25.0._
- **captionText** (`string`) — default `root.language.translateAny("Text")` _(theme)_ — Text of a new caption. _Since 5.25.0._
- **disableRotation** (`boolean`) — default `false` _(theme)_ — Hides the grip that rotates an annotation. _Since 5.25.0._
- **markerState** (`any`) — **Deprecated:** Use `annotations` Annotations in the format of marker.js 2, which earlier versions used. Setting it draws them. When annotation mode closes, the annotations are also written here in that format, so setups that save it keep working. Use `annotations` instead: only it keeps what annotations are pinned to.
- **markerSettings** (`{ [index: string]: any; }`) — **Deprecated:** Use the Annotator's own settings Settings of marker.js 2, which earlier versions used. Those that have an equivalent are applied, e.g. `defaultColorSet` as `colors` and `defaultStrokeWidth` as `strokeWidth`. _Since 5.7.4._
- **markerStyleSettings** (`{ [index: string]: any; }`) — **Deprecated:** Use a theme Toolbar styles of marker.js 2, which earlier versions used. Colors of the toolbar and toolbox are applied. _Since 5.7.5._

## Other inherited settings

Names only — see the declaring interface's page (e.g. `get_api_reference("IEntitySettings")`) for types, defaults and descriptions.

- _IEntitySettings_: animations, id, ignoreThemes, stateAnimationDuration, stateAnimationEasing, themes, themeTags, themeTagsSelf, userData
