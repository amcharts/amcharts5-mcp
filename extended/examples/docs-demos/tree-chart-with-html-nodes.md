---
title: "Tree Chart with HTML nodes"
source: "https://docs.amcharts.com/embeds/v5/tree-chart-with-html-nodes/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/tree-chart-with-html-nodes"]
---

A demo from the docs page "Tree Chart with HTML nodes" (get_doc(path: "tutorials/tree-chart-with-html-nodes")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Create wrapper container
var container = root.container.children.push(
  am5.Container.new(root, {
    width: am5.percent(100),
    height: am5.percent(100),
    layout: root.verticalLayout
  })
);

// Create series
// https://docs.amcharts.com/v5/charts/hierarchy/#adding
var series = container.children.push(
  am5hierarchy.Tree.new(root, {
    singleBranchOnly: false,
    downDepth: 1,
    initialDepth: 10,
    valueField: "value",
    categoryField: "name",
    childDataField: "children",
    paddingTop: 60
  })
);

series.nodes.template.setAll({
  isMeasured: true,
  centerX: am5.p50,
  centerY: am5.p100,
  html: '<div class="node">{category}</div>'
});

series.nodes.template.events.on("click", function (ev) {
  // This event is needed in order to keep toggle functionality
});

// Disable built-in node visuals
series.circles.template.set("forceHidden", true);
series.outerCircles.template.set("forceHidden", true);
series.labels.template.set("forceHidden", true);

// Generate and set data
// https://docs.amcharts.com/v5/charts/hierarchy/#setting-data
var maxLevels = 2;
var maxNodes = 1;
var maxValue = 100;

var data = {
  name: "Root",
  children: []
};

generateLevel(data, "", 0);

series.data.setAll([data]);
series.set("selectedDataItem", series.dataItems[0]);

function generateLevel(data, name, level) {
  for (var i = 0; i < Math.ceil(maxNodes * Math.random()) + 1; i++) {
    var nodeName = name + "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[i];
    var child;
    if (level < maxLevels) {
      child = {
        name: nodeName + level
      };

      if (level > 0 && Math.random() < 0.5) {
        child.value = Math.round(Math.random() * maxValue);
      } else {
        child.children = [];
        generateLevel(child, nodeName + i, level + 1);
      }
    } else {
      child = {
        name: name + i,
        value: Math.round(Math.random() * maxValue)
      };
    }
    data.children.push(child);
  }

  level++;
  return data;
}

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

.node {
  border: 1px solid #888;
  padding: 1em;
  background: #fff;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/hierarchy.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
