---
title: "Creating multi-content PDF export"
source: "https://docs.amcharts.com/v5/tutorials/creating-multi-content-pdf-export/"
scraped: "2026-12-14"
---

> This extensive tutorial will show how you can use pdfmake library, which is bundled with amCharts 5 plugin Exporting, to generate full page, multi-content report PDF documents.

This extensive tutorial will show how you can use [*pdfmake*](http://pdfmake.org/#/) library, which is bundled with amCharts 5 plugin [Exporting](https://docs.amcharts.com/v5/concepts/exporting/), to generate full page, multi-content report PDF documents.

## Disclaimer

Majority of this tutorial is based on using [*pdfmake*](http://pdfmake.org/#/). It's an excellent third party library enabling generating PDF documents in JavaScript. Our aim is to walk you through basics of using *pdfmake*. For advanced usage, support, and community head over to *pdfmake* page.

## The task

To start with, let's say we want to generate something like this:

![PDF report page with text, a line chart, a table, a column chart and a pie chart](https://docs.amcharts.com/v5/images/tutorials/creating-multi-content-pdf-export/chrome_2019-03-06_21-45-45-111x300.png)

Here's a live version:

Example: [Multi-content export](https://docs.amcharts.com/embeds/v5/multi-content-export/). Its code: get_example(path: "examples/docs-demos/multi-content-export").

## Building a PDF

### Preparing

Let's create a function, that will handle the exporting. It can be invoked with a press of a button, or on some other event.

TypeScript:

```ts
function savePDF() {
  // This is where the magic will be happening
}
```

JavaScript:

```js
function savePDF() {
  // This is where the magic will be happening
}
```

### Getting a pdfmake object

You already know that we will be using *pdfmake* to build our PDF.

It comes with the plugin Exporting, so we will need to import or load it first:

TypeScript:

```ts
import * as am5plugins_exporting from "@amcharts/amcharts5/plugins/exporting";
```

JavaScript:

```html
<script src="https://cdn.amcharts.com/lib/5/plugins/exporting.js"></script>
```

Then create a plugin instance:

TypeScript:

```ts
let exporting = am5plugins_exporting.Exporting.new(root, {
  menu: am5plugins_exporting.ExportingMenu.new(root, {})
});
```

JavaScript:

```js
var exporting = am5plugins_exporting.Exporting.new(root, {
  menu: am5plugins_exporting.ExportingMenu.new(root, {})
});
```

We'll grab a *pdfmake* object right out of the plugin's instance, using its `getPdfmake()` method:

TypeScript:

```ts
function savePDF() {
  exporting.getPdfmake().then(function(pdfmake) {
     // pdfmake is ready
     // ...
  });
}
```

JavaScript:

```js
function savePDF() {
  exporting.getPdfmake().then(function(pdfmake) {
     // pdfmake is ready
     // ...
  });
}
```

Since *pdfmake* is loaded dynamically on-demand, the async accessor `exporting.getPdfmake()` returns a Promise, not the object itself. This is why we are using `then()` clause, which kicks in when *pdfmake* is loaded and ready.

All of the subsequent code in this tutorial will go inside this promise handler.

> **Note:** While we will need to create an exporting object for each chart individually, we only need one `pdfmake` object, so we'll do it for the first chart only.

### Chart snapshots

Besides getting *pdfmake* object we have a few other asynchronous operations on our hands: getting snapshots of all the charts.

This is done via exporting object's `export()` method. Just like `getPdfmake()`, it returns a Promise.

Since we need all of those to create a document, let's combine all of them into a single `Promise.all` call.

TypeScript:

```ts
// Create these once, outside savePDF(): an Exporting with a `menu`
// adds another export menu to the chart each time it is created
let exporting2 = am5plugins_exporting.Exporting.new(root2, {});
let exporting3 = am5plugins_exporting.Exporting.new(root3, {});
let exporting4 = am5plugins_exporting.Exporting.new(root4, {});

function savePDF() {
  Promise.all([
    exporting.getPdfmake(),
    exporting.export("png"),
    exporting2.export("png"),
    exporting3.export("png"),
    exporting4.export("png")
  ]).then(function(res) { 
     // pdfmake and chart snapshots are ready
     // res[0] contains pdfmake instance
     // res[1] contains shapshot of chart 1
     // etc.
     let pdfMake = res[0];
  });
}
```

JavaScript:

```js
// Create these once, outside savePDF(): an Exporting with a `menu`
// adds another export menu to the chart each time it is created
var exporting2 = am5plugins_exporting.Exporting.new(root2, {});
var exporting3 = am5plugins_exporting.Exporting.new(root3, {});
var exporting4 = am5plugins_exporting.Exporting.new(root4, {});

function savePDF() {
  Promise.all([
    exporting.getPdfmake(),
    exporting.export("png"),
    exporting2.export("png"),
    exporting3.export("png"),
    exporting4.export("png")
  ]).then(function(res) { 
     // pdfmake and chart snapshots are ready
     // res[0] contains pdfmake instance
     // res[1] contains shapshot of chart 1
     // etc.
     var pdfMake = res[0];
  });
}
```

> **More info:** For more about getting chart snapshots [read here](https://docs.amcharts.com/v5/concepts/exporting/exporting-api/#data-uri). To learn about `Promise.all` check [this MDN article](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all).

### Document definition

Now that we have all of our async stuff loaded and ready, let's create a PDF document definition.

*pdfmake* uses a structured JavaScript object to describe the documents:

TypeScript:

```ts
// Create document template
let doc: any = {
  pageSize: "A4",
  pageOrientation: "portrait",
  pageMargins: [30, 30, 30, 30],
  content: []
};
```

JavaScript:

```js
// Create document template
var doc = {
  pageSize: "A4",
  pageOrientation: "portrait",
  pageMargins: [30, 30, 30, 30],
  content: []
};
```

As you may already guessed, all content that needs to go into PDF document will be included as objects into `content` array.

> **More info:** The document definition is [described in great detail](https://pdfmake.github.io/docs/document-definition-object/) in *pdfmake* documentation. Make sure you read it for much more usage tips and options.

### Headers and text

Now that we have our (blank) PDF document definition object ready, let's add some text to it.

TypeScript:

```ts
doc.content.push({
  text: "In accumsan velit in orci tempor",
  fontSize: 20,
  bold: true,
  margin: [0, 20, 0, 15]
});
doc.content.push({
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
  fontSize: 15,
  margin: [0, 0, 0, 15]
});
```

JavaScript:

```js
doc.content.push({
  text: "In accumsan velit in orci tempor",
  fontSize: 20,
  bold: true,
  margin: [0, 20, 0, 15]
});
doc.content.push({
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
  fontSize: 15,
  margin: [0, 0, 0, 15]
});
```

> **Note:** The margins in *pdfmake* `margin` definition do not start with top as in CSS, but rather from left and go clockwise: left, top, right bottom.

> **More info:** For more information and options for adding text [read here](https://pdfmake.github.io/docs/document-definition-object/styling/).

### Charts

Adding images is similar to text.

We already have snapshots of our charts in `res` array, so we can start pushing those into document `content`.

TypeScript:

```ts
doc.content.push({ image: res[1], width: 530 });
```

JavaScript:

```js
doc.content.push({ image: res[1], width: 530 });
```

`width` is important. Without it, your image might not fit into the page. The full width of the A4 page is 595.28 (Letter is 612).

Make sure you take document's margins into account when calculating allowed image width.

> **More info:** For more info about adding images [read here](https://pdfmake.github.io/docs/document-definition-object/images/).

### Tables

Now, let's add a table.

TypeScript:

```ts
doc.content.push({
  table: {
    headerRows: 1,
    widths: ["*", "*", "*", "*"],
    body: [
      [
        { text: "USA", bold: true },
        { text: "Japan", bold: true },
        { text: "France", bold: true },
        { text: "Mexico", bold: true }
      ],
      ["2500", "2500", "2200", "1200"],
      ["800", "1200", "990", "708"],
      ["2100", "2150", "900", "1260"]
    ]
  }
});
```

JavaScript:

```js
doc.content.push({
  table: {
    headerRows: 1,
    widths: ["*", "*", "*", "*"],
    body: [
      [
        { text: "USA", bold: true },
        { text: "Japan", bold: true },
        { text: "France", bold: true },
        { text: "Mexico", bold: true }
      ],
      ["2500", "2500", "2200", "1200"],
      ["800", "1200", "990", "708"],
      ["2100", "2150", "900", "1260"]
    ]
  }
});
```

> **More info:** [This page](https://pdfmake.github.io/docs/document-definition-object/tables/) in *pdfmake* documentation has more details about adding and formatting tables.

### Columns

Next up: two charts set side by side.

For that we'll need to utilize content columns.

TypeScript:

```ts
doc.content.push({
  columns: [
    { image: res[2], width: 250 },
    { image: res[3], width: 250 }
  ],
  columnGap: 30
});
```

JavaScript:

```js
doc.content.push({
  columns: [
    { image: res[2], width: 250 },
    { image: res[3], width: 250 }
  ],
  columnGap: 30
});
```

Columns work like mini-`content`: you just add regular content definition objects, except they will be laid out horizontally next to each other.

We can add any content to columns, mix and match them, like for example image and text:

TypeScript:

```ts
doc.content.push({
  columns: [
    { image: res[4], width: 150 },
    {
      stack: [
        {
          text: "Maecenas congue leo vel tortor faucibus, non semper odio viverra...",
          fontSize: 15,
          margin: [0, 0, 0, 15]
        },
        {
          text: "Fusce sed quam pharetra, ornare ligula id, maximus risus...",
          fontSize: 15,
          margin: [0, 0, 0, 15]
        }
      ],
      width: "*"
    }
  ],
  columnGap: 30
});
```

JavaScript:

```js
doc.content.push({
  columns: [
    { image: res[4], width: 150 },
    {
      stack: [
        {
          text: "Maecenas congue leo vel tortor faucibus, non semper odio viverra...",
          fontSize: 15,
          margin: [0, 0, 0, 15]
        },
        {
          text: "Fusce sed quam pharetra, ornare ligula id, maximus risus...",
          fontSize: 15,
          margin: [0, 0, 0, 15]
        }
      ],
      width: "*"
    }
  ],
  columnGap: 30
});
```

> **More info:** As usual, more details and options in *pdfmake* docs: [columns](https://pdfmake.github.io/docs/document-definition-object/columns/) and [stacks of paragraphs](https://pdfmake.github.io/docs/document-definition-object/stack/).

### Download & print

That's it. We're done configuring our document. Let's trigger download.

*pdfmake* has that included:

TypeScript:

```ts
pdfMake.createPdf(doc).download("report.pdf");
```

JavaScript:

```js
pdfMake.createPdf(doc).download("report.pdf");
```

Or if we'd like to print it:

TypeScript:

```ts
pdfMake.createPdf(doc).print();
```

JavaScript:

```js
pdfMake.createPdf(doc).print();
```

> **More info:** For more options about how to handle final PDF document read [this page](https://pdfmake.github.io/docs/getting-started/client-side/methods/) of *pdfmake* documentation.

## Full example

Example: [Multi-content export](https://docs.amcharts.com/embeds/v5/multi-content-export-2/). Its code: get_example(path: "examples/docs-demos/multi-content-export-2").

## Alternative example

The following example uses `am5.registry.rootElements` global variable to automatically export all charts on page into a PDF:

Example: [Exporting all charts on page to PDF](https://docs.amcharts.com/embeds/v5/exporting-all-charts-on-page-to-pdf/). Its code: get_example(path: "examples/docs-demos/exporting-all-charts-on-page-to-pdf").

## Note about pdfmake

The Exporting plugin bundles pdfmake 0.3. Its document methods (`download()`, `print()`, `open()`, `getBuffer()`, `getBase64()`, `getBlob()`, `getDataUrl()`) take no callback and return promises. Custom fonts are registered before `createPdf()`, with `pdfmake.addVirtualFileSystem(vfs)` and `pdfmake.addFonts(fonts)`.
