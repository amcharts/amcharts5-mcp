---
title: "Country-specific world maps"
source: "https://docs.amcharts.com/v5/tutorials/country-specific-world-maps/"
scraped: "2026-12-14"
---

> Some countries like India, China, and some other have local regulations regarding how their borders are drawn that differ from UN-mandated or actually controlled territories. This tutorial will explain how to use country-specific maps with MapChart.

Some countries like India, China, and some other have local regulations regarding how their borders are drawn that differ from UN-mandated or actually controlled territories. This tutorial will explain how to use country-specific maps with `MapChart`.

## Available maps

The following country-specific versions of World map are currently available:

| Country | Map files (.ts; .js; .json)                              | Map global vars                                                                           |
| ------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| China   | `worldChinaLow` `worldChinaHigh` `worldChinaUltra`       | `am5geodata_worldChinaLow` `am5geodata_worldChinaHigh` `am5geodata_worldChinaUltra`       |
| India   | `worldIndiaLow` `worldIndiaHigh` `worldIndiaUltra`       | `am5geodata_worldIndiaLow` `am5geodata_worldIndiaHigh` `am5geodata_worldIndiaUltra`       |
| Morocco | `worldMoroccoLow` `worldMoroccoHigh` `worldMoroccoUltra` | `am5geodata_worldMoroccoLow` `am5geodata_worldMoroccoHigh` `am5geodata_worldMoroccoUltra` |
| Russia  | `worldRussiaLow` `worldRussiaHigh` `worldRussiaUltra`    | `am5geodata_worldRussiaLow` `am5geodata_worldRussiaHigh` `am5geodata_worldRussiaUltra`    |

## Using maps

Using these country-specific maps works exactly like you would use regular world map. Except instead of `world` map you use some specific map, e.g. `worldMorocco`.

Please note, that you need to load/import specific file:

TypeScript:

```ts
import am5geodata_worldMoroccoLow from "@amcharts/amcharts5-geodata/worldMoroccoLow";
```

JavaScript:

```html
<script src="//www.amcharts.com/lib/5/geodata/worldMoroccoLow.js"></script>
```

As well as use map global/local variable:

TypeScript:

```ts
let polygonSeries = chart.series.push(
  am5map.MapPolygonSeries.new(root, {
    geoJSON: am5geodata_worldMoroccoLow
  })
);
```

JavaScript:

```js
var polygonSeries = chart.series.push(
  am5map.MapPolygonSeries.new(root, {
    geoJSON: am5geodata_worldMoroccoLow
  })
);
```

## Examples

### China

Example: [World map (China version)](https://docs.amcharts.com/embeds/v5/world-map-china-version/). Its code: get_example(path: "examples/docs-demos/world-map-china-version").

### India

Example: [World map (India version)](https://docs.amcharts.com/embeds/v5/world-map-india-version/). Its code: get_example(path: "examples/docs-demos/world-map-india-version").

### Morocco

Example: [World map (Morocco version)](https://docs.amcharts.com/embeds/v5/world-map-morocco-version/). Its code: get_example(path: "examples/docs-demos/world-map-morocco-version").
