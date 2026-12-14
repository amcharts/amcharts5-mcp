---
title: "Adding a word to a WordCloud"
source: "https://docs.amcharts.com/embeds/v5/adding-a-word-to-a-wordcloud/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/adding-words-to-existing-wordcloud"]
---

A demo from the docs page "Adding words to existing WordCloud" (get_doc(path: "tutorials/adding-words-to-existing-wordcloud")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Add series
// https://docs.amcharts.com/v5/charts/word-cloud/
var series = root.container.children.push(
  am5wc.WordCloud.new(root, {
    maxCount: 100,
    minWordLength: 2,
    maxFontSize: am5.percent(35),
    text: "One Two Two Three Three Three Four Four Four Four"
  })
);

// Configure labels
series.labels.template.setAll({
  paddingTop: 5,
  paddingBottom: 5,
  paddingLeft: 5,
  paddingRight: 5,
  fontFamily: "Courier New"
});

var button = root.container.children.push(
  am5.Button.new(root, {
    label: am5.Label.new(root, {
      text: "Add a word"
    })
  })
);

button.events.on("click", function () {
  series.data.push({ category: "Five", value: 5 });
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
- https://cdn.amcharts.com/lib/5/wc.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
