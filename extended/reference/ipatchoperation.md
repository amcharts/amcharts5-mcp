---
title: "IPatchOperation"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/ipatchoperation/"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

One JSON Patch operation, such as `{ op: "replace", path: "/settings/paddingTop", value: 20 }`.

## Inheritance

Extends: (none)
TypeScript: `am5plugins_ai.IPatchOperation` (`import type { IPatchOperation } from "@amcharts/amcharts5/plugins/ai"`)

## Properties

- **op** (`"move" | "add" | "remove" | "replace" | "copy" | "test"`)
- **path** (`string`)
- **value** (`unknown`)
- **from** (`string`)
