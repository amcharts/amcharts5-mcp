---
title: "Date range selector"
source: "https://docs.amcharts.com/v5/charts/stock/toolbar/date-range-selector/"
scraped: "2026-12-07"
---

Date range selector control allows picking out start and end dates for the chart zoom to. It can either use interactive calendar widget or date input fields.

> **Note:** Since 5.25.1, date range selector no longer uses the Flatpickr library: amCharts draws the calendars itself. CSS and code written for earlier versions keep working. See "[Upgrading from earlier versions](#upgrading-from-earlier-versions)".

## Adding

Like any other control, it should be instantiated using `new()` syntax, and pushed into toolbar's `controls` list:

TypeScript:

```ts
let toolbar = am5stock.StockToolbar.new(root, {
  container: document.getElementById("chartcontrols"),
  stockChart: stockChart,
  controls: [
    am5stock.DateRangeSelector.new(root, {
      stockChart: stockChart
    })
  ]
});
```

JavaScript:

```js
var toolbar = am5stock.StockToolbar.new(root, {
  container: document.getElementById("chartcontrols"),
  stockChart: stockChart,
  controls: [
    am5stock.DateRangeSelector.new(root, {
      stockChart: stockChart
    })
  ]
});
```

Example: [Stock chart with date/period selector](https://docs.amcharts.com/embeds/v5/stock-chart-with-dateperiod-selector/). Its code: get_example(path: "examples/docs-demos/stock-chart-with-dateperiod-selector").

## Date format

Date range selector will automatically use [global date format](https://docs.amcharts.com/v5/concepts/formatters/formatting-dates/#global-date-format) specified in the root element's date formatter.

The format will be used both to format dates displayed in the input fields, as well as parse user-typed dates.

Should we need to, we can override it using control's `dateFormat` setting:

TypeScript:

```ts
let toolbar = am5stock.StockToolbar.new(root, {
  container: document.getElementById("chartcontrols"),
  stockChart: stockChart,
  controls: [
    am5stock.DateRangeSelector.new(root, {
      stockChart: stockChart,
      dateFormat: "yyyy-MM-dd"
    })
  ]
});
```

JavaScript:

```js
var toolbar = am5stock.StockToolbar.new(root, {
  container: document.getElementById("chartcontrols"),
  stockChart: stockChart,
  controls: [
    am5stock.DateRangeSelector.new(root, {
      stockChart: stockChart,
      dateFormat: "yyyy-MM-dd"
    })
  ]
});
```

Please refer to "[Formatting dates](https://docs.amcharts.com/v5/concepts/formatters/formatting-dates/#format-codes)" for syntax reference.

## Restricting date range

By default, the range selector will allow selecting dates within actual scope of data on the chart.

We can use its settings `minDate` and `maxDate` to change that behavior.

Both settings can accept either `Date` object, `"auto"` (default), or `null`.

`Date` object means specific date. Setting it to on `minDate` for example will allow selecting dates only on or after that timestamp.

`"auto"` (default) means actual start or end of data.

`null` - no restrictions.

TypeScript:

```ts
let toolbar = am5stock.StockToolbar.new(root, {
  container: document.getElementById("chartcontrols"),
  stockChart: stockChart,
  controls: [
    am5stock.DateRangeSelector.new(root, {
      stockChart: stockChart,
      minDate: new Date(2023, 2, 1),
      maxDate: null
    })
  ]
});
```

JavaScript:

```js
var toolbar = am5stock.StockToolbar.new(root, {
  container: document.getElementById("chartcontrols"),
  stockChart: stockChart,
  controls: [
    am5stock.DateRangeSelector.new(root, {
      stockChart: stockChart,
      minDate: new Date(2023, 2, 1),
      maxDate: null
    })
  ]
});
```

## Typing and disabled days

By default, users can type dates into the fields, or pick them in the calendars. Set `allowInput: false` to make the fields read-only, so dates can only be picked in the calendars.

`disableWeekDays` lists days of the week that can't be picked: `0` is Sunday, `1` Monday, and so on.

TypeScript:

```ts
let toolbar = am5stock.StockToolbar.new(root, {
  container: document.getElementById("chartcontrols"),
  stockChart: stockChart,
  controls: [
    am5stock.DateRangeSelector.new(root, {
      stockChart: stockChart,
      allowInput: false,
      disableWeekDays: [0, 6]
    })
  ]
});
```

JavaScript:

```js
var toolbar = am5stock.StockToolbar.new(root, {
  container: document.getElementById("chartcontrols"),
  stockChart: stockChart,
  controls: [
    am5stock.DateRangeSelector.new(root, {
      stockChart: stockChart,
      allowInput: false,
      disableWeekDays: [0, 6]
    })
  ]
});
```

## Keyboard and screen readers

`Tab` goes through the "From" field, its month and year, its days, then the same for "To", then the Apply and Cancel buttons. The days are a single `Tab` stop:

* The arrow keys move a day or a week.
* `Home` and `End` go to the start and end of the week.
* `Page Up` and `Page Down` go a month back or forward; with `Shift`, a year.
* `Enter` or `Space` picks the day.

Days that can't be picked are skipped. With `allowInput: false`, the arrow keys in a field move into its days.

Screen readers read each day as a button with its full date, e.g. "June 12, 2024", and say whether it is picked, today, or unavailable.

## Styling

The calendars come with CSS of their own, in the chart's [interface colors](https://docs.amcharts.com/v5/concepts/colors-gradients-and-patterns/#interface-colors). Set `useDefaultCSS: false` to leave them unstyled and use CSS of your own.

The calendars' elements have `am5-datepicker-*` class names, e.g. `am5-datepicker` for the calendar, `am5-datepicker-day` for a day, and `am5-datepicker-selected`, `am5-datepicker-today` and `am5-datepicker-disabled` for a day's state.

## Period selector

Date range selector works well with [period selector](https://docs.amcharts.com/v5/charts/stock/toolbar/period-selector/) control.

## Upgrading from earlier versions

Before version 5.25.1, date range selector used the Flatpickr library. CSS and code written for it keep working:

* The calendars have Flatpickr's elements and class names (`flatpickr-calendar`, `flatpickr-day`, `selected`, `today`, `prevMonthDay` and so on) next to the new `am5-datepicker-*` ones. CSS for them, including Flatpickr's themes with `useDefaultCSS: false`, styles the calendars as before.
* The `fromPicker` and `toPicker` private settings hold a stand-in for the Flatpickr instance, with the most used members: `config`, `calendarContainer`, `selectedDates`, `currentMonth`, `currentYear`, `set()`, `setDate()`, `clear()`, `jumpToDate()`, `changeMonth()`, `changeYear()`, `redraw()`, `destroy()`, and the `onChange`, `onMonthChange` and `onYearChange` hooks in `config`.

Other Flatpickr options and methods are not available.

The calendars now work with the keyboard and screen readers. Before, they were hidden from screen readers and skipped by `Tab` when typing was allowed. See "[Keyboard and screen readers](#keyboard-and-screen-readers)".
