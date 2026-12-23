---
title: "Model"
type: "class"
source: "https://docs.amcharts.com/v5/reference/model/"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

## Import

```js
import * as am5plugins_ai from "@amcharts/amcharts5/plugins/ai";
```

## Inheritance

Extends: (none)

## Properties

Public properties (not settings):

- **classes** (`string[]`)
- **defs** (`{ [name: string]: Schema; }`)

## Methods

- `describe(node: Schema, depth?: number): string` — A schema in words: "a number or a Percent"
- `examples(node: Schema): string[] | undefined` — Known values that aren't the only ones allowed, such as projection names
- `expected(node: Schema, value: unknown): string | undefined` — What a value should have been, in words, when it doesn't fit the schema: "true or false", "a number or a Percent". Objects with a "type" in it are checked only for their class: their own settings are checked where they are.
- `hasClass(name: unknown): name is string`
- `isKindOf(name: string, base: string): boolean`
- `kinds(name: string): string[]` — A class and the classes that extend it
- `mismatch(node: Schema, value: unknown): { path: string; node: Schema; value: unknown; } | undefined` — Where a value doesn't fit, as deep as it can be told: for `{"timeUnit": "days"}` that is "timeUnit", not the whole object. Undefined when it fits.
- `parts(name: string): { [key: string]: IPart; }` — The parts a class's `properties` can configure
- `settingSchema(name: string, key: string): Schema | undefined` — The schema of one of a class's settings
- `settings(name: string): string[]` — Every setting a class takes
- `unread(node: Schema, value: unknown): { path: string; key: string; } | undefined` — The first plain object in a value that holds what only a read object can: a ref, or an object with a "type", where the schema wants one. The parser reads no further into a plain object without "__parse": true.
- `words(node: Schema): string[]` — The words a value can be, when the schema lists them
