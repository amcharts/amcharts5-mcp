---
title: "WordCloud with hover effects on words"
source: "https://docs.amcharts.com/v5/tutorials/wordcloud-with-hover-effects-on-words/"
scraped: "2026-12-14"
---

> This demo shows how we can add background color to the WordCloud labels, as well as change their appearance on hover.

This demo shows how we can add background color to the [WordCloud](https://docs.amcharts.com/v5/charts/word-cloud/) labels, as well as change their appearance on hover.

## Code

TypeScript:

```ts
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

series.labels.template.setup = function(target) {
  const bg = target.set("background", am5.RoundedRectangle.new(root, {
    fill: am5.color(0x000000)
  }));
  
  bg.states.create("hover", {
    fill: am5.color(0xff621f)
  });
}

series.labels.template.states.create("hover", {
  fill: am5.color(0xffffff)
});
```

JavaScript:

```js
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

series.labels.template.setup = function(target) {
  var bg = target.set("background", am5.RoundedRectangle.new(root, {
    fill: am5.color(0x000000)
  }));
  
  bg.states.create("hover", {
    fill: am5.color(0xff621f)
  });
}

series.labels.template.states.create("hover", {
  fill: am5.color(0xffffff)
});
```

Note the `setStateOnChildren: true` and `interactive: true` in label configuration.

The former ensures that ["hover" state](https://docs.amcharts.com/v5/concepts/settings/states/) is triggered on all label children, including background, when it is hovered.

The latter makes label "interactive". Otherwise the hover state would not be triggered.

## Demo

Example: [WordCloud with hover effects on words](https://docs.amcharts.com/embeds/v5/wordcloud-with-hover-effects-on-words/). Its code: get_example(path: "examples/docs-demos/wordcloud-with-hover-effects-on-words").
