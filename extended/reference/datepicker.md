---
title: "DatePicker"
type: "class"
source: "https://docs.amcharts.com/v5/reference/datepicker/"
generatedFrom: "@amcharts/amcharts5@5.25.1"
---

An inline calendar for a text field, which picks one day.

Works with browser-local dates. Elements carry `am5-datepicker-*` classes, and also the class names and structure of Flatpickr's inline calendar, so CSS written for Flatpickr keeps working.

Keyboard: the days are one TAB stop. Arrow keys move a day or a week, Home and End to the start and end of the week, Page Up and Page Down a month (with SHIFT a year), ENTER or SPACE picks the day.

## Import

Not exported from any `@amcharts/amcharts5` entry point (internal class).

## Inheritance

Extends: DisposerClass

## Properties

Public properties (not settings):

- **calendarContainer** (`HTMLDivElement`)
- **config** (`IDatePickerConfig`)
- **currentMonth** (`number`)
- **currentYear** (`number`)
- **currentYearElement** (`HTMLInputElement`)
- **days** (`HTMLDivElement`)
- **input** (`HTMLInputElement`)
- **monthsDropdownContainer** (`HTMLSelectElement`)
- **nextMonthNav** (`HTMLSpanElement`)
- **now** (`Date`)
- **prevMonthNav** (`HTMLSpanElement`)
- **selectedDates** (`Date[]`)

## Methods

- `changeMonth(value: number, isOffset?: boolean): void` — Shows another month: `value` months away, or with `isOffset` `false` the month `value` (0-11) of the current year.
- `changeYear(year: number): void` — Shows the current month of another year.
- `clear(): void` — Clears the selection and the field.
- `destroy(): void` — Removes the calendar.
- `isEnabled(date: Date): boolean` — Is the day pickable?
- `jumpToDate(date?: Date): void` — Shows the month of the date, or of the selected date (today if none).
- `redraw(): void` — Updates the calendar.
- `set(option: keyof IDatePickerConfig | Partial<IDatePickerConfig>, value?: any): void` — Changes an option, or several with an object.
- `setDate(date: Date | string | Array<Date | string> | undefined, triggerChange?: boolean): void` — Selects a date (a `Date`, a string in the field's format, or an array with one of them), and shows its month.

## Other inherited methods

Names only — see the declaring class's page (e.g. `get_api_reference("DisposerClass")`) for signatures and descriptions.

- _DisposerClass_: dispose, isDisposed
