---
title: "Sankey diagram"
source: "https://docs.amcharts.com/v5/charts/flow-charts/sankey-diagram/"
scraped: "2026-12-21"
---

## Flow chart

A Sankey diagram is a flow chart. For generic flow chart related information, please visit "[Flow charts](https://docs.amcharts.com/v5/charts/flow-charts/)" tutorial.

## Orientation

Sankey diagram is drawn horizontal (links flow from left to right) by default.

We can change it using series' `orientation` setting:

TypeScript:

```ts
let series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    orientation: "vertical"
  })
);
```

JavaScript:

```js
var series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    orientation: "vertical"
  })
);
```

![Sankey diagram flowing left to right, nodes A to J as vertical bars](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/horizontal_sankey.png "`orientation: 'horizontal'` (default)")

![Sankey diagram flowing top to bottom, nodes A to J as horizontal bars](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/vertical_sankey.png "`orientation: 'vertical'`")

## Nodes

### Width

Nodes (colored bands) are 10 pixel wide by default.

We can use series setting `nodeWidth` to change that:

TypeScript:

```ts
let series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    nodeWidth: 5
  })
);
```

JavaScript:

```js
var series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    nodeWidth: 5
  })
);
```

![Sankey diagram with thin node bars](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_nodewidth_10.png "`nodeWidth: 10` (default)")

![Sankey diagram with very thin node bars](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_nodewidth_5.png "`nodeWidth: 5`")

![Sankey diagram with wide node bars, labels inside them](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_nodewidth_30.png "`nodeWidth: 30`")

### Configuring nodes

Nodes in flow diagrams are represented by their own series, accessible via read-only property `nodes` which is an object of type `SankeyNodes`.

It subsequently has a property `rectangles` which is a list of all nodes in series.

Since it's a "list template", we can use its `template` property to set any setting for the node, which is of type `RoundedRectangle`:

TypeScript:

```ts
series.nodes.rectangles.template.setAll({
  fillOpacity: 0.5,
  stroke: am5.color(0x000000),
  strokeWidth: 1,
  cornerRadiusTL: 4,
  cornerRadiusTR: 4,
  cornerRadiusBL: 4,
  cornerRadiusBR: 4
});
```

JavaScript:

```js
series.nodes.rectangles.template.setAll({
  fillOpacity: 0.5,
  stroke: am5.color(0x000000),
  strokeWidth: 1,
  cornerRadiusTL: 4,
  cornerRadiusTR: 4,
  cornerRadiusBL: 4,
  cornerRadiusBR: 4
});
```

