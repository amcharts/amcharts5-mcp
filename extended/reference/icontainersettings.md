---
title: "IContainerSettings"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/icontainersettings/"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

## Inheritance

Extends: ISpriteSettings
All ancestors: ISpriteSettings, IEntitySettings
Settings of: `am5.Container` (see its page for the class)
TypeScript: `am5.IContainerSettings` (`import type { IContainerSettings } from "@amcharts/amcharts5"`)

## Settings

- **paddingLeft** (`number`) — default `0` _(code fallback)_ — Left padding in pixels.
- **paddingRight** (`number`) — default `0` _(code fallback)_ — Right padding in pixels.
- **paddingTop** (`number`) — default `0` _(code fallback)_ — Top padding in pixels.
- **paddingBottom** (`number`) — default `0` _(code fallback)_ — Bottom padding in pixels.
- **background** (`Graphics`) — Element drawn behind the container's content, sized to fill the container. Docs: https://docs.amcharts.com/v5/concepts/common-elements/containers/#background
- **layout** (`Layout`) — How children are arranged, e.g. `root.horizontalLayout`, `root.verticalLayout` or `root.gridLayout`. Without a layout, children are placed by their own `x` and `y`. Docs: https://docs.amcharts.com/v5/concepts/common-elements/containers/#layout
- **mask** (`Graphics`) — An element whose shape clips the container's children. Docs: https://docs.amcharts.com/v5/concepts/common-elements/containers/#masks
- **maskContent** (`boolean`) — Clips all content that goes outside the container's bounds.
- **interactiveChildren** (`boolean`) — default `true` _(theme)_ — Makes every descendant, not just direct children, interactive when the container itself is interactive.
- **setStateOnChildren** (`boolean`) — default `false` _(theme)_ — Applies every state set on the container to its children too. Docs: https://docs.amcharts.com/v5/concepts/common-elements/containers/
- **verticalScrollbar** (`Scrollbar`) — A `Scrollbar` that scrolls the content vertically when it does not fit in the container. The content also scrolls with the mouse wheel and by dragging it with a finger. Docs: https://docs.amcharts.com/v5/concepts/common-elements/containers/#scrollbar
- **wheelSensitivity** (`number`) — default `1` — How far the mouse wheel scrolls the content of a container with a `verticalScrollbar`. At `1`, the content scrolls as far as a scrollable page element would; `2` scrolls twice as far, `0.5` half as far. _Since 5.25.2._
- **wheelDuration** (`number`) — default `0` — How long, in milliseconds, the content of a container with a `verticalScrollbar` glides to its new position after a mouse wheel notch, as a scrollable page element does. `0` scrolls at once. Touchpads, which scroll smoothly already, and systems set to reduce motion always scroll at once. _Since 5.25.2._
- **wheelEasing** (`(t: Time) => Time`) — default `am5.ease.out(am5.ease.cubic)` — Easing of the glide a mouse wheel notch makes; see `wheelDuration`. _Since 5.25.2._ Docs: https://docs.amcharts.com/v5/concepts/animations/#easing-functions
- **reverseChildren** (`boolean`) — Lays out the children in reverse order. _Since 5.1.1._
- **direction** (`"ltr" | "rtl"`) — With `"rtl"`, a horizontal or grid layout places the children from right to left, as a mirror image of `"ltr"`: a child's `marginLeft` ends up on its right. Rows of a grid still go from top to bottom. A vertical layout lines up children with no `x` of their own on the right. For right-to-left languages, e.g. on a legend: `am5.Legend.new(root, { direction: "rtl" })`. A container with a width of its own starts at its right edge; one sized by its content keeps its size. Not set, a legend follows the root element's `direction`, and a legend's items follow their legend; other containers are left to right. _Since 5.22.0._
- **html** (`string`) — default `""` _(code fallback)_ — HTML content of the container. It can hold data placeholders, such as `{category}`. _Since 5.2.11._ Docs: https://docs.amcharts.com/v5/concepts/common-elements/html-content/

## Other inherited settings

Names only — see the declaring interface's page (e.g. `get_api_reference("ISpriteSettings")`) for types, defaults and descriptions.

- _ISpriteSettings_: active, appearDelay, appearDuration, ariaChecked, ariaControls, ariaCurrent, ariaDescription, ariaExpanded, ariaHidden, ariaLabel, ariaLive, ariaOrientation, ariaSelected, ariaValueMax, ariaValueMin, ariaValueNow, ariaValueText, autoAppear, blur, brightness, centerX, centerY, clickAnnounceText, contrast, crisp, cursorOverStyle, dateFormatter, disabled, draggable, durationFormatter, dx, dy, exportable, filter, focusable, focusableGroup, forceHidden, forceInactive, height, hoverOnFocus, hue, interactive, invert, isMeasured, layer, layerMargin, marginBottom, marginLeft, marginRight, marginTop, maxHeight, maxWidth, minHeight, minWidth, numberFormatter, opacity, position, role, rotation, saturate, scale, sepia, showTooltipOn, tabindexOrder, templateField, toggleKey, tooltip, tooltipHTML, tooltipPosition, tooltipText, tooltipX, tooltipY, visible, wheelable, width, x, y
- _IEntitySettings_: animations, id, ignoreThemes, stateAnimationDuration, stateAnimationEasing, themes, themeTags, themeTagsSelf, userData
