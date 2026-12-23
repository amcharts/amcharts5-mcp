---
title: "ILiveChartSettings"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/ilivechartsettings/"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

Settings of `LiveChart`. Each `LiveChart` should have a `Root` of its own: its rules for links, pictures and HTML apply to everything on it.

_Since 5.26.0._

## Inheritance

Extends: (none)
Settings of: `am5plugins_ai.LiveChart` (see its page for the class)
TypeScript: `am5plugins_ai.ILiveChartSettings` (`import type { ILiveChartSettings } from "@amcharts/amcharts5/plugins/ai"`)

## Settings

- **parent** (`Container`) — default `root.container` — Container the chart goes in.
- **resources** (`{ [name: string]: unknown; }`) — Geodata packs and locales the configs name, as in `JsonParser`'s `resources`, e.g. `{ am5geodata_worldLow }`.
- **check** (`boolean`) — default `true` — Checks each config with `checkConfig()` before building it, and the built chart with `inspectChart()`. A config with errors changes nothing; what the inspection finds comes back as warnings.
- **keepView** (`boolean`) — default `true` — Keeps what the viewer did on the chart when it is rebuilt: axis zoom, hidden series and slices, and a map's zoom, position and rotation. What the new config sets itself wins.
- **maxUndo** (`number`) — default `50` — How many configs undo can go back.
- **onChange** (`(live: LiveChart) => void`) — Called after every change, undo and redo.
- **maxSize** (`number`) — default `5000000` — The largest config, in characters of JSON, that a load or change may leave. A bigger one is refused, so that one tool call can't freeze the page.
- **maxDepth** (`number`) — default `64` — How deep a config or a change may nest. Charts need about 10 levels.
- **allowedUrls** (`string[]`) — default `[]` — Other sites a config may show pictures and map images from, and link to: addresses that allowed ones start with, such as `"https://cdn.example.com/flags/"`, or a scheme such as `"https:"`. `"*"` allows any address. Otherwise a config may use only addresses on the page's own site, and `data:` images. A config with another one is refused, also when `check` is `false`. An address that data fills in later, such as `<img src="{flag}">`, is left out when the chart shows it: in all HTML, pictures and links of the `Root`, while the chart is on it. Whatever this setting is, while the chart is on the `Root`, its HTML is sanitized also if the `Root`'s `sanitizeHTML` is `false`, and stays inside the chart: `position: fixed` can't take it over the page.
