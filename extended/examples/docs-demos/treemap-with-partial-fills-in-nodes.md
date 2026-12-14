---
title: "Treemap with partial fills in nodes"
source: "https://docs.amcharts.com/embeds/v5/treemap-with-partial-fills-in-nodes/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/treemap-with-partial-fills-in-nodes"]
---

A demo from the docs page "Treemap with partial fills in nodes" (get_doc(path: "tutorials/treemap-with-partial-fills-in-nodes")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
  am5hierarchy.Treemap.new(root, {
    singleBranchOnly: false,
    downDepth: 1,
    upDepth: -1,
    initialDepth: 2,
    valueField: "value",
    categoryField: "name",
    childDataField: "children",
    nodePaddingOuter: 0,
    nodePaddingInner: 0
  })
);

series.rectangles.template.setAll({
  strokeWidth: 2
});

series.bullets.push(function (root, series, dataItem) {
  var picture = am5.Rectangle.new(root, {
    fill: am5.color(0x000000),
    centerX: am5.p50,
    centerY: am5.p100,
    width: am5.percent(100),
    height: am5.percent(0)
  });

  picture.adapters.add("y", function () {
    return am5.p100;
  });

  picture.adapters.add("height", function (height, target) {
    return target.dataItem.dataContext.fillHeight || am5.p0;
  });

  picture.states.lookup("default").setAll({
    opacity: 0.15
  });

  return am5.Bullet.new(root, {
    sprite: picture
  });
});

// Generate and set data
// https://docs.amcharts.com/v5/charts/hierarchy/#setting-data
var maxLevels = 2;
var maxNodes = 10;
var maxValue = 100;

var data = {
  name: "Root",
  children: [
    {
      name: "First",
      children: [
        {
          name: "A1",
          value: 100,
          fillHeight: am5.percent(65)
        },

        {
          name: "A2",
          value: 60,
          fillHeight: am5.percent(35)
        },

        {
          name: "A3",
          value: 30,
          fillHeight: am5.percent(80)
        }
      ]
    },

    {
      name: "Second",
      children: [
        {
          name: "B1",
          value: 135,
          fillHeight: am5.percent(25)
        },

        {
          name: "B2",
          value: 98,
          fillHeight: am5.percent(10)
        },

        {
          name: "B3",
          value: 56,
          fillHeight: am5.percent(60)
        }
      ]
    },

    {
      name: "Third",
      children: [
        {
          name: "C1",
          value: 335,
          fillHeight: am5.percent(26)
        },

        {
          name: "C2",
          value: 148,
          fillHeight: am5.percent(62)
        },

        {
          name: "C3",
          value: 126,
          fillHeight: am5.percent(35)
        },

        {
          name: "C4",
          value: 26,
          fillHeight: am5.percent(30)
        }
      ]
    },

    {
      name: "Fourth",
      children: [
        {
          name: "D1",
          value: 415,
          fillHeight: am5.percent(80)
        },

        {
          name: "D2",
          value: 148,
          fillHeight: am5.percent(50)
        },

        {
          name: "D3",
          value: 89,
          fillHeight: am5.percent(39)
        },

        {
          name: "D4",
          value: 64,
          fillHeight: am5.percent(40)
        },

        {
          name: "D5",
          value: 16,
          fillHeight: am5.percent(49)
        }
      ]
    },

    {
      name: "Fifth",
      children: [
        {
          name: "E1",
          value: 687,
          fillHeight: am5.percent(52)
        },

        {
          name: "E2",
          value: 148,
          fillHeight: am5.percent(10)
        }
      ]
    }
  ]
};

series.data.setAll([data]);
series.set("selectedDataItem", series.dataItems[0]);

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
- https://cdn.amcharts.com/lib/5/hierarchy.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
