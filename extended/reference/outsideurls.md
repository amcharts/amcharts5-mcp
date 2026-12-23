---
title: "outsideUrls"
type: "function"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

The addresses in a config that a check refuses: pictures (`src` and `nightSrc`), strings that are a whole address, such as a link in a data row, `url()` in a setting such as a cursor, and what HTML in the config loads or links to.

Runs in a browser: HTML is read with its parser.

## Import

```js
import * as am5plugins_ai from "@amcharts/amcharts5/plugins/ai";

am5plugins_ai.outsideUrls(…);
```

## Signature

```ts
am5plugins_ai.outsideUrls(config: unknown, check: (url: string) => boolean): Array<IOutsideUrl>
```

## Parameters

- **config** (`unknown`) — Config
- **check** (`(url: string) => boolean`) — A check from `urlCheck()`

## Returns

`IOutsideUrl[]` — The refused addresses, each once
