---
title: "IChordNodesSettings"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/ichordnodessettings/"
generatedFrom: "@amcharts/amcharts5@5.25.2"
---

## Inheritance

Extends: IFlowNodesSettings
All ancestors: IFlowNodesSettings, ISeriesSettings, IComponentSettings, IContainerSettings, ISpriteSettings, IEntitySettings
Settings of: `am5flow.ChordNodes` (see its page for the class)
TypeScript: `am5flow.IChordNodesSettings` (`import type { IChordNodesSettings } from "@amcharts/amcharts5/flow"`)

## Settings

_(none declared here — all inherited)_

## Inherited settings with a different default on ChordNodes

- **legendLabelText** (`string`) — default `"{name}"` _(theme)_ — _from ISeriesSettings_ — Text template for the item's label in a `Legend`.
- **legendValueText** (`string`) — default `"{sumOutgoing.formatNumber('#.#')}"` _(theme)_ — _from ISeriesSettings_ — Text template for the item's value label in a `Legend`.
- **role** (`Role`) — default `"img"` _(theme)_ — _from ISpriteSettings_ — Element's role. Docs: https://docs.amcharts.com/v5/concepts/accessibility/#roles
- **x** (`number | Percent`) — default `am5.p50` _(theme)_ — _from ISpriteSettings_ — X position in the parent: pixels from its left edge, or a `Percent` of its inner width, measured from inside its left padding.
- **y** (`number | Percent`) — default `am5.p50` _(theme)_ — _from ISpriteSettings_ — Y position in the parent: pixels from its top edge, or a `Percent` of its inner height, measured from inside its top padding.

## Other inherited settings

Names only — see the declaring interface's page (e.g. `get_api_reference("IFlowNodesSettings")`) for types, defaults and descriptions.

- _IFlowNodesSettings_: animationDuration, animationEasing, colors, disabledField, fillField, nameField, patterns, unknownField
- _ISeriesSettings_: ariaDataTable, ariaSummary, autoLabels, calculateAggregates, customValueField, excludeFromAggregate, fill, fillGradient, fillPattern, heatRules, idField, legendDataItem, linkTarget, name, sequencedDelay, sequencedInterpolation, stroke, strokeGradient, urlField, valueField
- _IComponentSettings_: interpolationDuration, interpolationEasing
- _IContainerSettings_: background, direction, html, interactiveChildren, layout, mask, maskContent, paddingBottom, paddingLeft, paddingRight, paddingTop, reverseChildren, setStateOnChildren, verticalScrollbar, wheelDuration, wheelEasing, wheelSensitivity
- _ISpriteSettings_: active, appearDelay, appearDuration, ariaChecked, ariaControls, ariaCurrent, ariaDescription, ariaExpanded, ariaHidden, ariaLabel, ariaLive, ariaOrientation, ariaSelected, ariaValueMax, ariaValueMin, ariaValueNow, ariaValueText, autoAppear, blur, brightness, centerX, centerY, clickAnnounceText, contrast, crisp, cursorOverStyle, dateFormatter, disabled, draggable, durationFormatter, dx, dy, exportable, filter, focusable, focusableGroup, forceHidden, forceInactive, height, hoverOnFocus, hue, interactive, invert, isMeasured, layer, layerMargin, marginBottom, marginLeft, marginRight, marginTop, maxHeight, maxWidth, minHeight, minWidth, numberFormatter, opacity, position, rotation, saturate, scale, sepia, showTooltipOn, tabindexOrder, templateField, toggleKey, tooltip, tooltipHTML, tooltipPosition, tooltipText, tooltipX, tooltipY, visible, wheelable, width
- _IEntitySettings_: animations, id, ignoreThemes, stateAnimationDuration, stateAnimationEasing, themes, themeTags, themeTagsSelf, userData
