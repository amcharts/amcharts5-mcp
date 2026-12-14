---
title: "Treemap with auto-colored labels"
source: "https://docs.amcharts.com/embeds/v5/treemap-with-auto-colored-labels/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/treemap-with-auto-colored-labels"]
---

A demo from the docs page "Treemap with auto-colored labels" (get_doc(path: "tutorials/treemap-with-auto-colored-labels")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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
root.setThemes([am5themes_Animated.new(root), am5themes_Frozen.new(root)]);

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

series.labels.template.adapters.add("fill", function (fill, target) {
  if (target.dataItem) {
    return am5.Color.alternative(
      target.dataItem.get("rectangle").get("fill"),
      am5.color(0xffffff),
      am5.color(0x000000)
    );
  }
  return fill;
});

series.rectangles.template.setAll({
  strokeWidth: 2
});

// Generate and set data
// https://docs.amcharts.com/v5/charts/hierarchy/#setting-data
var data = {
  name: "Root",
  children: [
    {
      name: "First",
      children: [
        {
          name: "A1",
          value: 100
        },

        {
          name: "A2",
          value: 60
        },

        {
          name: "A3",
          value: 30
        }
      ]
    },

    {
      name: "Second",
      children: [
        {
          name: "B1",
          value: 135
        },

        {
          name: "B2",
          value: 98
        },

        {
          name: "B3",
          value: 56
        }
      ]
    },

    {
      name: "Third",
      children: [
        {
          name: "C1",
          value: 335
        },

        {
          name: "C2",
          value: 148
        },

        {
          name: "C3",
          value: 126
        },

        {
          name: "C4",
          value: 26
        }
      ]
    },

    {
      name: "Fourth",
      children: [
        {
          name: "D1",
          value: 415
        },

        {
          name: "D2",
          value: 148
        },

        {
          name: "D3",
          value: 89
        },

        {
          name: "D4",
          value: 64
        },

        {
          name: "D5",
          value: 16
        }
      ]
    },

    {
      name: "Fifth",
      children: [
        {
          name: "E1",
          value: 687
        },

        {
          name: "E2",
          value: 148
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
- https://cdn.amcharts.com/lib/5/themes/Frozen.js
