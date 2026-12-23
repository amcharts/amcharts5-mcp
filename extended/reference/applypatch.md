---
title: "applyPatch"
type: "function"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

Applies JSON Patch operations to a copy of a config, and returns the copy. The config itself is left as it is. Throws a `PatchError` that says which operation failed and why, and then no operation is applied.

## Import

```js
import * as am5plugins_ai from "@amcharts/amcharts5/plugins/ai";

am5plugins_ai.applyPatch(…);
```

## Signature

```ts
am5plugins_ai.applyPatch(config: unknown, operations: Array<IPatchOperation>): any
```

## Parameters

- **config** (`unknown`) — Config
- **operations** (`IPatchOperation[]`) — JSON Patch operations

## Returns

`any` — Changed copy of the config
