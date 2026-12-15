---
title: "IAxisRendererXSettings"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/iaxisrendererxsettings/"
generatedFrom: "@amcharts/amcharts5@5.25.2"
---

## Inheritance

Extends: IAxisRendererSettings
All ancestors: IAxisRendererSettings, IGraphicsSettings, ISpriteSettings, IEntitySettings
Settings of: `am5xy.AxisRendererX` (see its page for the class)
TypeScript: `am5xy.IAxisRendererXSettings` (`import type { IAxisRendererXSettings } from "@amcharts/amcharts5/xy"`)

## Settings

- **opposite** (`boolean`) — default `false` _(theme)_ — Puts the axis above the plot area instead of below it. Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/#axis-position
- **inside** (`boolean`) — default `false` — Draws the axis's labels and ticks inside the plot area. Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/#labelsticks-inside-plot-area
- **autoLabelBehavior** (`"hide" | "wrap" | "rotate" | "stagger"`) — default `"hide"` — What `autoLabels` does when there is no room for all labels side by side: • `"hide"` - hides some of the labels. • `"rotate"` - rotates the labels by `autoLabelRotation`. • `"stagger"` - moves every other label to a second row, by `autoLabelStaggerShift`. Its tick, if ticks are visible, gets longer by as much. • `"wrap"` - wraps the labels to the width of their category, without breaking words. If `oversizedBehavior` is set on the labels, that is applied to them at this width instead. Labels that still don't fit are hidden. Labels go back to a single line once they fit again. While the axis is being zoomed or panned, they change only when it stops. Works only on a `CategoryAxis` with `autoLabels` set to `true`. Does nothing for labels inside the plot area, labels with their own `rotation`, and labels of axis ranges. _Since 5.25.2._ Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/#rotating-staggering-or-wrapping-labels
- **autoLabelRotation** (`number`) — default `-45` — Angle in degrees for labels rotated by `autoLabelBehavior: "rotate"`. _Since 5.25.2._ Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/#rotating-staggering-or-wrapping-labels
- **autoLabelStaggerShift** (`number`) — How far, in pixels, `autoLabelBehavior: "stagger"` moves labels to the second row, and how much longer it makes their ticks. If not set, the height of the tallest label in view. _Since 5.25.2._ Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/#rotating-staggering-or-wrapping-labels

## Inherited settings with a different default on AxisRendererX

- **crisp** (`boolean`) — default `true` _(theme)_ — _from ISpriteSettings_ — Draws the element sharply, with minimal anti-aliasing: its position is rounded to whole pixels, and `strokeWidth` is adjusted to the device pixel ratio, so lines may look thinner than expected. NOTE: it may not work well on several elements that are meant to fit together exactly. _Since 5.3.0._
- **minGridDistance** (`number`) — default `120` _(theme)_ — _from IAxisRendererSettings_ — The smallest distance between grid lines, in pixels. The axis spaces its grid, and so its labels, at least this far apart. Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/#grid-density
- **stroke** (`Color`) — default `root.interfaceColors.get("grid")` _(theme)_ — _from IGraphicsSettings_ — Stroke (border or line) color. Docs: https://docs.amcharts.com/v5/concepts/colors-gradients-and-patterns/
- **strokeOpacity** (`number`) — default `0` _(theme)_ — _from IGraphicsSettings_ — Opacity of the stroke (border or line), from `0` (transparent) to `1` (opaque).
- **width** (`number | Percent`) — default `am5.p100` _(theme)_ — _from ISpriteSettings_ — Width in pixels, or a `Percent` of the parent's inner width. In a horizontal layout, a percent width is a share of the width the other children leave.

## Other inherited settings

Names only — see the declaring interface's page (e.g. `get_api_reference("IAxisRendererSettings")`) for types, defaults and descriptions.

- _IAxisRendererSettings_: autoLabels, cellEndLocation, cellStartLocation, inversed, minorGridEnabled, minorLabelsEnabled, pan, panSensitivity
- _IGraphicsSettings_: blendMode, draw, fill, fillGradient, fillOpacity, fillPattern, lineCap, lineJoin, nonScalingStroke, shadowBlur, shadowColor, shadowOffsetX, shadowOffsetY, shadowOpacity, strokeDasharray, strokeDashoffset, strokeGradient, strokePattern, strokeWidth, svgPath
- _ISpriteSettings_: active, appearDelay, appearDuration, ariaChecked, ariaControls, ariaCurrent, ariaDescription, ariaExpanded, ariaHidden, ariaLabel, ariaLive, ariaOrientation, ariaSelected, ariaValueMax, ariaValueMin, ariaValueNow, ariaValueText, autoAppear, blur, brightness, centerX, centerY, clickAnnounceText, contrast, cursorOverStyle, dateFormatter, disabled, draggable, durationFormatter, dx, dy, exportable, filter, focusable, focusableGroup, forceHidden, forceInactive, height, hoverOnFocus, hue, interactive, invert, isMeasured, layer, layerMargin, marginBottom, marginLeft, marginRight, marginTop, maxHeight, maxWidth, minHeight, minWidth, numberFormatter, opacity, position, role, rotation, saturate, scale, sepia, showTooltipOn, tabindexOrder, templateField, toggleKey, tooltip, tooltipHTML, tooltipPosition, tooltipText, tooltipX, tooltipY, visible, wheelable, x, y
- _IEntitySettings_: animations, id, ignoreThemes, stateAnimationDuration, stateAnimationEasing, themes, themeTags, themeTagsSelf, userData