Example: [Sankey diagram](https://docs.amcharts.com/embeds/v5/sankey-diagram-2/). Its code: get_example(path: "examples/docs-demos/sankey-diagram-2").

### Node data

#### Setting node data

In Sankey diagrams, node ids (and names) are derived from link data (via `sourceIdField` and `targetIdField`).

In some cases, we might need more than just node id which comes from Sankey data.

For that we can set own data on `series.nodes.data`:

TypeScript:

```ts
series.nodes.data.setAll([
  { id: "A", name: "Node A" },
  { id: "B", name: "Node B" },
  { id: "C", name: "Node C" }
]);
```

JavaScript:

```js
series.nodes.data.setAll([
  { id: "A", name: "Node A" },
  { id: "B", name: "Node B" },
  { id: "C", name: "Node C" }
]);
```

#### Modifying data fields

Node series (which is `SankeyNodes`) is automatically set up for these data fields:

| Data field  | Default value | Comment                  |
| ----------- | ------------- | ------------------------ |
| `idField`   | `"id"`        | ID of the node.          |
| `nameField` | `"id"`        | Name of the node.        |
| `fillField` | `"fill"`      | Fill color for the node. |

We can modify those to suit our data:

TypeScript:

```ts
series.nodes.setAll({
  idField: "id",
  nameField: "name"
});

series.nodes.data.setAll([
  { id: "A", name: "Node A" },
  { id: "B", name: "Node B" },
  { id: "C", name: "Node C" }
]);
```

JavaScript:

```js
series.nodes.setAll({
  idField: "id",
  nameField: "name"
});

series.nodes.data.setAll([
  { id: "A", name: "Node A" },
  { id: "B", name: "Node B" },
  { id: "C", name: "Node C" }
]);
```

> **Important:** Data fields need to be set before data or they will not work as expected.

#### Node colors via data

We can also specify custom colors for nodes via node data:

TypeScript:

```ts
series.nodes.data.setAll([
  { id: "A", name: "Node A", fill: am5.color(0xFF621F) },
  { id: "B", name: "Node B", fill: am5.color(0x297373) },
  { id: "C", name: "Node C", fill: am5.color(0x946B49) }
]);
```

JavaScript:

```js
series.nodes.data.setAll([
  { id: "A", name: "Node A", fill: am5.color(0xFF621F) },
  { id: "B", name: "Node B", fill: am5.color(0x297373) },
  { id: "C", name: "Node C", fill: am5.color(0x946B49) }
]);
```

The fill color will be lookup up in a `"fill"` field of the data. If we need to use something else, we will need to configure node series' `fillField` as well:

TypeScript:

```ts
series.nodes.setAll({
  idField: "id",
  nameField: "name",
  fillField: "color"
});

series.nodes.data.setAll([
  { id: "A", name: "Node A", color: am5.color(0xFF621F) },
  { id: "B", name: "Node B", color: am5.color(0x297373) },
  { id: "C", name: "Node C", color: am5.color(0x946B49) }
]);
```

JavaScript:

```js
series.nodes.setAll({
  idField: "id",
  nameField: "name",
  fillField: "color"
});

series.nodes.data.setAll([
  { id: "A", name: "Node A", color: am5.color(0xFF621F) },
  { id: "B", name: "Node B", color: am5.color(0x297373) },
  { id: "C", name: "Node C", color: am5.color(0x946B49) }
]);
```

Example: [Custom Sankey node colors](https://docs.amcharts.com/embeds/v5/custom-sankey-node-colors/). Its code: get_example(path: "examples/docs-demos/custom-sankey-node-colors").

### Gaps between nodes

Sankey diagrams display a tiny gap between each node by default.

We can control the size of it using series' `nodePadding` setting.

It accepts a numeric value in degrees.

TypeScript:

```ts
let series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    nodePadding: 5
  })
);
```

JavaScript:

```js
var series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    nodePadding: 5
  })
);
```

![Sankey diagram with small gaps between nodes in each column](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_nodewidth_10.png "`nodePadding: 10` (default)")

![Sankey diagram with nodes in each column touching, no gaps](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_nodepadding_0.png "`nodePadding: 0`")

![Sankey diagram with nodes spread far apart in each column](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_nodepadding_100.png "`nodePadding: 100`")

### Alignment

The `nodeAlign` setting controls which column each node goes into.

It accepts four values: `"justify"` (default), `"left"`, `"right"`, and `"center"`.

TypeScript:

```ts
let series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    nodeAlign: "left"
  })
);
```

JavaScript:

```js
var series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    nodeAlign: "left"
  })
);
```

![Sankey diagram with all source nodes lined up in the leftmost column](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_nodealign_left-1024x771.png "`nodeAlign: 'left'`")

![Sankey diagram with all end nodes lined up in the rightmost column](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_nodealign_right-1024x771.png "`nodeAlign: 'right'`")

![Sankey diagram with source nodes at the far left and end nodes at the far right](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_nodealign_justify-1024x771.png "`nodeAlign: 'justify'` (default)")

![Sankey diagram with nodes placed in middle columns, near their links](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_nodealign_center-1024x771.png "`nodeAlign: 'center'`")

Example: [Alignment of nodes on Sankey diagram](https://docs.amcharts.com/embeds/v5/alignment-of-nodes-on-sankey-diagram/). Its code: get_example(path: "examples/docs-demos/alignment-of-nodes-on-sankey-diagram").

### Node sort order

Nodes in each column keep the order of the data by default. Use the `nodeSort` setting to change that:

| Value            | Order of nodes in a column                                              |
| ---------------- | ----------------------------------------------------------------------- |
| `null` (default) | Same as in the data.                                                    |
| `"auto"`         | Arranged so that fewer links cross.                                     |
| `"descending"`   | Biggest value first: on top, or on the left if the diagram is vertical. |
| `"ascending"`    | Smallest value first.                                                   |
| `function`       | Custom order.                                                           |

TypeScript:

```ts
const series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    nodeSort: "auto"
  })
);
```

JavaScript:

```js
var series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    nodeSort: "auto"
  })
);
```

A custom function works like the one for [`linkSort`](#sorting-with-custom-function), but receives two D3 node objects. This one sorts nodes by name:

TypeScript:

```ts
const series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    nodeSort: (a: any, b: any) => {
      return a.dataItem.get("name").localeCompare(b.dataItem.get("name"));
    }
  })
);
```

JavaScript:

```js
var series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    nodeSort: function(a, b) {
      return a.dataItem.get("name").localeCompare(b.dataItem.get("name"));
    }
  })
);
```

> **Note:** `nodeSort` is available since version 5.25.4.

### Disabling dragging and toggling

Nodes are draggable and click-togglable in Sankey diagram by default.

To disable it, simply set `draggable: false` and `toggleKey: "none"` settings on node template:

TypeScript:

```ts
series.nodes.nodes.template.setAll({
  draggable: false, // disables dragging
  toggleKey: "none" // disables toggling
});
```

JavaScript:

```js
series.nodes.nodes.template.setAll({
  draggable: false, // disables dragging
  toggleKey: "none" // disables toggling
});
```

## Links

### Tension

Sankey links are smooth curves by default.

We can configure how "tight" the curve is via series `linkTension` setting.

With default of `0.5` it accepts a numeric value between `0` (zero) and `1` (one).

The smaller the number, the more loose the curve. `1` will result in maximum tension, i.e. perfectly straight line.

TypeScript:

```ts
let series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    linkTension: 1
  })
);
```

JavaScript:

```js
var series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    linkTension: 1
  })
);
```

![Sankey diagram with smoothly curved links](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_nodewidth_10.png "`linkTension: 0.5` (default)")

![Sankey diagram with links bending sharply near the nodes](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_linktension_0.png "`linkTension: 0`")

![Sankey diagram with straight, angled links](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_linktension_1.png "`linkTension: 1`")

### Configuring links

We can configure links using series property `links.template`. Via template, we can set any [`SankeyLink` setting](https://docs.amcharts.com/v5/reference/sankeylink/#settings).

TypeScript:

```ts
series.links.template.setAll({
  fillOpacity: 0.5
});
```

JavaScript:

```js
series.links.template.setAll({
  fillOpacity: 0.5
});
```

### Color mode

Sankey links can be colored in a number of ways via link template's `fillStyle` setting:

TypeScript:

```ts
series.links.template.setAll({
  fillStyle: "solid"
});
```

JavaScript:

```js
series.links.template.setAll({
  fillStyle: "solid"
});
```

These values are available for `fillStyle`:

| `fillStyle`            | Comment                                               | Example                                                                                                                                    |
| ---------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `"solid"`              | Solid color.                                          | ![Sankey diagram with all links in solid gray](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_fillstyle_solid.png)                    |
| `"gradient"` (default) | Gradient from source node color to target node color. | ![Sankey diagram with links fading from source to target node color](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_nodewidth_10.png) |
| `"source"`             | Source node color.                                    | ![Sankey diagram with each link in its source node color](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_fillstyle_source.png)        |
| `"target"`             | Target node color.                                    | ![Sankey diagram with each link in its target node color](https://docs.amcharts.com/v5/images/charts/flow-charts/sankey-diagram/sankey_fillstyle_target.png)        |

### Bend point

A bend (or control point) is a position where link's elbows bend forming an "elbow".

By default this happens 20% of either end of the link.

We can control it using link setting: `controlPointDistance`.

It accepts numeric values between `0` (zero) and `1` (one). The smaller the number the closer the elbow will be to the ends of the link.

TypeScript:

```ts
series.links.template.setAll({
  controlPointDistance: 0.4
});
```

JavaScript:

```js
series.links.template.setAll({
  controlPointDistance: 0.4
});
```

### Link sort order

Links on a Sankey diagram are sorted using built-in fuzzy logic.

We can modify the logic using `linkSort` setting.

It accepts two types of values:

1. `null`. Setting it to `null` will make links appear exactly in the same order as they are set in data.
2. `function`. The setting can also accept a reference to a custom function that accepts two parameters with a D3 sankey link objects.

#### Sorting by data

Setting `linkSort` to `null` will make the links appear in exact same order as they are defined in data:

TypeScript:

```ts
let series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    linkSort: null
  })
);
```

JavaScript:

```js
var series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    linkSort: null
  })
);
```

#### Sorting with custom function

`linkSort` can also accept a reference to a custom sort function.

Similarly to JavaScript's `Array.sort(a, b)` function, `linkSort` function will receive two instances of a D3 link objects, and should return `-1` if the first link should precede the second, `1` if it's the other way around, or `0` if they are both equal in priority.

TypeScript:

```ts
let series = root.container.children.push(am5flow.Sankey.new(root, {
  sourceIdField: "from",
  targetIdField: "to",
  valueField: "value",
  paddingRight: 50,
  linkSort: function(a, b) {
    if (a.value > b.value) return -1;
    if (a.value < b.value) return 1;
    return 0;
  }
}));
```

JavaScript:

```js
var series = root.container.children.push(am5flow.Sankey.new(root, {
  sourceIdField: "from",
  targetIdField: "to",
  valueField: "value",
  paddingRight: 50,
  linkSort: function(a, b) {
    if (a.value > b.value) return -1;
    if (a.value < b.value) return 1;
    return 0;
  }
}));
```

The above will order all links by their value in descending order.

## Labels

Sankey diagram will display a label next to its nodes by default.

### Configuring labels

Labels in Sankey diagram are attached to nodes, so they can be configured via `nodes` sub-series, specifically `nodes.labels.template`:

TypeScript:

```ts
series.nodes.labels.template.setAll({
  fontSize: 20,
  maxWidth: 150,
  oversizedBehavior: "wrap"
});
```

JavaScript:

```js
series.nodes.labels.template.setAll({
  fontSize: 20,
  maxWidth: 150,
  oversizedBehavior: "wrap"
});
```

Refer to [`Label` class reference](https://docs.amcharts.com/v5/reference/label/#settings) for a full list of available settings.

### Label content

To change label content, we only need to set `text` property of the label template:

TypeScript:

```ts
series.nodes.labels.template.setAll({
  text: "[bold]{name}[/] ({sumOutgoing})"
});
```

JavaScript:

```js
series.nodes.labels.template.setAll({
  text: "[bold]{name}[/] ({sumOutgoing})"
});
```

Contents of the label can include [data placeholders](https://docs.amcharts.com/v5/concepts/formatters/data-placeholders/) (codes in curly brackets that will be replaced by actual data) and [in-line formatting blocks](https://docs.amcharts.com/v5/concepts/formatters/text-styling/) (formatting instructions enclosed in square brackets).

For available data placeholder fields refer to `ISankeyNodesDataItem`.

### Positioning labels

Labels are positioned to the right (or bottom) of the node by default.

There are a few settings that can be used to control position of the label:

| Setting key     | Comment                                                                                             |
| --------------- | --------------------------------------------------------------------------------------------------- |
| `x`             | Horizontal position: absolute pixel values or percent relative to node height.                      |
| `y`             | Vertical position: absolute pixel values or percent relative to node height.                        |
| `centerX`       | Horizontal center of the label: absolute pixel value or percent relative to the width of the label. |
| `centerY`       | Vertical center of the label: absolute pixel value or percent relative to the width of the label.   |
| `paddingTop`    | Top padding in pixels.                                                                              |
| `paddingRight`  | Right padding in pixels.                                                                            |
| `paddingBottom` | Bottom padding in pixels.                                                                           |
| `paddingLeft`   | Left padding in pixels.                                                                             |

The below code will put labels inside and up top on the node:

TypeScript:

```ts
series.nodes.labels.template.setAll({
  x: am5.percent(50),
  centerX: am5.percent(50),
  y: am5.percent(0),
  centerY: am5.percent(0),
  paddingLeft: 0,
  paddingRight: 0
});
```

JavaScript:

```js
series.nodes.labels.template.setAll({
  x: am5.percent(50),
  centerX: am5.percent(50),
  y: am5.percent(0),
  centerY: am5.percent(0),
  paddingLeft: 0,
  paddingRight: 0
});
```

Example: [Sankey diagram with labels inside node](https://docs.amcharts.com/embeds/v5/sankey-diagram-with-labels-inside-node/). Its code: get_example(path: "examples/docs-demos/sankey-diagram-with-labels-inside-node").

> **More info:** For selectively aligning labels, check out "[Selectively positioning Sankey diagram labels](https://docs.amcharts.com/v5/tutorials/selectively-positioning-sankey-diagram-labels/)".

### Disabling labels

To disable labels, we can simply set their `visible` to `false`:

TypeScript:

```ts
series.nodes.labels.template.set("visible", false);
```

JavaScript:

```js
series.nodes.labels.template.set("visible", false);
```

## Tooltips

### On links

Links will display a tooltip when hovered/touched. The default content is `"{sourceId} - {targetId}: {value}"` which will show source node ID, followed by target node ID, and link value.

To change it, we can use link's `tooltipText` setting:

TypeScript:

```ts
series.links.template.setAll({
  tooltipText: "From: [bold]{sourceId}[/]\nTo: [bold]{targetId}\nValue: [bold]{value}[/]"
});
```

JavaScript:

```js
series.links.template.setAll({
  tooltipText: "From: [bold]{sourceId}[/]\nTo: [bold]{targetId}\nValue: [bold]{value}[/]"
});
```

Contents of the tooltip can include data placeholders (codes in curly brackets that will be replaced by actual data) and in-line formatting blocks (formatting instructions enclosed in square brackets).

For available data placeholder fields refer to `ISankeyDataItem`.

### On nodes

To add tooltips to nodes, simple set `tooltipText` on node template:

TypeScript:

```ts
series.nodes.rectangles.template.setAll({
  tooltipText: "[bold]{name}[/]\nOutgoing: {sumOutgoing}\nIncoming: {sumIncoming}"
});
```

JavaScript:

```js
series.nodes.rectangles.template.setAll({
  tooltipText: "[bold]{name}[/]\nOutgoing: {sumOutgoing}\nIncoming: {sumIncoming}"
});
```

For available data placeholder fields refer to `ISankeyNodesDataItem`.

## Using template fields

[Template fields](https://docs.amcharts.com/v5/concepts/settings/template-fields/) can also be used to configure various diagram elements, such as node rectangles and link graphics.

TypeScript:

```ts
series.nodes.rectangles.template.set("templateField", "nodeSettings");
series.links.template.set("templateField", "linkSettings");

series.nodes.data.setAll([
  { id: "A", nodeSettings: { fill: am5.color(0xFF621F), stroke: am5.color(0x000000 } },
  { id: "B", nodeSettings: { fill: am5.color(0x297373), stroke: am5.color(0x000000 } },
  { id: "C", nodeSettings: { fill: am5.color(0xFF621F), stroke: am5.color(0x000000 } },
])

series.data.setAll([
  { from: "A", to: "B", value: 10, linkSettings: { fill: am5.color(0x297373), fillOpacity: 0.5, fillStyle: "solid" } },
  { from: "B", to: "C", value: 8, linkSettings: { fill: am5.color(0xFF621F), fillOpacity: 0.5, fillStyle: "solid" } }
]);
```

JavaScript:

```js
series.nodes.rectangles.template.set("templateField", "nodeSettings");
series.links.template.set("templateField", "linkSettings");

series.nodes.data.setAll([
  { id: "A", nodeSettings: { fill: am5.color(0xFF621F), stroke: am5.color(0x000000 } },
  { id: "B", nodeSettings: { fill: am5.color(0x297373), stroke: am5.color(0x000000 } },
  { id: "C", nodeSettings: { fill: am5.color(0xFF621F), stroke: am5.color(0x000000 } },
])

series.data.setAll([
  { from: "A", to: "B", value: 10, linkSettings: { fill: am5.color(0x297373), fillOpacity: 0.5, fillStyle: "solid" } },
  { from: "B", to: "C", value: 8, linkSettings: { fill: am5.color(0xFF621F), fillOpacity: 0.5, fillStyle: "solid" } }
]);
```

Example: [Using templateField in Sankey diagram](https://docs.amcharts.com/embeds/v5/using-templatefield-in-sankey-diagram/). Its code: get_example(path: "examples/docs-demos/using-templatefield-in-sankey-diagram").

> **Note:** For more information on how template fields work, visit "[Template fields](https://docs.amcharts.com/v5/concepts/settings/template-fields/)" tutorial.

## Related tutorials

* [Images in Sankey nodes](https://docs.amcharts.com/v5/tutorials/images-in-sankey-nodes/)
* [Selectively positioning Sankey diagram labels](https://docs.amcharts.com/v5/tutorials/selectively-positioning-sankey-diagram-labels/)
