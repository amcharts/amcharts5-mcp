---
title: "WordCloud with hover effects on words"
source: "https://docs.amcharts.com/embeds/v5/wordcloud-with-hover-effects-on-words/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/wordcloud-with-hover-effects-on-words"]
---

A demo from the docs page "WordCloud with hover effects on words" (get_doc(path: "tutorials/wordcloud-with-hover-effects-on-words")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Add wrapper container
var container = root.container.children.push(
  am5.Container.new(root, {
    width: am5.percent(100),
    height: am5.percent(100),
    layout: root.verticalLayout
  })
);

// Add chart title
var title = container.children.push(
  am5.Label.new(root, {
    text: "Most popular languages on StackOverflow",
    fontSize: 20,
    x: am5.percent(50),
    centerX: am5.percent(50)
  })
);

// Add series
// https://docs.amcharts.com/v5/charts/word-cloud/
var series = container.children.push(
  am5wc.WordCloud.new(root, {
    categoryField: "tag",
    valueField: "weight",
    calculateAggregates: true // this is needed for heat rules to work
  })
);

// Set up heat rules
// https://docs.amcharts.com/v5/charts/word-cloud/#via-heat-rules
series.set("heatRules", [
  {
    target: series.labels.template,
    dataField: "value",
    min: am5.color(0xffd4c2),
    max: am5.color(0xff621f),
    key: "fill"
  }
]);

// Configure labels
series.labels.template.setAll({
  paddingTop: 5,
  paddingBottom: 5,
  paddingLeft: 5,
  paddingRight: 5,
  fontFamily: "Courier New",
  cursorOverStyle: "pointer",
  setStateOnChildren: true,
  interactive: true
});

series.labels.template.setup = function (target) {
  var bg = target.set(
    "background",
    am5.RoundedRectangle.new(root, {
      fill: am5.color(0x000000)
    })
  );

  bg.states.create("hover", {
    fill: am5.color(0xff621f)
  });
};

series.labels.template.states.create("hover", {
  fill: am5.color(0xffffff)
});

// Add click event on words
// https://docs.amcharts.com/v5/charts/word-cloud/#events
series.labels.template.events.on("click", function (ev) {
  const category = ev.target.dataItem.get("category");
  window.open("https://stackoverflow.com/questions/tagged/" + encodeURIComponent(category));
});

// Data from:
// https://insights.stackoverflow.com/survey/2021#section-most-popular-technologies-programming-scripting-and-markup-languages
series.data.setAll([
  { tag: "JavaScript", weight: 64.96 },
  { tag: "HTML/CSS", weight: 56.07 },
  { tag: "Python", weight: 48.24 },
  { tag: "SQL", weight: 47.08 },
  { tag: "Java", weight: 35.35 },
  { tag: "Node.js", weight: 33.91 },
  { tag: "TypeScript", weight: 30.19 },
  { tag: "C#", weight: 27.86 },
  { tag: "Bash/Shell", weight: 27.13 },
  { tag: "C++", weight: 24.31 },
  { tag: "PHP", weight: 21.98 },
  { tag: "C", weight: 21.01 },
  { tag: "PowerShell", weight: 10.75 },
  { tag: "Go", weight: 9.55 },
  { tag: "Kotlin", weight: 8.32 },
  { tag: "Rust", weight: 7.03 },
  { tag: "Ruby", weight: 6.75 },
  { tag: "Dart", weight: 6.02 },
  { tag: "Assembly", weight: 5.61 },
  { tag: "Swift", weight: 5.1 },
  { tag: "R", weight: 5.07 },
  { tag: "VBA", weight: 4.66 },
  { tag: "Matlab", weight: 4.66 },
  { tag: "Groovy", weight: 3.01 },
  { tag: "Objective-C", weight: 2.8 },
  { tag: "Scala", weight: 2.6 },
  { tag: "Perl", weight: 2.46 },
  { tag: "Haskell", weight: 2.12 },
  { tag: "Delphi", weight: 2.1 },
  { tag: "Clojure", weight: 1.88 },
  { tag: "Elixir", weight: 1.74 },
  { tag: "LISP", weight: 1.33 },
  { tag: "Julia", weight: 1.29 },
  { tag: "F#", weight: 0.97 },
  { tag: "Erlang", weight: 0.79 },
  { tag: "APL", weight: 0.65 },
  { tag: "Crystal", weight: 0.56 },
  { tag: "COBOL", weight: 0.53 }
]);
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
