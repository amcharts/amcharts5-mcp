---
title: "Force-Directed Tree with directional labels on links"
source: "https://docs.amcharts.com/embeds/v5/force-directed-tree-with-directional-labels-on-links/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/force-directed-tree-with-directional-labels-on-links"]
---

A demo from the docs page "Force-Directed Tree with directional labels on links" (get_doc(path: "tutorials/force-directed-tree-with-directional-labels-on-links")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

const singlePointCode = [
  {
    exchangeName: "CL6",
    pointCode: 4590,
    links: ["CH6", "CB6"],
    value: 20
  },

  {
    exchangeName: "CH6",
    pointCode: 5890,
    links: ["CB6"],
    value: 20
  },

  {
    exchangeName: "CB6",
    pointCode: 4591,
    links: [],
    value: 20
  }
];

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
    topDepth: 1,
    downDepth: 1,
    initialDepth: 1,
    manyBodyStrength: -80,
    centerStrength: 1.3,
    nodePadding: 45,
    categoryField: "exchangeName",
    childDataField: "children",
    idField: "exchangeName",
    linkWithField: "links",
    minRadius: 50,
    maxRadius: 50,
    xField: "x",
    yField: "y"
  })
);

series.outerCircles.template.states.create("disabled", {
  fillOpacity: 0.5,
  strokeOpacity: 0,
  strokeDasharray: 0
});

series.outerCircles.template.states.create("hoverDisabled", {
  fillOpacity: 0.5,
  strokeOpacity: 0,
  strokeDasharray: 0
});

series.links.template.setAll({
  strokeWidth: 6,
  strokeOpacity: 0.3
});

// Adding Link Labels
series.linkBullets.push(function (root, source, target) {
  const sourceNode = source.get("node");
  const targetNode = target.get("node");

  const sourceData = source.dataContext;
  const targetData = target.dataContext;

  var sprite = am5.Label.new(root, {
    visible: true,
    text: `${sourceData.exchangeName} - ${targetData.exchangeName}`,
    fill: am5.color(0x000000),
    centerX: am5.p50,
    centerY: am5.p100
  });

  sprite.adapters.add("x", function (x, target) {
    var angle =
      (Math.atan2(targetNode.y() - sourceNode.y(), targetNode.x() - sourceNode.x()) * 180) /
      Math.PI;
    if (angle > 90 || angle < -90) {
      angle = angle + 180;
    }
    sprite.set("rotation", angle);
    return x;
  });

  return am5.Bullet.new(root, {
    locationX: 0.5,
    sprite: sprite
  });
});

series.data.setAll([{ children: singlePointCode }]);
```

## HTML

```html
<div id="chartdiv"></div>
```

## CSS

```css
#chartdiv {
  width: 100%;
  height: 98vh;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/hierarchy.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
