---
title: "Selectively positioning Sankey diagram labels"
source: "https://docs.amcharts.com/embeds/v5/selectively-positioning-sankey-diagram-labels/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/selectively-positioning-sankey-diagram-labels"]
---

A demo from the docs page "Selectively positioning Sankey diagram labels" (get_doc(path: "tutorials/selectively-positioning-sankey-diagram-labels")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

## JavaScript

```javascript
/**
 * ---------------------------------------
 * This demo was created using amCharts 5.
 *
 * For more information visit:
 * https://www.amcharts.com/
 *
 * Documentation is available at:
 * https://docs.amcharts.com/v5/
 * ---------------------------------------
 */

// Create root element
// https://docs.amcharts.com/v5/getting-started/#root-element
var root = am5.Root.new("chartdiv");

// Set themes
// https://docs.amcharts.com/v5/concepts/themes/
root.setThemes([am5themes_Animated.new(root)]);

// Create series
// https://docs.amcharts.com/v5/charts/flow-charts/
var series = root.container.children.push(
  am5flow.Sankey.new(root, {
    sourceIdField: "from",
    targetIdField: "to",
    valueField: "value",
    nodeWidth: 20
  })
);

series.nodes.get("colors").set("step", 2);

// Set up labels
series.nodes.labels.template.setAll({
  fontWeight: "bold",
  x: am5.p50,
  paddingLeft: 15,
  paddingRight: 15
});

series.nodes.labels.template.adapters.add("centerX", function (center, target) {
  if (target.dataItem.get("incomingLinks", []) == 0) {
    return am5.p0;
  } else if (target.dataItem.get("outgoingLinks", []) == 0) {
    return am5.p100;
  }
  return am5.p50;
});

// Set data
// https://docs.amcharts.com/v5/charts/flow-charts/#setting-data
series.data.setAll([
  { from: "A", to: "D", value: 10 },
  { from: "B", to: "D", value: 8 },
  { from: "B", to: "E", value: 4 },
  { from: "C", to: "E", value: 3 },
  { from: "D", to: "G", value: 5 },
  { from: "D", to: "I", value: 2 },
  { from: "D", to: "H", value: 3 },
  { from: "E", to: "H", value: 6 }
]);

// Make stuff animate on load
series.appear(1000, 100);
```

## HTML

```html
<div id="chartdiv"></div>
```

## CSS

```css
#chartdiv {
  width: 100%;
  height: 95vh;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/xy.js
- https://cdn.amcharts.com/lib/5/flow.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
