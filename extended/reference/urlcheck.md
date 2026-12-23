---
title: "urlCheck"
type: "function"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

A check for the addresses a chart may load pictures from and link to: the page's own site, `data:` images, and what `allowed` lists. An entry is an address that allowed ones start with, such as `"https://cdn.example.com/flags/"`, or a scheme such as `"https:"`.

## Import

```js
import * as am5plugins_ai from "@amcharts/amcharts5/plugins/ai";

am5plugins_ai.urlCheck(…);
```

## Signature

```ts
am5plugins_ai.urlCheck(doc: Document, allowed?: Array<string>): ((url: string) => boolean) | undefined
```

## Parameters

- **doc** (`Document`) — The page's document
- **allowed** (`string[]`, optional) — Other addresses; `"*"` allows any

## Returns

`(url: string) => boolean` — The check, or `undefined` if any address is allowed
