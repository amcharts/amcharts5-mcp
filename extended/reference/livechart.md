---
title: "LiveChart"
type: "class"
source: "https://docs.amcharts.com/v5/reference/livechart/"
generatedFrom: "@amcharts/amcharts5@5.26.0"
---

Keeps a chart in step with a JSON config that changes, such as one an AI writes: each change is checked, then the chart is rebuilt from the new config in the same frame, keeping what the viewer did on it (zoom, hidden series). Changes can be undone and redone. What a config's `root` section changes (number formats, `fps`...) lasts while that config is shown: undo, the next config and `dispose()` put it back as the page had it.

```ts
const live = am5plugins_ai.LiveChart.new(root);
await live.load(config);
await live.update([{ op: "replace", path: "/settings/paddingTop", value: 40 }]);
await live.undo();
```

A config that can't be used doesn't reject the promise: the result has `ok: false` and says why in `errors`. Calls run one after another.

_Since 5.26.0._

## Import

```js
import * as am5plugins_ai from "@amcharts/amcharts5/plugins/ai";
```

## Inheritance

Extends: (none)

## Settings and related interfaces

- Settings: `ILiveChartSettings` — get_api_reference shows it after this page

## Properties

Public properties (not settings):

- **canRedo** (`boolean`) — Whether there is an undone change to redo.
- **canUndo** (`boolean`) — Whether there is a change to undo.
- **chart** (`Sprite`) — The chart built from the current config.
- **config** (`any`) — A copy of the current config.

## Methods

- `dispose(): void` — Disposes the chart and forgets the configs.
- `load(config: unknown): Promise<ILiveChartResult>` — Builds the chart from a whole config, in place of the one shown. Parameters: `config`: Config. Returns: Whether it was built, and what to fix if not
- `redo(): Promise<ILiveChartResult>` — Goes forward again to an undone change. Returns: Whether the chart changed
- `undo(): Promise<ILiveChartResult>` — Goes back to the config before the last change. Returns: Whether the chart changed
- `update(change: Array<IPatchOperation> | { [key: string]: unknown; }): Promise<ILiveChartResult>` — Changes the chart: JSON Patch operations, or a JSON Merge Patch object, applied to the current config. Parameters: `change`: JSON Patch operations, or a merge patch. Returns: Whether the chart changed, and what to fix if not
