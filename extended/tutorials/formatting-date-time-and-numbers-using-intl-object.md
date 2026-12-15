---
title: "Formatting date/time and numbers using \"Intl\" object"
source: "https://docs.amcharts.com/v5/tutorials/formatting-date-time-and-numbers-using-intl-object/"
scraped: "2026-12-15"
---

> The Intl object is the namespace for the ECMAScript Internationalization API, which provides language sensitive string comparison, number formatting, and date and time formatting. This tutorial will show how you can use Intl options and locales for date/time and number formatting in place of string-based amCharts format definitions.

The `Intl` object is the namespace for the [ECMAScript Internationalization API](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl), which provides language sensitive string comparison, number formatting, and date and time formatting. This tutorial will show how you can use `Intl` options and locales for date/time and number formatting in place of string-based amCharts format definitions.

## Intro

amCharts 5 uses `DateFormatter` and `NumberFormatter` objects to format date/time and numeric values respectively.

> **More info:** To learn the concept of formatters, make sure you check out "[Formatting dates](https://docs.amcharts.com/v5/concepts/formatters/formatting-dates/)" as well as "[Formatting numbers](https://docs.amcharts.com/v5/concepts/formatters/formatting-numbers/)" articles.

So, whenever date/time or a number needs to be formatted, the chart invokes an appropriate formatter.

By default formatters use string-based formats, e.g. `"yyyy-MM-dd"` (date/time); `"#,###.00"` (number).

However, formatters are not limited to that. Formats can also be set as objects representing format options from `Intl` specification.

> **More info:** Check out intro to `Intl` object [in Mozilla docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl).

Let's look at each of the formatters separately.

## Formatting date/time

### Setting date format

The date format used by `DateFormatter` is set to its `dateFormat` property.

In a string-based config we would be setting it like this:

TypeScript:

```ts
root.dateFormatter.set("dateFormat", "yyyy-MM-dd");
```

JavaScript:

```js
root.dateFormatter.set("dateFormat", "yyyy-MM-dd");
```

If we want browser's `Intl` object to format it instead, we will set it to an object, e.g.:

TypeScript:

```ts
root.dateFormatter.set("dateFormat", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
});
```

JavaScript:

```js
root.dateFormatter.set("dateFormat", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
});
```

> **Important:** By default date/time will be formatted to the browser's locale. We can override it by setting a locale code. This is described in section "[Specifying locales](#specifying-locales)" section later in this tutorial.

Since version 5.25.2, dates follow the chart's time zone (`root.utc` or `root.timezone`), as with string formats. To show another zone, add the `timeZone` option, e.g. `timeZone: "America/New_York"`.

> **More info:** See "[Root element: Time zone](https://docs.amcharts.com/v5/getting-started/root-element/#time-zone)".

### Date format options

There are a lot of options available to format the dates.

Please refer to [this Mozilla article](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat) for more info.

### Setting for DateAxis

`DateAxis` deserves a honorable mention here because it does not use `dateFormat` value of the `DateFormatter`.

Instead it has its own set (two sets actually) of date formats that correspond to the day, hour, year, and other eventualities: `dateFormats` and `periodChangeDateFormats`.

> **More info:** The above is [described in great detail](https://docs.amcharts.com/v5/charts/xy-chart/axes/date-axis/#date-formats) in `DateAxis`' own article.

In short, the concept of using `Intl` in `DateAxis` is the same: whenever you can set a date format, you can set it in `Intl` compatible object format. E.g.:

TypeScript:

```ts
xAxis.get("dateFormats")["day"] = { year: "numeric", month: "short", day: "numeric" };
xAxis.get("periodChangeDateFormats")["day"] = { year: "numeric", month: "short", day: "numeric" };
xAxis.get("periodChangeDateFormats")["month"] = { year: "numeric", month: "short" };
```

JavaScript:

```js
xAxis.get("dateFormats")["day"] = { year: "numeric", month: "short", day: "numeric" };
xAxis.get("periodChangeDateFormats")["day"] = { year: "numeric", month: "short", day: "numeric" };
xAxis.get("periodChangeDateFormats")["month"] = { year: "numeric", month: "short" };
```

## Formatting numbers

### Setting numberformat

Similarly to date format, numberis set via `NumberFormatter` property `numberFormat`.

Normally, using string formats, we would set it like this:

TypeScript:

```ts
root.numberFormatter.set("numberFormat", "#,###.00");
```

JavaScript:

```js
root.numberFormatter.set("numberFormat", "#,###.00");
```

For numbers to be formatter via `Intl` object, we'll need to set it using an object. E.g.:

TypeScript:

```ts
root.numberFormatter.set("numberFormat", {
  style: "decimal",
  minimumFractionDigits: 2
});
```

JavaScript:

```js
root.numberFormatter.set("numberFormat", {
  style: "decimal",
  minimumFractionDigits: 2
});
```

> **Important:** By default numbers will be formatted to the browser's locale. We can override it by setting a locale code. This is described in section "[Specifying locales](#specifying-locales)" section later in this tutorial.

### Numberformat options

A list of available number formatting options is provided in [this Mozilla article](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat).

## Specifying locales

As we already briefly mentioned in this tutorial, a formatter that is using `Intl` format will use the browser's locale to format the date/time an numbers. This might affect things like month and day names, decimal number separators, and other things.

We can provide our own locale for the formatter to use instead.

Both `DateFormatter` and `NumberFormatter` have an `intlLocales` setting: a string with one locale code, such as `"en-US"` or `"lt-LT"`. With a comma-separated list, the formatted text is "Invalid".

> **More info:** For more info on locale codes check out Mozilla's "[Locale identification and negotiation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl#Locale_identification_and_negotiation)" article.

Say, we want to format our date/time or numbers using Austrian notation of German language. We would do something like this:

TypeScript:

```ts
root.numberFormatter.set("intlLocales", "de-AT");
```

JavaScript:

```js
root.numberFormatter.set("intlLocales", "de-AT");
```

> **Note:** Setting `intlLocales` without setting `numberFormat` or `dateFormat` in an `Intl` object format will have no effect on the output.
