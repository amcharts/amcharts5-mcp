---
title: "IMovingAverageEnvelopeSettings"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/imovingaverageenvelopesettings/"
generatedFrom: "@amcharts/amcharts5@5.25.4"
---

## Inheritance

Extends: IMovingAverageSettings
All ancestors: IMovingAverageSettings, IIndicatorSettings, IContainerSettings, ISpriteSettings, IEntitySettings
Settings of: `am5stock.MovingAverageEnvelope` (see its page for the class)
TypeScript: `am5stock.IMovingAverageEnvelopeSettings` (`import type { IMovingAverageEnvelopeSettings } from "@amcharts/amcharts5/stock"`)

## Settings

- **shift** (`number`) — default `5` _(theme)_ — Distance of the bands from the moving average, in the unit set by `shiftType`.
- **shiftType** (`"points" | "percent"`) — default `"percent"` _(theme)_ — Unit of `shift`: `"percent"` of the moving average, or `"points"` (price units).
- **upperColor** (`Color`) — default `am5.color(0xffc948)` _(theme)_ — Color of the upper band and of the fill between the bands.
- **lowerColor** (`Color`) — default `am5.color(0xffaf74)` _(theme)_ — Color of the lower band.

## Inherited settings with a different default on MovingAverageEnvelope

- **field** (`"open" | "high" | "low" | "close" | "hl/2" | "hlc/3" | "hlcc/4" | "ohlc/4"`) — default `"close"` _(theme)_ — _from IIndicatorSettings_ — Price to calculate from: `"open"`, `"close"`, `"low"`, `"high"`, or an average such as `"hl/2"` (high and low) or `"ohlc/4"` (all four).
- **name** (`string`) — default `root.language.translateAny("Moving Average Envelope")` _(theme)_ — _from IIndicatorSettings_ — Name of the indicator, such as "Moving Average".
- **period** (`number`) — default `20` _(theme)_ — _from IIndicatorSettings_ — Number of data items each value is calculated over.
- **position** (`"absolute" | "relative"`) — default `"absolute"` _(theme)_ — _from ISpriteSettings_ — Positioning of the element. `"absolute"` leaves the element out of its parent's layout and size: it is placed by its `x` and `y` only.
- **seriesColor** (`Color`) — default `am5.color(0xff903f)` _(theme)_ — _from IIndicatorSettings_ — Color of the indicator's series.
- **shortName** (`string`) — default `root.language.translateAny("MA ENV")` _(theme)_ — _from IIndicatorSettings_ — Short name of the indicator, such as "MA", shown in the legend.

## Other inherited settings

Names only — see the declaring interface's page (e.g. `get_api_reference("IMovingAverageSettings")`) for types, defaults and descriptions.

- _IMovingAverageSettings_: maType, offset, type
- _IIndicatorSettings_: autoOpenSettings, legend, stockChart, stockSeries, volumeSeries
- _IContainerSettings_: background, direction, html, interactiveChildren, layout, mask, maskContent, paddingBottom, paddingLeft, paddingRight, paddingTop, reverseChildren, setStateOnChildren, verticalScrollbar, wheelDuration, wheelEasing, wheelSensitivity
- _ISpriteSettings_: active, appearDelay, appearDuration, ariaChecked, ariaControls, ariaCurrent, ariaDescription, ariaExpanded, ariaHidden, ariaLabel, ariaLive, ariaOrientation, ariaSelected, ariaValueMax, ariaValueMin, ariaValueNow, ariaValueText, autoAppear, blur, brightness, centerX, centerY, clickAnnounceText, contrast, crisp, cursorOverStyle, dateFormatter, disabled, draggable, durationFormatter, dx, dy, exportable, filter, focusable, focusableGroup, forceHidden, forceInactive, height, hoverOnFocus, hue, interactive, invert, isMeasured, layer, layerMargin, marginBottom, marginLeft, marginRight, marginTop, maxHeight, maxWidth, minHeight, minWidth, numberFormatter, opacity, role, rotation, saturate, scale, sepia, showTooltipOn, tabindexOrder, templateField, toggleKey, tooltip, tooltipHTML, tooltipPosition, tooltipText, tooltipX, tooltipY, visible, wheelable, width, x, y
- _IEntitySettings_: animations, id, ignoreThemes, stateAnimationDuration, stateAnimationEasing, themes, themeTags, themeTagsSelf, userData
