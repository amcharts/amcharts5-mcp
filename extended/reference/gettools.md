---
title: "getTools"
type: "function"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

The tool definitions in the format of an AI API:

• `"anthropic"` - Claude Messages API: `{ name, description, input_schema }` • `"openai"` - OpenAI Chat Completions: `{ type: "function", function: { name, description, parameters } }` • `"openai-responses"` - OpenAI Responses API: `{ type: "function", name, description, parameters }` • `"mcp"` - Model Context Protocol: `{ name, description, inputSchema }` • `"json"` - `{ name, description, parameters }`, for other APIs

Only the Claude format is tested against a live model; the others follow each API's documented shape.

_Since 5.26.0._

## Import

```js
import * as am5plugins_ai from "@amcharts/amcharts5/plugins/ai";

am5plugins_ai.getTools(…);
```

## Signature

```ts
am5plugins_ai.getTools(format?: ToolFormat): Array<any>
```

## Parameters

- **format** (`ToolFormat`, optional) — Format

## Returns

`any[]` — Tool definitions
