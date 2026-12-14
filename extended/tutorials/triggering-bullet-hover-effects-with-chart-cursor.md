---
title: "Triggering bullet hover effects with chart cursor"
source: "https://docs.amcharts.com/v5/tutorials/triggering-bullet-hover-effects-with-chart-cursor/"
scraped: "2026-12-14"
---

> These are two demos that show how we can use chart cursor's cursormoved event to trigger hover effects on multiple series' bullets.

These are two demos that show how we can use chart cursor's `cursormoved` event to trigger hover effects on multiple series' bullets.

## Changing appearance of bullets

This will make bullets grow larger on the category currently hovered by chart cursor. The `cursorhidden` event resets them when the cursor leaves the plot area.

Example: [Triggering bullet hover with cursor](https://docs.amcharts.com/embeds/v5/triggering-bullet-hover-with-cursor/). Its code: get_example(path: "examples/docs-demos/triggering-bullet-hover-with-cursor").

## Showing on hover only

In this demo, the bullets will be hidden except on the currently hovered category/date.

Example: [Triggering bullet hover with cursor 2](https://docs.amcharts.com/embeds/v5/triggering-bullet-hover-with-cursor-2/). Its code: get_example(path: "examples/docs-demos/triggering-bullet-hover-with-cursor-2").
