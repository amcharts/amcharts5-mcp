---
title: "checkConfig"
type: "function"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

Checks a JSON config before it is built, in a page or in Node. It finds mistakes; it doesn't make a config safe: `LiveChart` and the JSON plugin's safe mode do that.

```ts
const { errors, warnings } = checkConfig(config);
// ["refs[3].series-0.settings: \"valueYfield\" isn't a setting of ColumnSeries; it does nothing. Did you mean \"valueYField\"?"]
```

_Since 5.26.0._

## Import

```js
import * as am5plugins_ai from "@amcharts/amcharts5/plugins/ai";

am5plugins_ai.checkConfig(…);
```

## Signature

```ts
am5plugins_ai.checkConfig(config: unknown, options?: ICheckOptions): ICheckResult
```

## Parameters

- **config** (`unknown`) — Config
- **options** (`ICheckOptions`, optional) — Options

## Returns

`ICheckResult` — Errors, warnings, and the classes and geodata the config names
