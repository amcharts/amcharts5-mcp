---
title: "IAxisDataItem"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/iaxisdataitem/"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

## Inheritance

Extends: IComponentDataItem
TypeScript: `am5xy.IAxisDataItem` (`import type { IAxisDataItem } from "@amcharts/amcharts5/xy"`)

## Data item fields

- **label** (`AxisLabel`) — Axis label element.
- **tick** (`AxisTick`) — Tick element.
- **grid** (`Grid`) — Grid line element.
- **axisFill** (`Graphics`) — Axis fill element.
- **bullet** (`AxisBullet`) — Bullet element.
- **isRange** (`boolean`) — `true` if this data item is an axis range.
- **above** (`boolean`) — default `false` — Draws the grid and fill of this axis range above the series. Set it before the range is created; changing it later has no effect. To draw all grid above the series, use `chart.gridContainer.toFront()`. Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/axis-ranges/#gridfill-above-series
- **position** (`number`) — Where an axis range starts, as a share of the axis, from `0` (its start) to `1` (its end), e.g. `0.5` for the middle. Used instead of `value` or `category`. The axis is counted whole, from its minimum to its maximum, including `extraMin` and `extraMax`, and not just the part zoomed in. On a logarithmic axis, it's a share of the values: `0.5` is halfway between the minimum and the maximum. `affectsMinMax` has no effect on such a range. A label of the range can show it with `{position}`, with `populateText: true`. _Since 5.25.4._ Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/axis-ranges/#relative-position
- **endPosition** (`number`) — Where an axis range ends, as a share of the axis, from `0` to `1`. Used instead of `endValue` or `endCategory`. _Since 5.25.4._ Docs: https://docs.amcharts.com/v5/charts/xy-chart/axes/axis-ranges/#relative-position

## Other inherited data item fields

Names only — see the declaring interface's page (e.g. `get_api_reference("IComponentDataItem")`) for types, defaults and descriptions.

- _IComponentDataItem_: visible
