---
title: "IXYChartPrivate"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/ixychartprivate/"
generatedFrom: "@amcharts/amcharts5@5.25.1"
---

## Inheritance

Extends: ISerialChartPrivate
All ancestors: ISerialChartPrivate, IChartPrivate, IContainerPrivate, ISpritePrivate, IEntityPrivate
TypeScript: `am5xy.IXYChartPrivate` (`import type { IXYChartPrivate } from "@amcharts/amcharts5/xy"`)

## Private settings

- **tooltipSeries** (`XYSeries[]`) — Series whose tooltips the cursor currently shows.
- **otherCharts** (`XYChart[]`) — Other charts whose plot areas count as this chart's when checking if the pointer is over the plot, such as the other panels of a stock chart.

## Other inherited private settings

Names only — see the declaring interface's page (e.g. `get_api_reference("IContainerPrivate")`) for types, defaults and descriptions.

- _IContainerPrivate_: htmlElement, htmlElementWrapper, wrapperContainer
- _ISpritePrivate_: ariaPressed, customData, deform, drawHidden, focusable, focusDisabled, focusElement, focusExcluded, focusGroupVertical, focusOutOfView, height, lastTooltipCoords, list, maxHeight, maxWidth, minHeight, minWidth, showingTooltip, tooltipTarget, touchHovering, trustBounds, visible, width, x, y
