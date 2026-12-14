---
title: "Using regional maps"
source: "https://docs.amcharts.com/v5/tutorials/using-regional-maps/"
scraped: "2026-12-14"
---

In additional to world and country maps, amCharts 5 geodata package comes with a set of specialized regional maps, such as second-level subdivisions (districts), e.g. counties. This tutorial will show how those can be used.

## Pre-requisites

We're assuming, you have basic knowledge of how the map chart works, about its data loading, and series.

Please visit "[Map chart](https://docs.amcharts.com/v5/charts/map-chart/)" tutorial for more information.

## Loading

Regional maps are located in their respective sub-directories, e.g. `region/usa/*`.

The global name of the regional map will reflect its sub-directory structure.

For example, congressional district map of Florida would load like this:

TypeScript:

```ts
import am5geodata_region_usa_congressional2022_flLow from "@amcharts/amcharts5-geodata/region/usa/congressional2022/flLow";
```

JavaScript:

```html
<script src="https://cdn.amcharts.com/lib/5/geodata/region/usa/congressional2022/flLow.js"></script>
```

## Available map sets

| Directory                      | Global variable name                        | Comment                                             |
| ------------------------------ | ------------------------------------------- | --------------------------------------------------- |
| `region/canada`                | `am5geodata_region_canada_*`                | Counties of Canada                                  |
| `region/mexico`                | `am5geodata_region_mexico_*`                | Counties of Mexico                                  |
| `region/usa`                   | `am5geodata_region_usa_*`                   | Counties of the USA                                 |
| `region/usa/congressional`     | `am5geodata_region_usa_congressional_*`     | Congressional districts of the USA (117th congress) |
| `region/usa/congressional2022` | `am5geodata_region_usa_congressional2022_*` | Congressional districts of the USA (118th congress) |
| `region/usa/congressional2025` | `am5geodata_region_usa_congressional2025_*` | Congressional districts of the USA (119th congress) |
| `region/usa/congressional120`  | `am5geodata_region_usa_congressional120_*`  | Congressional districts of the USA (120th congress) |
| `region/world`                 | `am5geodata_region_world_*`                 | Maps of various regions of the World, e.g. Europe   |

Country-specific map sets usually contain maps for each state/province as well as a single map of the whole country with all second-level subdivisions.

## Examples

#### U.S. Congressional district map

Example: [U.S. Congressional Map](https://docs.amcharts.com/embeds/v5/us-congressional-map/). Its code: get_example(path: "examples/docs-demos/us-congressional-map").

#### U.S. Congressional district drill-down map

Example: [U.S. Congressional district drill-down map](https://docs.amcharts.com/embeds/v5/us-congressional-district-drill-down-map/). Its code: get_example(path: "examples/docs-demos/us-congressional-district-drill-down-map").

#### County map of Florida

Example: [County map of Florida](https://docs.amcharts.com/embeds/v5/county-map-of-florida/). Its code: get_example(path: "examples/docs-demos/county-map-of-florida").

#### Map of Africa

Example: [Map of Africa](https://docs.amcharts.com/embeds/v5/map-of-africa/). Its code: get_example(path: "examples/docs-demos/map-of-africa").

#### County map of Jalisco, Mexico

Example: [County map of Jalisco, Mexico](https://docs.amcharts.com/embeds/v5/county-map-of-jalisco-mexico/). Its code: get_example(path: "examples/docs-demos/county-map-of-jalisco-mexico").
