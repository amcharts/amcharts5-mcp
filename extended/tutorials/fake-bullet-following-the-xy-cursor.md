---
title: "Fake bullet following the XY cursor"
source: "https://docs.amcharts.com/v5/tutorials/fake-bullet-following-the-xy-cursor/"
scraped: "2026-12-14"
---

> This demo shows how we can dynamically show a simple Circle element instead of actual bullets on a lines series.

This demo shows how we can dynamically show a simple `Circle` element instead of actual bullets on a lines series.

The demo pre-creates a `Circle` element on chart, which will be used as a "bullet".

When cursor is moving across the chart, the series get their `tooltipDataItem` setting set dynamically.

Whenever `tooltipDataItem` changes, an event is used to trigger a code which then moves the circle to the location of the data item.

Example: [Bullet following cursor (no real bullet for a better performance)](https://docs.amcharts.com/embeds/v5/bullet-following-cursor-no-real-bullet-for-a-better-performa/). Its code: get_example(path: "examples/docs-demos/bullet-following-cursor-no-real-bullet-for-a-better-performa").
