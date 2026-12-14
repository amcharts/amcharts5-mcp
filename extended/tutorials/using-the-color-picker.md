---
title: "Using the Color Picker"
source: "https://docs.amcharts.com/v5/tutorials/using-the-color-picker/"
scraped: "2026-12-14"
---

amCharts 5 comes with an optional plugin - Color Picker - which does what its name says, and can even be use as a standalone element.

## Loading

Color Picker plugin needs to be loaded in order for it to be used.

You can import those in your TypeScript / ES6 application as JavaScript modules:

```ts
import * as am5plugins_colorPicker from "@amcharts/amcharts5/plugins/colorPicker";
```

For vanilla JavaScript applications and web pages, you can use "script" version:

```html
<script src="https://cdn.amcharts.com/lib/5/plugins/colorPicker.js"></script>
```

> **More info:** For more information on installing amCharts 5 as well as loading modules refer to our "[Getting started](https://docs.amcharts.com/v5/getting-started/)" tutorial.

## Instantiating

A Color Picker is instantiated just like any other object in amCharts 5: by calling [`new()` method](https://docs.amcharts.com/v5/getting-started/#new-element-syntax) of its class, passing in [root element](https://docs.amcharts.com/v5/getting-started/#root-element) and settings object.

TypeScript:

```ts
let colorPicker = root.container.children.push(
  am5plugins_colorPicker.ColorPicker.new(root, {})
);
```

JavaScript:

```js
var colorPicker = root.container.children.push(
  am5plugins_colorPicker.ColorPicker.new(root, {})
);
```

## Using with button

The above code would add the color picker control directly to target container.

We can also use a smaller `ColorPickerButton` to invoke the color picker only when needed:

TypeScript:

```ts
let colorPickerButton = root.container.children.push(
  am5plugins_colorPicker.ColorPickerButton.new(root, {
    disableOpacity: true,
    tooltip: root.systemTooltip
  })
);

let colorPicker = root.container.children.push(
  am5plugins_colorPicker.ColorPicker.new(root, {
    visible: false
  })
);

colorPickerButton.events.on("click", function() {
  colorPicker.setAll({
    colorButton: colorPickerButton
  })
});
```

JavaScript:

```js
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

colorPickerButton.events.on("click", function() {
  colorPicker.setAll({
    colorButton: colorPickerButton
  })
});
```

## Events

We can use Color Picker's `colorchanged` event to register any changes:

TypeScript:

```ts
colorPicker.events.on("colorchanged", function() {
  console.log(colorPicker.get("color"));
});
```

JavaScript:

```js
colorPicker.events.on("colorchanged", function() {
  console.log(colorPicker.get("color"));
});
```

## Accessibility

The color picker works with a keyboard:

* Opened from the keyboard, it moves focus to the color field, and back to its button when it closes.
* ENTER in the color field applies the typed color.
* ESC closes the picker and restores the previous color. While typing a color, ESC only ends typing.

The hue and opacity sliders and the color field are named for screen readers: "Hue", "Opacity" and "Color", which can be [translated](https://docs.amcharts.com/v5/concepts/locales/creating-translations/).

> **Note:** Available since version 5.24.0.

## Example

Example: [amCharts Color picker](https://docs.amcharts.com/embeds/v5/amcharts-color-picker/). Its code: get_example(path: "examples/docs-demos/amcharts-color-picker").
