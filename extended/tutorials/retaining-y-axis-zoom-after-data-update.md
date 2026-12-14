---
title: "Retaining Y-axis zoom after data update"
source: "https://docs.amcharts.com/v5/tutorials/retaining-y-axis-zoom-after-data-update/"
scraped: "2026-12-14"
---

> Normally, the XY chart will retain previous zoom level on a chart's main axis (usually X-axis) across data updates. However, the Y scale will be updated to fit the new values.

Normally, the [XY chart](https://docs.amcharts.com/v5/charts/xy-chart/) will retain previous zoom level on a chart's main axis (usually X-axis) across data updates. However, the Y scale will be updated to fit the new values.

This demo shows how we can add an event to the series to retain the same zoom level across data updates.

The Y axis also needs `autoZoom: false`. Without it, the axis zooms to fit the data each time the X axis is zoomed, so there is no Y zoom to retain.

Example: [Retaining zoom after data update on an XYChart](https://docs.amcharts.com/embeds/v5/retaining-zoom-after-data-update-on-an-xychart/). Its code: get_example(path: "examples/docs-demos/retaining-zoom-after-data-update-on-an-xychart").
