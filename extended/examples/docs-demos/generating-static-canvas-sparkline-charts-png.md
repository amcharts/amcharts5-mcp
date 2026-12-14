---
title: "Generating static canvas sparkline charts (PNG)"
source: "https://docs.amcharts.com/embeds/v5/generating-static-canvas-sparkline-charts-png/"
category: "docs-demos"
scraped: "2026-12-14"
docsPages: ["tutorials/generating-static-chart-snapshots"]
---

A demo from the docs page "Generating static chart snapshots" (get_doc(path: "tutorials/generating-static-chart-snapshots")). It shows one setting in isolation: for a chart you build, start the themes with `Animated` and `ResponsiveMax`.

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

// Create
var tickers = [
  "AAPL",
  "ADBE",
  "ADSK",
  "AMD",
  "AMZN",
  "ATVI",
  "CRM",
  "CSCO",
  "COIN",
  "DELL",
  "DOCU",
  "EA",
  "EBAY",
  "FB",
  "GOOG",
  "HOOD",
  "IBM",
  "INTC",
  "MSFT",
  "NET",
  "NFLX",
  "NVDA",
  "ORCL",
  "PLTR",
  "PYPL",
  "ROKU",
  "SAP",
  "SHOP",
  "SNAP",
  "SONY",
  "STX",
  "T",
  "TSLA",
  "TSM",
  "TWTR",
  "U",
  "UBER",
  "VMW",
  "WDC",
  "ZM"
];

// Define settings
var positive = am5.color(0x50b300);
var negative = am5.color(0xb30000);

// Get table body
var tbody = document.querySelector("#tickers tbody");

// Generate rows
for (var i = 0; i < tickers.length; i++) {
  // Get ticker and its data
  var ticker = tickers[i];
  var data = generateData(20);
  var change = Math.round((data[data.length - 1].value / (data[0].value || 1) - 1) * 1000) / 10;
  var color = change < 0 ? negative : positive;

  // Generate charts
  Promise.all([
    new Promise(function (resolve) {
      resolve({ ticker, change, color });
    }),
    getChartImage(100, 20, createValueChart, data),
    getChartImage(100, 20, createVolumeChart, data)
  ]).then(function (info) {
    // Create table entries
    var tr = document.createElement("tr");
    tbody.appendChild(tr);

    // Add text info
    var td1 = document.createElement("td");
    td1.innerHTML = info[0].ticker;
    tr.appendChild(td1);

    var td2 = document.createElement("td");
    td2.innerHTML = info[0].change + "%";
    td2.style.color = info[0].color.toCSSHex();
    tr.appendChild(td2);

    // Add charts
    var td3 = document.createElement("td");
    td3.appendChild(info[1]);
    tr.appendChild(td3);

    var td4 = document.createElement("td");
    td4.appendChild(info[2]);
    tr.appendChild(td4);
  });
}

// Generate random data
function generateData(count) {
  var date = new Date();
  date.setHours(0, 0, 0, 0);
  var value = Math.ceil(Math.random() * 100);
  var volume = Math.ceil(Math.random() * 10000);

  var data = [];
  for (var i = 0; i < count; ++i) {
    value = Math.ceil(Math.random() * 6 - 3 + value);
    volume = Math.ceil(Math.random() * 1000 - 500 + volume);
    if (volume < 0) {
      volume = 0;
    }
    am5.time.add(date, "day", 1);
    data.push({
      date: date.getTime(),
      value: value,
      volume: volume
    });
  }
  return data;
}

/**
 * Function that:
 * * Gets chart snapshot from Root elemnt
 * * Disposes the Root element
 */
