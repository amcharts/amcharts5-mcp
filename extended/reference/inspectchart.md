---
title: "inspectChart"
type: "function"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

Looks through a built chart for objects with a `"type"` that stayed plain data and built nothing, such as a pattern marked `"__parse": true`, or a color in a data row that isn't read, which draws black. (Refs that lead to nothing are reported by the parser, through `onWarning`.)

Bullets and columns exist only once the chart has drawn: call it after `rendered`.

## Import

```js
import * as am5plugins_ai from "@amcharts/amcharts5/plugins/ai";

am5plugins_ai.inspectChart(…);
```

## Signature

```ts
am5plugins_ai.inspectChart(chart: Sprite): Array<string>
```

## Parameters

- **chart** (`Sprite`) — Chart

## Returns

`string[]` — What went wrong, in plain words, once per kind
