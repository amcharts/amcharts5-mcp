---
title: "amCharts AI Kit"
source: "https://docs.amcharts.com/v5/ai/ai-kit/"
scraped: "2026-12-23"
---

The amCharts AI Kit lets the AI assistant in your product make and change charts for your users. The model writes each chart as an amCharts [JSON config](https://docs.amcharts.com/v5/concepts/serializing/). The kit checks it, draws it, and applies the model's changes, with undo.

The [MCP server](https://docs.amcharts.com/v5/ai/mcp/) and the plugins help AI write amCharts code. The AI Kit lets your product's own assistant draw charts for your users.

> **Note:** The AI Kit is available since version 5.26.0.

## What's in it

| Part                      | What it does                                                                         |
| ------------------------- | ------------------------------------------------------------------------------------ |
| `checkConfig()`           | Lists a config's mistakes in plain words, with "did you mean", for the model to fix. |
| `LiveChart`               | Draws a config and applies changes to it, with undo.                                 |
| `getTools()`, `runTool()` | Tool definitions for the model, and a runner for its tool calls.                     |
| `instructions`            | Text for the model's system prompt: how to write configs and use the tools.          |
| `amcharts5.schema.json`   | The JSON Schema of chart configs.                                                    |

The AI Kit is part of amCharts 5, at no extra cost and under the same license: charts show the amCharts logo unless you have a [commercial license](https://www.amcharts.com/pricing/).

## How it works

1. Your server sends the conversation to the model, with `instructions` as the system prompt and the kit's tools.
2. When the model calls a tool, such as `create_chart` or `update_chart`, the page runs it on the chart with `runTool()` and sends the answer back.
3. Every config is checked before it's drawn. If it has mistakes, nothing changes: the answer lists them, and the model fixes them and calls the tool again.
4. When the model answers with text only, the turn is over.

Models, privacy and cost:

* Tested with Claude. Tool definitions are also included for the OpenAI APIs and MCP.
* The kit calls no AI service and sends nothing to amCharts. Your server talks to the model provider you choose, and sends it the conversation and any data in it.
* The kit costs nothing to use; the model provider charges for each request. In our tests with Claude Opus 5.5, one chart request cost about 4 US cents on average.

## Installation

TypeScript:

```ts
import * as am5plugins_ai from "@amcharts/amcharts5/plugins/ai";
```

HTML:

```html
<script src="https://cdn.amcharts.com/lib/5/plugins/ai.js"></script>
```

With script tags, also load every chart type the model may use (`xy.js`, `percent.js`, `map.js` and so on). A config with a type that isn't loaded gets an error, which goes back to the model. With npm, chart types load as configs need them.

`plugins/ai-server.mjs` and `amcharts5.schema.json` (at the top of the package) come only in the npm package. The ZIP download and the CDN have `plugins/ai.js`.

## Server

The server adds the instructions and the tools to each request. `@amcharts/amcharts5/plugins/ai-server.mjs` has them as plain ES modules that Node loads without a bundler. With Claude:

TypeScript:

```ts
import Anthropic from "@anthropic-ai/sdk";
import { getTools, instructions } from "@amcharts/amcharts5/plugins/ai-server.mjs";

const client = new Anthropic();
const tools = getTools("anthropic");

// Called with the conversation the page sends; returns Claude's reply
async function chat(messages: Anthropic.MessageParam[]) {
  const response = await client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    // Caches the instructions, tools and earlier turns between requests
    cache_control: { type: "ephemeral" },
    system: instructions,
    tools,
    messages
  });
  return { content: response.content, stop_reason: response.stop_reason };
}
```

JavaScript:

```js
import Anthropic from "@anthropic-ai/sdk";
import { getTools, instructions } from "@amcharts/amcharts5/plugins/ai-server.mjs";

const client = new Anthropic();
const tools = getTools("anthropic");

// Called with the conversation the page sends; returns Claude's reply
async function chat(messages) {
  const response = await client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    // Caches the instructions, tools and earlier turns between requests
    cache_control: { type: "ephemeral" },
    system: instructions,
    tools,
    messages
  });
  return { content: response.content, stop_reason: response.stop_reason };
}
```

`ai-server.mjs` also has `checkConfig()`. It has no `LiveChart` or `runTool()`: those need the page.

## Page

The page holds the chart and runs the tools the model calls:

TypeScript:

```ts
const root = am5.Root.new("chartdiv");
root.setThemes([am5themes_Animated.new(root)]);
const live = am5plugins_ai.LiveChart.new(root);

const messages: any[] = [];

async function send(text: string) {
  messages.push({ role: "user", content: text });
  for (let turn = 0; turn < 10; turn++) {
    // Your server sends the conversation to Claude and returns its reply
    const response = await fetch("/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages })
    });
    const reply = await response.json();
    messages.push({ role: "assistant", content: reply.content });
    // Show the reply's text blocks in your chat here

    const calls = reply.content.filter((block: any) => block.type === "tool_use");
    if (!calls.length) {
      return;
    }
    const results = [];
    for (const call of calls) {
      const result = await am5plugins_ai.runTool(live, call.name, call.input);
      results.push({ type: "tool_result", tool_use_id: call.id, content: result.text, is_error: result.isError });
    }
    messages.push({ role: "user", content: results });
  }
}
```

JavaScript:

```js
var root = am5.Root.new("chartdiv");
root.setThemes([am5themes_Animated.new(root)]);
var live = am5plugins_ai.LiveChart.new(root);

var messages = [];

async function send(text) {
  messages.push({ role: "user", content: text });
  for (var turn = 0; turn < 10; turn++) {
    // Your server sends the conversation to Claude and returns its reply
    var response = await fetch("/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: messages })
    });
    var reply = await response.json();
    messages.push({ role: "assistant", content: reply.content });
    // Show the reply's text blocks in your chat here

    var calls = reply.content.filter(function(block) {
      return block.type === "tool_use";
    });
    if (!calls.length) {
      return;
    }
    var results = [];
    for (var call of calls) {
      var result = await am5plugins_ai.runTool(live, call.name, call.input);
      results.push({ type: "tool_result", tool_use_id: call.id, content: result.text, is_error: result.isError });
    }
    messages.push({ role: "user", content: results });
  }
}
```

Themes are set in code, as above: a config has none.

## Tools and instructions

The tools:

| Tool                 | What it does                                                           |
| -------------------- | ---------------------------------------------------------------------- |
| `create_chart`       | Draws a chart from a whole config, in place of the one shown.          |
| `update_chart`       | Changes the chart shown with JSON Patch operations on its config.      |
| `get_chart_config`   | Returns the config of the chart shown, with long data lists shortened. |
| `check_chart_config` | Checks a config without drawing it.                                    |
| `undo_chart_change`  | Takes back the last change.                                            |

`getTools(format)` gives their definitions in the format of an AI API:

| Format               | For                                             |
| -------------------- | ----------------------------------------------- |
| `"anthropic"`        | Claude Messages API                             |
| `"openai"`           | OpenAI Chat Completions                         |
| `"openai-responses"` | OpenAI Responses API                            |
| `"mcp"`              | Model Context Protocol                          |
| `"json"` (default)   | Other APIs: `{ name, description, parameters }` |

`instructions` is the text for the system prompt: how to write configs, with examples, and how to use the tools. Add anything about your own data to it. It is a few thousand tokens long and goes with every request, so cache it if your provider can, as the [server](#server) above does.

`runTool(live, name, input)` runs a tool call on a `LiveChart`. It returns `{ text, isError }`: the answer to send back to the model, and whether the call failed. It doesn't throw, so the model can try again.

The config format and the tool names stay compatible between releases. The model instructions and the checker's messages may improve in any release.

## LiveChart

`LiveChart` keeps a chart in step with a config that changes:

TypeScript:

```ts
const live = am5plugins_ai.LiveChart.new(root, {
  resources: { am5geodata_worldLow }
});
const result = await live.load(config);
if (!result.ok) {
  console.log(result.errors);
}
await live.update([{ op: "replace", path: "/settings/paddingTop", value: 40 }]);
await live.undo();
```

JavaScript:

```js
var live = am5plugins_ai.LiveChart.new(root, {
  resources: { am5geodata_worldLow: am5geodata_worldLow }
});
var result = await live.load(config);
if (!result.ok) {
  console.log(result.errors);
}
await live.update([{ op: "replace", path: "/settings/paddingTop", value: 40 }]);
await live.undo();
```

| Member             | What it does                                                                                                                                          |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `load(config)`     | Draws a whole config, in place of the chart shown.                                                                                                    |
| `update(changes)`  | Changes the chart shown: [JSON Patch](https://datatracker.ietf.org/doc/html/rfc6902) operations, or a JSON Merge Patch object, applied to its config. |
| `undo()`, `redo()` | Goes back to the config before the last change, or forward again. `canUndo` and `canRedo` say whether there is one.                                   |
| `config`           | A copy of the current config.                                                                                                                         |
| `chart`            | The chart built from it.                                                                                                                              |
| `dispose()`        | Disposes the chart and forgets the configs.                                                                                                           |

`load()`, `update()`, `undo()` and `redo()` return a promise of `{ ok, errors, warnings }`: whether the chart now shows the config, why not, and what in the config does nothing. A config with errors changes nothing, and the promise still resolves, with `ok: false`. Calls run one after another, in the order they are made.

When it rebuilds the chart, `LiveChart` keeps what the viewer did on it: axis zoom, hidden series and slices, and a map's zoom and position. What the new config sets itself wins.

What a config's `root` section changes, such as number formats, lasts only while that config is shown. Undo, the next config and `dispose()` put the `Root` back as the page had it.

Settings:

| Setting       | Default          | What it does                                                                                                                                |
| ------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `parent`      | `root.container` | The container the chart goes in.                                                                                                            |
| `resources`   |                  | Geodata and locales the configs name, e.g. `{ am5geodata_worldLow }`. See "[Maps and locales](https://docs.amcharts.com/v5/concepts/serializing/#maps-and-locales)". |
| `check`       | `true`           | Checks each config with `checkConfig()` before drawing it, and the drawn chart after.                                                       |
| `keepView`    | `true`           | Keeps the viewer's zoom and hidden series when the chart is rebuilt.                                                                        |
| `maxUndo`     | `50`             | How many configs undo can go back.                                                                                                          |
| `onChange`    |                  | Called after every change, undo and redo.                                                                                                   |
| `maxSize`     | `5000000`        | The largest config, in characters of JSON. A bigger one is refused.                                                                         |
| `maxDepth`    | `64`             | How deep a config or a change may nest.                                                                                                     |
| `allowedUrls` | `[]`             | Other sites a config may load pictures and map images from, and link to. See "[Security](https://docs.amcharts.com/v5/ai/ai-kit/#security)".                         |

## Checking configs

`checkConfig(config)` lists a config's mistakes for the model to fix. `LiveChart` runs it on every config before drawing it.

TypeScript:

```ts
const result = am5plugins_ai.checkConfig(config);
// result.errors: what stops the chart from building or drawing right
// result.warnings, for example:
// 'refs[1].s.settings: "fil" isn't a setting of ColumnSeries; it does nothing. Did you mean "fill"?'
// 'refs[1].s.settings.valueYField: row 0 has the number "120" as text: write numbers without quotes.'
```

JavaScript:

```js
var result = am5plugins_ai.checkConfig(config);
// result.errors: what stops the chart from building or drawing right
// result.warnings, for example:
// 'refs[1].s.settings: "fil" isn't a setting of ColumnSeries; it does nothing. Did you mean "fill"?'
// 'refs[1].s.settings.valueYField: row 0 has the number "120" as text: write numbers without quotes.'
```

The result also lists the config's `classes` and the `geodata` packs it names, so the page can load them.

## Security

What the model writes is untrusted: text it reads, such as your data, a user's message or a web page, can steer it. So charts are built as data, not code:

* `LiveChart` parses configs as [untrusted](https://docs.amcharts.com/v5/concepts/serializing/#trusted-configs), so a config can't run script.
* A config loads pictures and map images, and links, only from your own site and `data:` images, unless `allowedUrls` lists other sites, such as `"https://cdn.example.com/flags/"` (`["*"]` allows any). A config with another address is refused. An address that data fills in later, such as `<img src="{flag}">`, is left out when the chart shows it.
* HTML from a config is sanitized, even if the root's `sanitizeHTML` is off, and stays inside the chart. It can still show any text.
* A config over `maxSize`, or nested deeper than `maxDepth`, is refused, so one tool call can't freeze the page.

Use one `Root` per `LiveChart`: its URL and HTML rules apply to everything on that `Root`.

Give the page a [Content Security Policy](https://docs.amcharts.com/v5/concepts/security/#content-security-policy) too, allowing images and connections only from your own sites (`img-src`, `connect-src`).

The checker finds mistakes; it isn't a security control.

In a product:

* Keep the conversation on your server, tied to the signed-in user, instead of taking it from the page.
* Limit how much each user can send.
* The conversation, with any data in it, goes to the model provider. Send data there only where your users have agreed to that.

## Example

[`examples/ai-chat`](https://github.com/amcharts/amcharts5/tree/master/examples/ai-chat) in the amcharts5 GitHub repo is a working chat with Claude: a chart and a chat box. Ask for a chart of your numbers, then for changes, such as "make the bars green" or "show it as a pie". It isn't in the npm package.

It needs Node.js and an Anthropic API key, or a one-time `ant auth login` instead of the key:

```sh
git clone --depth 1 https://github.com/amcharts/amcharts5.git
cd amcharts5/examples/ai-chat
npm install
ANTHROPIC_API_KEY=... npm start
```

In PowerShell, set the key with `$env:ANTHROPIC_API_KEY="..."`, then run `npm start`.

Then open `http://localhost:8080`.
