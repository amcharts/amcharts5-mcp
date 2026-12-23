---
title: "ParserState"
type: "class"
source: "https://docs.amcharts.com/v5/reference/parserstate/"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

## Import

Not exported from any `@amcharts/amcharts5` entry point (internal class).

## Inheritance

Extends: (none)

## Methods

- `afterParse(): void`
- `applyRoot(root: Root, config: { [key: string]: any; }): void`
- `cacheClass(name: string): Promise<void>`
- `disposeMade(): void` — Disposes everything the parse built, newest first.
- `getClass(name: string): typeof Entity`
- `mergeExistingEntity<E extends Entity>(root: Root, entity: E, parsed: IParsedEntity<E>, refs: Array<IRef>): void`
- `named(name: string, prefix: string): unknown`
- `parse<E extends Entity>(root: Root, value: unknown, refs: Array<IRef>): any`
- `parseAdapter<E extends Entity>(root: Root, object: { key: keyof E["_settings"]; callback: unknown; }, refs: Array<IRef>): IAdapter<E>`
- `parseArray(root: Root, value: Array<unknown>, refs: Array<IRef>): Array<unknown>`
- `parseAsync(value: unknown): Promise<void>`
- `parseAsyncArray(array: Array<unknown>): Promise<void>`
- `parseAsyncObject(object: object): Promise<void>`
- `parseAsyncObjectKey(key: string, value: unknown): Promise<void>`
- `parseAxisRange<E extends Entity>(root: Root, value: IAxisRange<E>, refs: Array<IRef>): IParsedEntity<E>`
- `parseChild(root: Root, value: { [key: string]: any; } | string, refs: Array<IRef>): IChild`
- `parseChildren(root: Root, value: Array<{ [key: string]: any; } | string>, refs: Array<IRef>): Array<IChild>`
- `parseEntity<E extends Entity>(root: Root, value: { [key: string]: any; }, refs: Array<IRef>): IParsedEntity<E>`
- `parseObject(root: Root, object: object, refs: Array<IRef>): object`
- `parseProperties(root: Root, object: object, refs: Array<IRef>): IParsedProperties`
- `parseRef<E extends Entity>(value: string, refs: Array<IRef>, fallback?: Array<IRef>): IParsed<E>`
- `parseRefs(root: Root, object: IRefs, refs: Array<IRef>): Array<IRef>`
- `parseRefsObject(root: Root, object: { [key: string]: any; }, refs: Array<IRef>): IRef`
- `parseSetting(root: Root, key: string, value: unknown, refs: Array<IRef>): unknown`
- `parseSettings<E extends Entity>(root: Root, object: object, refs: Array<IRef>, pending?: { [key: string]: any; }): E["_settings"]`
- `parseState<E extends Entity>(root: Root, object: { key: string; settings: Object; }, refs: Array<IRef>): { key: string; settings: E["_settings"]; }`
- `parseStops(root: Root, value: Array<object>, refs: Array<IRef>): Array<object>`
- `parseTemplate<E extends Entity>(root: Root, value: { [key: string]: any; }, refs: Array<IRef>): IParsed<E>`
- `parseValue<E extends Entity>(root: Root, value: any, refs: Array<IRef>): IParsed<E>`
- `storeClass(name: string): Promise<void>`
