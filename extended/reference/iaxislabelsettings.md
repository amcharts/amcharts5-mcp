---
title: "IAxisLabelSettings"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/iaxislabelsettings/"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

## Inheritance

Extends: ILabelSettings
All ancestors: ILabelSettings, IContainerSettings, ISpriteSettings, IEntitySettings
Settings of: `am5xy.AxisLabel` (see its page for the class)
TypeScript: `am5xy.IAxisLabelSettings` (`import type { IAxisLabelSettings } from "@amcharts/amcharts5/xy"`)

## Settings

- **location** (`number`) — default `0.5` _(theme)_ — Where the label sits within its cell, from `0` (start) to `1` (end). A cell is a category, a date period, or the span of an axis range. Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/#location-of-axis-elements
- **multiLocation** (`number`) — default `0` _(theme)_ — Used instead of `location` when a grid step spans several units, such as 5 days, or when only every few categories get a label. Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/#multi-location
- **inside** (`boolean`) — Shows the label inside the plot area. If not set, the renderer's `inside` applies. Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/#labelsticks-inside-plot-area
- **minPosition** (`number`) — default `0` — Hides the label when it is closer to the start of the visible part of the axis than this, from `0` to `1`: `0.1` hides labels in the first 10%. Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/#startend-labels-and-ticks
- **maxPosition** (`number`) — default `1` — Hides the label when it is closer to the end of the visible part of the axis than this, from `0` to `1`: `0.9` hides labels in the last 10%. Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/#startend-labels-and-ticks
- **keepInView** (`boolean`) — default `false` — Where the label's cell is only partly in view, slides the label into the part that is, and hides it where that part is too short for it: the first month on a date axis keeps its label while the month goes on in view. For labels placed inside their cell (`location` or `multiLocation` above `0` and below `1`): with a grid step of several periods, such as every 2 months, labels sit on the grid lines (`multiLocation: 0`) unless `multiLocation` is set. Rotated labels, and those of edge cells cut by the axis' `startLocation` or `endLocation`, are left where they are. _Since 5.22.0._

## Inherited settings with a different default on AxisLabel

- **centerX** (`number | Percent`) — default `am5.p50` _(theme)_ — _from ISpriteSettings_ — The point of the element that is placed at its `x` position, and that it rotates and scales around: pixels from its left edge, or a percent of its width.
- **centerY** (`number | Percent`) — default `am5.p50` _(theme)_ — _from ISpriteSettings_ — The point of the element that is placed at its `y` position, and that it rotates and scales around: pixels from its top edge, or a percent of its height.
- **paddingBottom** (`number`) — default `3` _(theme)_ — _from IContainerSettings_ — Bottom padding in pixels.
- **paddingLeft** (`number`) — default `5` _(theme)_ — _from IContainerSettings_ — Left padding in pixels.
- **paddingRight** (`number`) — default `5` _(theme)_ — _from IContainerSettings_ — Right padding in pixels.
- **paddingTop** (`number`) — default `3` _(theme)_ — _from IContainerSettings_ — Top padding in pixels.

## Other inherited settings

Names only — see the declaring interface's page (e.g. `get_api_reference("ILabelSettings")`) for types, defaults and descriptions.

- _ILabelSettings_: baselineRatio, breakWords, direction, ellipsis, fill, fillGradient, fillOpacity, fontFamily, fontSize, fontStyle, fontVariant, fontWeight, ignoreFormatting, lineHeight, maxChars, minScale, opacity, oversizedBehavior, populateText, shadowBlur, shadowColor, shadowOffsetX, shadowOffsetY, shadowOpacity, text, textAlign, textBaseline, textDecoration
- _IContainerSettings_: background, html, interactiveChildren, layout, mask, maskContent, reverseChildren, setStateOnChildren, verticalScrollbar, wheelDuration, wheelEasing, wheelSensitivity
- _ISpriteSettings_: active, appearDelay, appearDuration, ariaChecked, ariaControls, ariaCurrent, ariaDescription, ariaExpanded, ariaHidden, ariaLabel, ariaLive, ariaOrientation, ariaSelected, ariaValueMax, ariaValueMin, ariaValueNow, ariaValueText, autoAppear, blur, brightness, clickAnnounceText, contrast, crisp, cursorOverStyle, dateFormatter, disabled, draggable, durationFormatter, dx, dy, exportable, filter, focusable, focusableGroup, forceHidden, forceInactive, height, hoverOnFocus, hue, interactive, invert, isMeasured, layer, layerMargin, marginBottom, marginLeft, marginRight, marginTop, maxHeight, maxWidth, minHeight, minWidth, numberFormatter, position, role, rotation, saturate, scale, sepia, showTooltipOn, tabindexOrder, templateField, toggleKey, tooltip, tooltipHTML, tooltipPosition, tooltipText, tooltipX, tooltipY, visible, wheelable, width, x, y
- _IEntitySettings_: animations, id, ignoreThemes, stateAnimationDuration, stateAnimationEasing, themes, themeTags, themeTagsSelf, userData
