---
title: "mergePatch"
type: "function"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

Applies a JSON Merge Patch to a copy of a config, and returns the copy: the patch's objects are merged in, `null` removes a key, and anything else (lists included) replaces what is there.

## Import

```js
import * as am5plugins_ai from "@amcharts/amcharts5/plugins/ai";

am5plugins_ai.mergePatch(…);
```

## Signature

```ts
am5plugins_ai.mergePatch(config: unknown, patch: unknown): any
```

## Parameters

- **config** (`unknown`) — Config
- **patch** (`unknown`) — Merge patch

## Returns

`any` — Changed copy of the config
