---
title: "Stock Chart in Any Time Zone"
source: "https://www.amcharts.com/demos/stock-chart-time-zones/"
category: "stock"
scraped: "2026-12-11"
---

200,000 one-minute prices, two years of New York sessions, in the exchange's time wherever you are. Pick another time zone, and days, periods and dates follow it.

Whose day is it?: A New York session runs 9:30 to 16:00 there, which is 23:30 to 6:00 in Tokyo. Drawn in the viewer's own time, a Tokyo viewer's daily candle would join the end of one session to the start of the next. Set root.timezone to the exchange's, and every viewer sees the same chart: daily candles are trading days, and 1D, YTD and the date range count in New York time. The time zone costs next to nothing, even with hundreds of thousands of points.

Good for:
- Markets viewed from other time zones
- Intraday data grouped into days and weeks
- Dashboards that must match the exchange's reports

Think twice when:
- Crypto and other 24-hour markets: UTC may be clearer
- Plain UTC: root.utc is simpler and faster

Prompt: Create a stock chart of 200,000 one-minute prices for a made-up ticker, two years of New York trading sessions (9:30 to 16:00 on weekdays), with volume, on a gapless date axis with data grouping. Show it in New York time with root.timezone, and add a toolbar dropdown that switches the time zone (New York, the viewer's own, London, Tokyo), plus a period selector, indicators and a date range selector. Use the amCharts 5 library with its ResponsiveMax theme.

## JavaScript

```javascript
// Create root element
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/getting-started/#root-element
var root = am5.Root.new("chartdiv");

// The stock trades in New York: show its dates and times in New York time, wherever the visitor is.
// The time zone also decides where days start, so a daily candle is the exchange's trading day
// https://docs.amcharts.com/v5/getting-started/root-element/#time-zone
var exchangeTimezone = am5.Timezone.new("America/New_York");
root.timezone = exchangeTimezone;

const myTheme = am5.Theme.new(root);

myTheme.rule("Grid", ["scrollbar", "minor"]).setAll({ // no minor grid lines in the scrollbar's small chart
  visible: false
});

root.setThemes([
  am5themes_Animated.new(root),
  myTheme,
  am5themes_ResponsiveMax.new(root)
]);

// Create a stock chart
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/charts/stock/#instantiating-the-chart
var stockChart = root.container.children.push(am5stock.StockChart.new(root, {
  paddingRight: 0 // no gap at the right edge
}));

// Set global number format
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/concepts/formatters/formatting-numbers/
root.numberFormatter.set("numberFormat", "#,###.00##"); // prices: thousands separators, cents, and up to 4 decimals for small ones

// Create a main stock panel (chart)
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/charts/stock/#panels
var mainPanel = stockChart.panels.push(am5stock.StockPanel.new(root, {
  wheelY: "zoomX", // the mouse wheel zooms in on the times
  panX: true,      // a drag pans through the times...
  panY: true       // ...and up and down
}));

// Create value axis
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var valueAxis = mainPanel.yAxes.push(am5xy.ValueAxis.new(root, {
  renderer: am5xy.AxisRendererY.new(root, {
    pan: "zoom" // drag along the price axis to zoom it
  }),
  extraMin: 0.1, // adds some space for the volume bars
  tooltip: am5.Tooltip.new(root, {}), // shows the cursor's price on the axis
  preferredDecimals: [0, 2] // the labels, and the axis tooltip, show whole prices or cents: 650 or 48.50, never 48.5
}));

// a gapless date axis leaves out nights and weekends (no trading), so the sessions join up
var dateAxis = mainPanel.xAxes.push(am5xy.GaplessDateAxis.new(root, {
  baseInterval: { // one price a minute
    timeUnit: "minute",
    count: 1
  },
  groupData: true, // 200,000 minutes: zoomed out, they merge into 5-minute, hourly, daily... candles
  groupCount: 150, // at most about 150 candles on screen
  renderer: am5xy.AxisRendererX.new(root, {
    pan: "zoom",           // drag along the time axis to zoom it
    minorGridEnabled: true // fainter grid lines between the labeled times
  }),
  tooltip: am5.Tooltip.new(root, {}) // shows the cursor's time on the axis
}));

// Add series
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/charts/xy-chart/series/
var valueSeries = mainPanel.series.push(am5xy.CandlestickSeries.new(root, {
  turboMode: true,           // draws all the candles at once, much faster with many of them
  name: "AMCH",
  clustered: false,          // each candle takes its period's full width
  valueXField: "Date",
  valueYField: "Close",
  highValueYField: "High",
  lowValueYField: "Low",
  openValueYField: "Open",
  calculateAggregates: true, // also works out changes, highs and lows over the data
  xAxis: dateAxis,
  yAxis: valueAxis,
  // the legend shows the prices of the candle under the cursor...
  legendValueText: "open: [bold]{openValueY}[/] high: [bold]{highValueY}[/] low: [bold]{lowValueY}[/] close: [bold]{valueY}[/]",
  legendRangeValueText: "" // ...and nothing when the cursor is off the plot
}));

// Set main value series
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/charts/stock/#setting-main-series
stockChart.set("stockSeries", valueSeries);

// Add a stock legend
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/charts/stock/stock-legend/
var valueLegend = mainPanel.plotContainer.children.push(am5stock.StockLegend.new(root, {
  stockChart: stockChart
}));

// Create volume axis
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/charts/xy-chart/axes/
var volumeAxisRenderer = am5xy.AxisRendererY.new(root, {});

volumeAxisRenderer.labels.template.set("forceHidden", true); // no volume labels...
volumeAxisRenderer.grid.template.set("forceHidden", true);   // ...and no grid lines of its own

var volumeValueAxis = mainPanel.yAxes.push(am5xy.ValueAxis.new(root, {
  numberFormat: "#.#a", // short numbers: 3.9M rather than 3,938,600
  min: 0, // volume bars start at zero, also when zoomed in
  // the volume axis takes the bottom 20% of the panel, under the candles
  height: am5.percent(20),
  y: am5.percent(100),
  centerY: am5.percent(100),
  renderer: volumeAxisRenderer
}));

var volumeSeries = mainPanel.series.push(am5xy.ColumnSeries.new(root, {
  turboMode: true,  // draws all the columns at once
  name: "Volume",
  clustered: false, // each column takes its period's full width
  valueXField: "Date",
  valueYField: "Volume",
  xAxis: dateAxis,
  yAxis: volumeValueAxis,
  legendValueText: "[bold]{valueY.formatNumber('#,###.0a')}[/]" // the volume under the cursor, shortened
}));

volumeSeries.columns.template.setAll({
  strokeOpacity: 0, // no outline
  fillOpacity: 0.5  // half see-through
});

// color columns by stock rules
volumeSeries.columns.template.adapters.add("fill", function (fill, target) {
  var dataItem = target.dataItem;
  if (dataItem) {
    return stockChart.getVolumeColor(dataItem); // green if it closed at or above the period before, else red
  }
  return fill;
});

stockChart.set("volumeSeries", volumeSeries);
valueLegend.data.setAll([valueSeries, volumeSeries]); // one legend for both series

// Add cursor
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/charts/xy-chart/cursor/
mainPanel.set("cursor", am5xy.XYCursor.new(root, {
  yAxis: valueAxis,
  xAxis: dateAxis,
  snapToSeries: [valueSeries], // the cursor snaps to the candles
  snapToSeriesBy: "y!"
}));

// Add scrollbar
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/charts/xy-chart/scrollbars/
var scrollbar = mainPanel.set("scrollbarX", am5xy.XYChartScrollbar.new(root, {
  orientation: "horizontal",
  height: 50 // 50px tall, with a small chart of the closing prices inside
}));
// move the scrollbar out of the main panel, above all the panels
stockChart.toolsContainer.children.push(scrollbar);

// the scrollbar's small chart has its own axes and series
var sbDateAxis = scrollbar.chart.xAxes.push(am5xy.GaplessDateAxis.new(root, {
  baseInterval: { // one closing price a day: enough for a strip this small
    timeUnit: "day",
    count: 1
  },
  groupData: true, // the whole two years in about 100 points
  groupCount: 100,
  renderer: am5xy.AxisRendererX.new(root, {
    minorGridEnabled: true
  })
}));

var sbValueAxis = scrollbar.chart.yAxes.push(am5xy.ValueAxis.new(root, {
  renderer: am5xy.AxisRendererY.new(root, {})
}));

var sbSeries = scrollbar.chart.series.push(am5xy.LineSeries.new(root, {
  valueYField: "Close",
  valueXField: "Date",
  xAxis: sbDateAxis,
  yAxis: sbValueAxis
}));

sbSeries.fills.template.setAll({
  visible: true,   // a fill under the line...
  fillOpacity: 0.3 // ...30% opaque
});

// Time zone picker
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/charts/stock/toolbar/dropdown-list-control/
var timezoneControl = am5stock.DropdownListControl.new(root, {
  stockChart: stockChart,
  name: "Time zone",
  icon: am5stock.StockIcons.getIcon("Period"),
  fixedLabel: false, // the button shows the time zone picked...
  currentItem: "America/New_York", // ...New York to start with
  items: [
    { id: "America/New_York", label: "New York (exchange)" },
    { id: "local", label: "Your time zone" },
    { id: "Europe/London", label: "London" },
    { id: "Asia/Tokyo", label: "Tokyo" }
  ]
});

timezoneControl.events.on("selected", function (ev) {
  var id = ev.item.id;
  // no time zone: the visitor's own
  root.timezone = id == "local" ? undefined : (id == exchangeTimezone.name ? exchangeTimezone : am5.Timezone.new(id));
  // group the minutes again, into the new time zone's days, weeks and months...
  am5.array.each([dateAxis, sbDateAxis], function (axis) {
    axis.set("groupData", false);
    axis.set("groupData", true);
    // ...and work out the grid and labels again
    axis.markDirtyExtremes();
  });
});

// Period selector: 1D, 5D, YTD...: counted in the chart's time zone
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/charts/stock/toolbar/period-selector/
var periodSelector = am5stock.PeriodSelector.new(root, {
  stockChart: stockChart,
  periods: [
    { timeUnit: "day", count: 1, name: "1D" },
    { timeUnit: "day", count: 5, name: "5D" },
    { timeUnit: "month", count: 1, name: "1M" },
    { timeUnit: "month", count: 3, name: "3M" },
    { timeUnit: "ytd", name: "YTD" },
    { timeUnit: "year", count: 1, name: "1Y" },
    { timeUnit: "max", name: "Max" }
  ]
});

// Stock toolbar
// -------------------------------------------------------------------------------
// https://docs.amcharts.com/v5/charts/stock/toolbar/
var toolbar = am5stock.StockToolbar.new(root, {
  container: document.getElementById("chartcontrols"), // the toolbar's HTML element, above the chart
  stockChart: stockChart,
  controls: [
    timezoneControl,
    periodSelector,
    am5stock.IndicatorControl.new(root, { // add indicators such as moving averages...
      stockChart: stockChart,
      legend: valueLegend // ...listed in the panel's legend
    }),
    am5stock.DateRangeSelector.new(root, { // from and to dates, in the chart's time zone too
      stockChart: stockChart
    }),
    am5stock.SettingsControl.new(root, { // regular, percent or logarithmic price scale, and more
      stockChart: stockChart
    })
  ]
});

// Data: 200,000 one-minute prices, made up
// -------------------------------------------------------------------------------
// New York trading sessions, 9:30 to 16:00 on weekdays, two years of them. The times are moments (UTC
// timestamps): 9:30 in New York is 14:30 UTC in winter and 13:30 UTC in summer
function generateData(count) {
  var data = [];
  var days = []; // each day's close, for the scrollbar
  var price = 100;
  var day = new Date(Date.UTC(2024, 11, 2)); // a Monday
  while (data.length < count) {
    var weekday = day.getUTCDay();
    if (weekday > 0 && weekday < 6) { // Monday to Friday
      var noon = new Date(day.getTime() + 12 * 3600000);
      // offsetUTC: minutes behind UTC on that day (300 in winter, 240 in summer)
      var sessionStart = day.getTime() + (9.5 * 60 + exchangeTimezone.offsetUTC(noon)) * 60000;
      for (var minute = 0; minute < 390 && data.length < count; minute++) {
        var open = price;
        price = Math.max(1, price * (1 + (Math.random() - 0.49997) * 0.002)); // a random walk, drifting slightly upward
        var close = price;
        // busier near the open and the close
        var busy = 1 + 3 * Math.pow((minute - 195) / 195, 4);
        data.push({
          Date: sessionStart + minute * 60000,
          Open: open,
          High: Math.max(open, close) * (1 + Math.random() * 0.0005),
          Low: Math.min(open, close) * (1 - Math.random() * 0.0005),
          Close: close,
          Volume: Math.round(busy * (5000 + Math.random() * 15000))
        });
      }
      days.push({ Date: sessionStart, Close: price });
    }
    day.setUTCDate(day.getUTCDate() + 1);
  }
  return { minutes: data, days: days };
}

var generated = generateData(200000);
var data = generated.minutes;

// set data to all series
valueSeries.data.setAll(data);
volumeSeries.data.setAll(data);
sbSeries.data.setAll(generated.days); // the scrollbar needs no minutes

// open on the last month, in daily candles: the exchange's trading days
valueSeries.events.once("datavalidated", function () {
  periodSelector.selectPeriod({ timeUnit: "month", count: 1 });
  // the button shows "Time zone" until the toolbar is drawn: put New York back on it
  timezoneControl.setItem(timezoneControl.getItemById("America/New_York"));
});

// Accessibility: keyboard and screen reader support
// https://docs.amcharts.com/v5/concepts/accessibility/
stockChart.setAll({
  focusable: true, // Tab reaches the chart, and a screen reader names it
  ariaLabel: "Stock chart of two years of a sample stock, AMCH, from 200,000 one-minute prices, shown in New York time, the exchange's, with each period's volume. The chart has too many candles to step through with the keyboard. The toolbar above the chart picks the time zone, the period and the dates, and adds indicators"
});
// no focusable points on the candles: there are far too many
// the legend, with its settings and close buttons: after the candles
valueLegend.itemContainers.template.set("tabindexOrder", 10); // the chart's parts are focused from low to high (0 if not set)
valueLegend.settingsButtons.template.set("tabindexOrder", 10);
valueLegend.closeButtons.template.set("tabindexOrder", 10);
```

## HTML

```html
<div id="chartcontrols"></div>
<div id="chartdiv"></div>
```

## CSS

```css
#chartcontrols {
  height: auto;
  padding: 5px 5px 0 16px;
  max-width: 100%;
}

/* a chart 400px wide or narrower, as on a phone: ResponsiveMax gives it less padding, so the toolbar moves left with
   it, to line up with the plot, and may use the full width. It is the chart's width that counts, so this is a
   container query: the element around the toolbar and the chart needs container-type: inline-size */
@container (max-width: 400px) {
  #chartcontrols {
    padding-left: 4px;
    padding-right: 0;
  }
}

#chartdiv {
  width: 100%;
  height: 600px;
  max-width: 100%;
  font-size: 0.875rem;
}

/* the time zone list: each name on one line, however narrow the button above it */
#chartcontrols .am5stock-control-DropdownListControl .am5stock-list-item {
  white-space: nowrap;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/xy.js
- https://cdn.amcharts.com/lib/5/stock.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
- https://cdn.amcharts.com/lib/5/themes/ResponsiveMax.js
