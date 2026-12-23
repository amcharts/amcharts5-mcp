---
title: "runTool"
type: "function"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

Runs a tool call from a model on a `LiveChart`, and returns the text to send back to the model.

```ts
const result = await am5plugins_ai.runTool(live, call.name, call.input);
// send result.text back as the tool's result; result.isError says if it failed
```

_Since 5.26.0._

## Import

```js
import * as am5plugins_ai from "@amcharts/amcharts5/plugins/ai";

am5plugins_ai.runTool(…);
```

## Signature

```ts
am5plugins_ai.runTool(live: LiveChart, name: string, input: unknown): Promise<IToolResult>
```

## Parameters

- **live** (`LiveChart`) — The chart the tools act on
- **name** (`string`) — Tool name
- **input** (`unknown`) — Tool input, as an object or a JSON string

## Returns

`Promise<IToolResult>` — Text for the model, and whether the call failed
