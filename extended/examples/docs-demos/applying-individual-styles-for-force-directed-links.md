---
title: "Applying individual styles for Force-directed links"
source: "https://docs.amcharts.com/embeds/v5/applying-individual-styles-for-force-directed-links/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/applying-individual-styles-for-force-directed-links"]
---

A demo from the docs page "Applying individual styles for Force-directed links" (get_doc(path: "tutorials/applying-individual-styles-for-force-directed-links")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Create root and chart
var root = am5.Root.new("chartdiv");

root.setThemes([am5themes_Animated.new(root)]);

var container = root.container.children.push(
  am5.Container.new(root, {
    width: am5.percent(100),
    height: am5.percent(100),
    layout: root.verticalLayout
  })
);

var series = container.children.push(
  am5hierarchy.ForceDirected.new(root, {
    downDepth: 1,
    initialDepth: 1,
    topDepth: 0,
    valueField: "value",
    categoryField: "name",
    childDataField: "children",
    xField: "x",
    yField: "y",
    minRadius: 30,
    manyBodyStrength: -40
  })
);

series.links.template.adapters.add("strokeWidth", function (width, target) {
  var dataItem = target.get("target");
  return dataItem.dataContext.strokeWidth ? dataItem.dataContext.strokeWidth : width;
});

series.links.template.adapters.add("strokeOpacity", function (width, target) {
  var dataItem = target.get("target");
  return dataItem.dataContext.strokeOpacity ? dataItem.dataContext.strokeOpacity : width;
});

series.links.template.adapters.add("stroke", function (width, target) {
  var dataItem = target.get("target");
  return dataItem.dataContext.stroke ? dataItem.dataContext.stroke : width;
});

series.data.setAll([
  {
    name: "Browsers",
    x: am5.percent(50),
    y: am5.percent(50),
    children: [
      {
        name: "Chrome",
        value: 1,
        strokeWidth: 5,
        strokeOpacity: 0.5,
        stroke: am5.color(0xff0000)
      },
      {
        name: "Firefox",
        value: 1
      },
      {
        name: "IE",
        value: 1,
        strokeWidth: 5
      },
      {
        name: "Safari",
        value: 1
      },
      {
        name: "Opera",
        value: 1,
        strokeWidth: 2,
        stroke: am5.color(0x00ff00)
      }
    ]
  }
]);

series.set("selectedDataItem", series.dataItems[0]);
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
- https://cdn.amcharts.com/lib/5/hierarchy.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
