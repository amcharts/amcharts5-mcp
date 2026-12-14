---
title: "Adding words to existing WordCloud"
source: "https://docs.amcharts.com/v5/tutorials/adding-words-to-existing-wordcloud/"
scraped: "2026-12-14"
---

This demo shows how we can push additional words into existing WordCloud.

## Code

All we need to do is to push a data object into WordCloud series data:

TypeScript:

```ts
series.data.push({ category: "Five", value: 5 });
```

JavaScript:

```js
series.data.push({ category: "Five", value: 5 });
```

## Demo

Example: [Adding a word to a WordCloud](https://docs.amcharts.com/embeds/v5/adding-a-word-to-a-wordcloud/). Its code: get_example(path: "examples/docs-demos/adding-a-word-to-a-wordcloud").
