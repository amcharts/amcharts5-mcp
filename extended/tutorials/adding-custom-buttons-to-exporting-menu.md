---
title: "Adding custom buttons to Exporting Menu"
source: "https://docs.amcharts.com/v5/tutorials/adding-custom-buttons-to-exporting-menu/"
scraped: "2026-12-14"
---

> This demo shows how we can push custom HTML elements into top level of exporting menu.

This demo shows how we can push custom HTML elements into top level of [exporting menu](https://docs.amcharts.com/v5/concepts/exporting/#menu).

## Code

TypeScript:

```ts
// Add export menu
let menu = am5plugins_exporting.ExportingMenu.new(root, {});
let exporting = am5plugins_exporting.Exporting.new(root, {
  menu: menu
});

// Add custom menu button
let myButton = document.createElement("a");
myButton.innerHTML = "???";
myButton.className = "am5exporting am5exporting-icon am5exporting-align-right";
myButton.style.top = "30px";
menu.getPrivate("menuElement").appendChild(myButton);

myButton.addEventListener("click", function(ev) {
  alert("Custom button clicked");
});
```

JavaScript:

```js
// Add export menu
var menu = am5plugins_exporting.ExportingMenu.new(root, {});
var exporting = am5plugins_exporting.Exporting.new(root, {
  menu: menu
});

// Add custom menu button
var myButton = document.createElement("a");
myButton.innerHTML = "???";
myButton.className = "am5exporting am5exporting-icon am5exporting-align-right";
myButton.style.top = "30px";
menu.getPrivate("menuElement").appendChild(myButton);

myButton.addEventListener("click", function(ev) {
  alert("Custom button clicked");
});
```

## Demo

Example: [Adding custom buttons to Exporting Menu](https://docs.amcharts.com/embeds/v5/adding-custom-buttons-to-exporting-menu/). Its code: get_example(path: "examples/docs-demos/adding-custom-buttons-to-exporting-menu").
