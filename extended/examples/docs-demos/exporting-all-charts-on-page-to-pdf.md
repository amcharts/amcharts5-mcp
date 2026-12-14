---
title: "Exporting all charts on page to PDF"
source: "https://docs.amcharts.com/embeds/v5/exporting-all-charts-on-page-to-pdf/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/creating-multi-content-pdf-export"]
---

A demo from the docs page "Creating multi-content PDF export" (get_doc(path: "tutorials/creating-multi-content-pdf-export")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

function createChart(div) {
  // Create root and chart
  var root = am5.Root.new(div);

  root.setThemes([am5themes_Animated.new(root)]);

  var chart = root.container.children.push(
    am5percent.PieChart.new(root, {
      layout: root.verticalLayout
    })
  );

  // Define data
  var data = [
    {
      country: "France",
      sales: 100000
    },
    {
      country: "Spain",
      sales: 160000
    },
    {
      country: "United Kingdom",
      sales: 80000
    }
  ];

  // Create series
  var series = chart.series.push(
    am5percent.PieSeries.new(root, {
      name: "Series",
      valueField: "sales",
      categoryField: "country"
    })
  );

  series.labels.template.set("forceHidden", true);
  series.ticks.template.set("forceHidden", true);
  series.data.setAll(data);
}

createChart("chart1");
createChart("chart2");
createChart("chart3");

function exportCharts() {
  var exports = [];
  var promises = [];
  am5.array.each(am5.registry.rootElements, function (root, index) {
    var exporting = am5plugins_exporting.Exporting.new(root, {});

    exports.push(exporting);
    if (index == 0) {
      promises.push(exporting.getPdfmake());
    }
    promises.push(exporting.export("png"));
  });

  Promise.all(promises).then(function (res) {
    // pdfmake and chart snapshots are ready
    // res[0] contains pdfmake instance
    // res[1] contains shapshot of chart 1
    // etc.
    var pdfMake = res[0];

    // Create document template
    var doc = {
      pageSize: "A4",
      pageOrientation: "portrait",
      pageMargins: [30, 30, 30, 30],
      content: []
    };

    // Add all charts
    for (var i = 1; i < res.length; i++) {
      doc.content.push({
        image: res[i],
        width: 200
      });
    }

    // Trigger a PDF download
    pdfMake.createPdf(doc).download("report.pdf");
  });
}
```

## HTML

```html
<div id="chart1" class="chart"></div>
<div id="chart2" class="chart"></div>
<div id="chart3" class="chart"></div>
<input type="button" value="export" onclick="exportCharts()" />
```

## CSS

```css
.chart {
  width: 200px;
  height: 200px;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/percent.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
- https://cdn.amcharts.com/lib/5/plugins/exporting.js
