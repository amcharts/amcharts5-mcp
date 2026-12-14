---
title: "Sankey Diagram"
source: "https://docs.amcharts.com/embeds/v5/sankey-diagram-3/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/images-in-sankey-nodes"]
---

A demo from the docs page "Images in Sankey nodes" (get_doc(path: "tutorials/images-in-sankey-nodes")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
    paddingRight: 50
  })
);

series.nodes.get("colors").set("step", 2);

series.nodes.labels.template.set("paddingLeft", 20);

series.nodes.bullets.push(function (root, series, dataItem) {
  return am5.Bullet.new(root, {
    locationX: 0.5,
    locationY: 0.5,
    sprite: am5.Picture.new(root, {
      width: 20,
      height: 20,
      centerX: am5.p50,
      centerY: am5.p50,
      src: dataItem.dataContext.src
    })
  });
});

series.nodes.data.setAll([
  { id: "A", src: "https://www.amcharts.com/static/flags/canada.svg" },
  { id: "B", src: "https://www.amcharts.com/static/flags/germany.svg" },
  { id: "C", src: "https://www.amcharts.com/static/flags/india.svg" },
  { id: "D", src: "https://www.amcharts.com/static/flags/china.svg" },
  { id: "E", src: "https://www.amcharts.com/static/flags/australia.svg" },
  { id: "G", src: "https://www.amcharts.com/static/flags/lithuania.svg" },
  { id: "H", src: "https://www.amcharts.com/static/flags/latvia.svg" },
  { id: "I", src: "https://www.amcharts.com/static/flags/estonia.svg" },
  { id: "J", src: "https://www.amcharts.com/static/flags/italy.svg" }
]);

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
  { from: "E", to: "H", value: 6 },
  { from: "G", to: "J", value: 5 },
  { from: "I", to: "J", value: 1 },
  { from: "H", to: "J", value: 9 }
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
- https://cdn.amcharts.com/lib/5/flow.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
