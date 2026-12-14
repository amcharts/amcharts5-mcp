---
title: "Grouping several series into single legend item"
source: "https://docs.amcharts.com/v5/tutorials/grouping-several-series-into-single-legend-item/"
scraped: "2026-12-14"
---

This demo shows how we can selectively add series to legend, then toggle multiple series with a single legend item.

The code uses series' `on()` method to watch for changes in its `visible` setting, which is triggered when series is toggled via legend. It then hides or shows related series.

It also uses series' `legendLabelText` to consolidate multiple series names and their values into a single legend item.

Example: [Grouping several series into single legend item](https://docs.amcharts.com/embeds/v5/grouping-several-series-into-single-legend-item/). Its code: get_example(path: "examples/docs-demos/grouping-several-series-into-single-legend-item").
