---
title: "amCharts Color picker"
source: "https://docs.amcharts.com/embeds/v5/amcharts-color-picker/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/using-the-color-picker"]
---

A demo from the docs page "Using the Color Picker" (get_doc(path: "tutorials/using-the-color-picker")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

var colorPickerButton = root.container.children.push(
  am5plugins_colorPicker.ColorPickerButton.new(root, {
    disableOpacity: true,
    tooltip: root.systemTooltip
  })
);

var colorPicker = root.container.children.push(
  am5plugins_colorPicker.ColorPicker.new(root, {
    visible: false
  })
);

colorPickerButton.events.on("click", function () {
  colorPicker.setAll({
    colorButton: colorPickerButton
  });
});

colorPicker.events.on("colorchanged", function () {
  console.log(colorPicker.get("color"));
});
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
- https://cdn.amcharts.com/lib/5/plugins/colorPicker.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