function getChartImage(width, height, chartFunc, data) {
  // Create promise
  const promise = new Promise(function (resolve, reject) {
    // Create temporary container for chart
    var div = document.createElement("div");
    div.style.width = width + "px";
    div.style.height = height + "px";
    div.style.position = "absolute";
    div.style.top = "-1000px";
    document.body.appendChild(div);

    // Generate chart
    var root = chartFunc.call(this, div, data);

    var timeout;
    root.events.on("frameended", function () {
      if (timeout) {
        clearTimeout(timeout);
      }
      timeout = setTimeout(function () {
        // Export chart
        var exporting = am5plugins_exporting.Exporting.new(root, {
          backgroundOpacity: 0
        });

        exporting.exportImage("png", {}).then(function (datauri) {
          var img = document.createElement("img");
          img.src = datauri;
          img.style.position = "relative";
          img.style.top = "";
          img.style.width = width + "px";
          img.style.height = height + "px";

          // Remove container and chart
          root.dispose();
          document.body.removeChild(div);

          resolve(img);
        });
      }, 100);
    });
  });

  return promise;
}

/**
 * Chart functions
 */
function createValueChart(div, data) {
  // Determine color
  var change = Math.round((data[data.length - 1].value / data[0].value - 1) * 1000) / 10;
  var color = change < 0 ? negative : positive;

  // Create temporary container
  var root = am5.Root.new(div);

  root.setThemes([am5themes_Micro.new(root)]);

  var chart = root.container.children.push(
    am5xy.XYChart.new(root, {
      panX: false,
      panY: false,
      wheelX: "none",
      wheelY: "none"
    })
  );

  chart.plotContainer.set("wheelable", false);
  chart.zoomOutButton.set("forceHidden", true);

  var xAxis = chart.xAxes.push(
    am5xy.DateAxis.new(root, {
      maxDeviation: 0,
      baseInterval: { timeUnit: "day", count: 1 },
      renderer: am5xy.AxisRendererX.new(root, {})
    })
  );

  var yAxis = chart.yAxes.push(
    am5xy.ValueAxis.new(root, {
      strictMinMax: true,
      extraMax: 0.02,
      extraMin: 0.02,
      renderer: am5xy.AxisRendererY.new(root, {})
    })
  );

  var series = chart.series.push(
    am5xy.LineSeries.new(root, {
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: "value",
      valueXField: "date",
      stroke: color
    })
  );

  series.strokes.template.setAll({
    strokeWidth: 2
  });

  series.data.setAll(data);

  return root;
}

function createVolumeChart(div, data) {
  var root = am5.Root.new(div);

  root.setThemes([am5themes_Micro.new(root)]);

  var chart = root.container.children.push(
    am5xy.XYChart.new(root, {
      panX: false,
      panY: false,
      wheelX: "none",
      wheelY: "none"
    })
  );

  chart.plotContainer.set("wheelable", false);
  chart.zoomOutButton.set("forceHidden", true);

  var xAxis = chart.xAxes.push(
    am5xy.DateAxis.new(root, {
      maxDeviation: 0,
      baseInterval: { timeUnit: "day", count: 1 },
      renderer: am5xy.AxisRendererX.new(root, {})
    })
  );

  var yAxis = chart.yAxes.push(
    am5xy.ValueAxis.new(root, {
      renderer: am5xy.AxisRendererY.new(root, {})
    })
  );

  var series = chart.series.push(
    am5xy.ColumnSeries.new(root, {
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: "volume",
      valueXField: "date",
      fill: am5.color(0x999999)
    })
  );

  series.data.setAll(data);
  return root;
}
```

## HTML

```html
<link
  href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
  rel="stylesheet"
  integrity="sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN"
  crossorigin="anonymous"
/>

<table id="tickers" class="table table-striped table-hover table-sm">
  <thead>
    <tr>
      <th>Ticker</th>
      <th>Change</th>
      <th>Value</th>
      <th>Volume</th>
    </tr>
  </thead>
  <tbody class="table-group-divider"></tbody>
</table>
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/xy.js
- https://cdn.amcharts.com/lib/5/themes/Micro.js
- https://cdn.amcharts.com/lib/5/plugins/exporting.js
