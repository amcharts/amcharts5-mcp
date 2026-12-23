---
title: "Using amCharts 5 with Streamlit"
source: "https://docs.amcharts.com/v5/getting-started/integrations/streamlit/"
scraped: "2026-12-23"
---

Use amCharts 5 in [Streamlit](https://streamlit.io/) apps with our [`streamlit-amcharts`](https://pypi.org/project/streamlit-amcharts/) package: world maps and Sankey diagrams from a table, and any other chart from a [JSON config](https://docs.amcharts.com/v5/concepts/serializing/). The charts take the app's colors and font, follow its light or dark theme, and tell your Python code what was clicked.

See them in the [live example](https://amcharts.streamlit.app/) ([its code](https://github.com/amcharts/streamlit-amcharts/blob/main/example/streamlit_app.py)).

## Installation

```sh
pip install streamlit-amcharts
```

It needs Python 3.10 or later and Streamlit 1.51 or later. This page describes version 0.1.3 or later: to update, run `pip install -U streamlit-amcharts`.

## World map

`world_map()` colors the countries of a world map by a column of numbers:

```python
import pandas as pd
from streamlit_amcharts import world_map

customers = pd.DataFrame({"country": ["United States", "DEU", "br"], "customers": [4210, 2230, 1320]})

world_map(customers, "country", "customers", label="Customers")
```

* The table can be a pandas or Polars DataFrame, or anything pandas can make one from.
* Countries can be two-letter or three-letter ISO codes, or English names, one row each. Names that aren't found are listed above the map.
* `label` names the numbers in the tooltip. Without it, the tooltip uses the column's name.
* `view="globe"` draws a globe to turn by dragging.

> **Important:** Namibia's code is `NA`, which pandas reads as an empty value. Read such files with `pd.read_csv(..., keep_default_na=False)`.

## Sankey diagram

`sankey()` draws a Sankey diagram from a table with a row for each flow: where it goes from, where to, and how much:

```python
import pandas as pd
from streamlit_amcharts import sankey

flows = pd.DataFrame(
    [("Sales", "Costs", 773), ("Sales", "Profit", 202), ("Costs", "Salaries", 480), ("Costs", "Marketing", 173)],
    columns=["from", "to", "amount"],
)

sankey(flows, "from", "to", "amount")
```

## Any chart from a JSON config

`amchart()` draws any amCharts 5 chart from its [JSON config](https://docs.amcharts.com/v5/concepts/serializing/), as a dict or a JSON string:

```python
from streamlit_amcharts import amchart

amchart({
    "type": "PieChart",
    "properties": {
        "series": [{
            "type": "PieSeries",
            "settings": {"valueField": "orders", "categoryField": "channel"},
            "properties": {"data": [{"channel": "Direct", "orders": 46}, {"channel": "Search", "orders": 27}]},
        }]
    },
}, description="Orders by channel")
```

`description` tells screen readers what the chart shows.

To use the app's own colors, write `"$primary"`, `"$secondary"`, `"$background"` or `"$text"` where the config takes a color, e.g. `"fill": "$primary"`.

Dates in the data can be Python, pandas or NumPy dates. A date without a time zone shows as it is in your data, wherever the app is viewed from.

## Clicks

All three functions return what was clicked last, or `None`:

| Function      | Returns                                                                                                                                                        |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `world_map()` | The country as your table writes it (one not in the table: its two-letter code)                                                                                |
| `sankey()`    | The node's name                                                                                                                                                |
| `amchart()`   | The category of a column or slice, a map area's id (`"US-CA"` on a map of US states), a node's name, a word in a word cloud, or a column's date on a date axis |

A date without a time zone comes back as your data has it: `"2024-01-17"`, or `"2024-01-17T10:30:00"` with a time of day. Other dates come back in UTC, such as `"2024-01-17T00:00:00.000Z"`. Lines and bullets don't report clicks.

A click runs the app again, with the new value:

```python
import streamlit as st

clicked = world_map(customers, "country", "customers", label="Customers")
if clicked:
    st.write(customers[customers["country"] == clicked])
```

All three also take `height`, in pixels, and `key`, which an app needs when it has two charts that are the same.

## Maps and translations

The package includes the library, the world map and the US map (`am5geodata_worldLow`, `am5geodata_usaLow`), so these charts work without internet access. Other maps and translations that a config names, such as `"geoJSON": "am5geodata_franceLow"`, load from `cdn.amcharts.com`.

## License

The package is free to use, also commercially, with the small amCharts logo on the charts: see its [license](https://github.com/amcharts/streamlit-amcharts/blob/main/LICENSE). A [commercial license](https://www.amcharts.com/pricing/) removes the logo. Add your key once, at the top of the app:

```python
from streamlit_amcharts import set_license

set_license("YOUR-KEY")
```

Maps, stock charts and Gantt charts have licenses of their own. Give all your keys: `set_license("KEY-1", "KEY-2")`. The keys are sent to the browser, as on any web page with amCharts.

## Links

[streamlit-amcharts on PyPI](https://pypi.org/project/streamlit-amcharts/) · [GitHub repository](https://github.com/amcharts/streamlit-amcharts) · [Live example](https://amcharts.streamlit.app/)
