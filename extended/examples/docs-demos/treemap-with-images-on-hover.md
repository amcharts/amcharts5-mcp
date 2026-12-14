---
title: "Treemap with images on hover"
source: "https://docs.amcharts.com/embeds/v5/treemap-with-images-on-hover/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/a-treemap-with-images-on-hover"]
---

A demo from the docs page "A Treemap with images on hover" (get_doc(path: "tutorials/a-treemap-with-images-on-hover")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// create container for the image
var imageContainer = container.children.push(
  am5.Container.new(root, {
    maskContent: true,
    position: "absolute",
    isMeasured: true,
    background: am5.Rectangle.new(root, {}),
    layer: 30
  })
);

// create image
var image = imageContainer.children.push(am5.Picture.new(root, {}));

// when hovered adjust size and set src for the image (it's in data)
series.nodes.template.events.on("pointerover", function (event) {
  var node = event.target;
  imageContainer.setAll({
    x: node.x() + 1,
    y: node.y() + 1,
    width: node.width() - 2,
    height: node.height() - 2
  });

  var dataItem = node.dataItem;
  if (dataItem) {
    var dataContext = dataItem.dataContext;
    var maxSize = Math.max(node.width(), node.height());

    image.setAll({
      src: dataContext.src,
      width: maxSize
    });

    // if you want the image to be scaled without keeping proportions, set both width and height
    /*
    image.setAll({
      src:dataContext.src,
      width:node.width(),
      height:node.height()
    });
    */

    imageContainer.appear();
  }
});

series.nodes.template.events.on("pointerout", function (event) {
  imageContainer.hide(0);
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
      src: "https://docs.amcharts.com/assets/dog.jpg",
      value: 100
    },

    {
      name: "Second",
      src: "https://docs.amcharts.com/assets/dog.jpg",
      value: 50
    },

    {
      name: "Third",
      src: "https://docs.amcharts.com/assets/dog.jpg",
      value: 40
    },

    {
      name: "Fourth",
      src: "https://docs.amcharts.com/assets/dog.jpg",
      value: 10
    },

    {
      name: "Fifth",
      src: "https://docs.amcharts.com/assets/dog.jpg",
      value: 10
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
