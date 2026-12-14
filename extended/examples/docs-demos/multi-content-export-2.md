---
title: "Multi-content export"
source: "https://docs.amcharts.com/embeds/v5/multi-content-export-2/"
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

/**
 * Function that exports PDF
 */

function savePDF() {
  var exporting = am5plugins_exporting.Exporting.new(root, {});
  var exporting2 = am5plugins_exporting.Exporting.new(root2, {});
  var exporting3 = am5plugins_exporting.Exporting.new(root3, {});
  var exporting4 = am5plugins_exporting.Exporting.new(root4, {});

  Promise.all([
    exporting.getPdfmake(),
    exporting.export("png"),
    exporting2.export("png"),
    exporting3.export("png"),
    exporting4.export("png")
  ]).then(function (res) {
    var pdfMake = res[0];

    // pdfmake is ready
    // Create document template
    var doc = {
      pageSize: "A4",
      pageOrientation: "portrait",
      pageMargins: [30, 30, 30, 30],
      content: []
    };

    doc.content.push({
      text: "In accumsan velit in orci tempor",
      fontSize: 20,
      bold: true,
      margin: [0, 20, 0, 15]
    });

    doc.content.push({
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sem quam, sodales ac volutpat sed, vestibulum id quam. Sed quis arcu non elit fringilla mattis. Sed auctor mi sed efficitur vehicula. Sed bibendum odio urna, quis lobortis dui luctus ac. Duis eu lacus sodales arcu tincidunt ultrices viverra a risus. Vivamus justo massa, malesuada quis pellentesque ut, placerat in massa. Nunc bibendum diam justo, in consequat ipsum fringilla ac. Praesent porta nibh ac arcu viverra, at scelerisque neque venenatis. Donec aliquam lorem non ultrices ultrices. Aliquam efficitur eros quis tortor condimentum, id pellentesque metus iaculis. Aenean at consequat neque, a posuere lectus. In eu libero magna. Pellentesque molestie tellus nec nisi molestie, eu dignissim lacus tristique. Sed tellus nulla, suscipit a velit non, mattis dictum metus. Curabitur mi mi, convallis nec libero quis, venenatis vestibulum ante.",
      fontSize: 15,
      margin: [0, 0, 0, 15]
    });

    doc.content.push({
      text: "Aliquam lacinia justo",
      fontSize: 20,
      bold: true,
      margin: [0, 20, 0, 15]
    });

    doc.content.push({
      image: res[1],
      width: 530
    });

    doc.content.push({
      text: "Phasellus suscipit in diam a interdum",
      fontSize: 20,
      bold: true,
      margin: [0, 20, 0, 15]
    });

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

    doc.content.push({
      text: "Duis sed efficitur mauris",
      fontSize: 20,
      bold: true,
      margin: [0, 20, 0, 15]
    });

    doc.content.push({
      columns: [
        {
          image: res[2],
          width: 250
        },
        {
          image: res[3],
          width: 250
        }
      ],

      columnGap: 30
    });

    doc.content.push({
      text: "Aliquam semper lacinia",
      fontSize: 20,
      bold: true,
      margin: [0, 20, 0, 15]
    });

    doc.content.push({
      columns: [
        {
          image: res[4],
          width: 150
        },
        {
          stack: [
            {
              text: "Maecenas congue leo vel tortor faucibus, non semper odio viverra. In ac libero rutrum libero elementum blandit vel in orci. Donec sit amet nisl ac eros mollis molestie. Curabitur ut urna vitae turpis bibendum malesuada sit amet imperdiet orci. Etiam pulvinar quam at lorem pellentesque congue. Integer sed odio enim. Maecenas eu nulla justo. Sed quis enim in est sodales facilisis non sed erat. Aenean vel ornare urna. Praesent viverra volutpat ex a aliquet.",
              fontSize: 15,
              margin: [0, 0, 0, 15]
            },
            {
              text: "Fusce sed quam pharetra, ornare ligula id, maximus risus. Integer dignissim risus in placerat mattis. Fusce malesuada dui ut lectus ultricies, et sollicitudin nisl placerat. In dignissim elit in pretium lobortis. Fusce ornare enim at metus laoreet, ut convallis elit lacinia. Maecenas pharetra aliquet mi. Nulla orci nunc, egestas id nisi ut, volutpat sollicitudin mi.",
              fontSize: 15,
              margin: [0, 0, 0, 15]
            }
          ],

          width: "*"
        }
      ],

      columnGap: 30
    });

    pdfMake.createPdf(doc).download("report.pdf");
  });
}

/**
 * Chart 1
 */

// Create root element
var root = am5.Root.new("chartdiv");

// Set themes
root.setThemes([am5themes_Animated.new(root), am5themes_Dataviz.new(root)]);

var data = [
  {
    date: new Date(2018, 0, 1).getTime(),
    value: 450,
    value2: 362,
    value3: 699
  },
  {
    date: new Date(2018, 0, 2).getTime(),
    value: 269,
    value2: 450,
    value3: 841
  },
  {
    date: new Date(2018, 0, 3).getTime(),
    value: 700,
    value2: 358,
    value3: 699
  },
  {
    date: new Date(2018, 0, 4).getTime(),
    value: 490,
    value2: 367,
    value3: 500
  },
  {
    date: new Date(2018, 0, 5).getTime(),
    value: 500,
    value2: 485,
    value3: 369
  },
  {
    date: new Date(2018, 0, 6).getTime(),
    value: 550,
    value2: 354,
    value3: 250
  },
  {
    date: new Date(2018, 0, 7).getTime(),
    value: 420,
    value2: 350,
    value3: 600
  }
];

// Create chart
var chart = root.container.children.push(
  am5xy.XYChart.new(root, {
    paddingBottom: 20
  })
);

// Create axes
var xAxis = chart.xAxes.push(
  am5xy.DateAxis.new(root, {
    maxDeviation: 0.1,
    groupData: false,
    baseInterval: {
      timeUnit: "day",
      count: 1
    },

    renderer: am5xy.AxisRendererX.new(root, {
      minGridDistance: 50
    })
  })
);

xAxis.get("renderer").labels.template.set("forceHidden", true);

var yAxis = chart.yAxes.push(
  am5xy.ValueAxis.new(root, {
    maxDeviation: 0.1,
    renderer: am5xy.AxisRendererY.new(root, {})
  })
);

yAxis.get("renderer").labels.template.set("forceHidden", true);

// Add series
function createSeries(field) {
  var series = chart.series.push(
    am5xy.LineSeries.new(root, {
      minBulletDistance: 10,
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: field,
      valueXField: "date",
      tooltip: am5.Tooltip.new(root, {
        pointerOrientation: "horizontal",
        labelText: "{valueY}"
      })
    })
  );

  series.strokes.template.setAll({
    strokeWidth: 3
  });

  series.bullets.push(function () {
    return am5.Bullet.new(root, {
      sprite: am5.Circle.new(root, {
        radius: 7,
        fill: series.get("fill"),
        stroke: root.interfaceColors.get("background"),
        strokeWidth: 2
      })
    });
  });

  series.data.setAll(data);
}

createSeries("value");
createSeries("value2");
createSeries("value3");

/**
 * Chart 2
 */

// Create root element
var root2 = am5.Root.new("chartdiv2");

// Set themes
root2.setThemes([am5themes_Animated.new(root2), am5themes_Dataviz.new(root2)]);

var data2 = [
  {
    country: "USA",
    visits: 3025
  },
  {
    country: "China",
    visits: 1882
  },
  {
    country: "Japan",
    visits: 1809
  },
  {
    country: "Germany",
    visits: 1322
  },
  {
    country: "UK",
    visits: 1122
  },
  {
    country: "France",
    visits: 1114
  },
  {
    country: "India",
    visits: 984
  }
];

// Create chart
var chart2 = root2.container.children.push(
  am5xy.XYChart.new(root2, {
    paddingBottom: 20
  })
);

// Create axes
var xAxis2 = chart2.xAxes.push(
  am5xy.CategoryAxis.new(root2, {
    categoryField: "country",
    renderer: am5xy.AxisRendererX.new(root2, {
      minGridDistance: 10
    })
  })
);

xAxis2.get("renderer").labels.template.set("forceHidden", true);

xAxis2.data.setAll(data2);

var yAxis2 = chart2.yAxes.push(
  am5xy.ValueAxis.new(root2, {
    maxDeviation: 0.1,
    renderer: am5xy.AxisRendererY.new(root2, {})
  })
);

yAxis2.get("renderer").labels.template.set("forceHidden", true);

// Add series
var series2 = chart2.series.push(
  am5xy.ColumnSeries.new(root2, {
    minBulletDistance: 10,
    xAxis: xAxis2,
    yAxis: yAxis2,
    valueYField: "visits",
    categoryXField: "country"
  })
);

series2.columns.template.setAll({
  strokeOpacity: 0,
  cornerRadiusTL: 10,
  cornerRadiusTR: 10,
  width: am5.percent(80)
});

series2.columns.template.adapters.add("fill", function (fill, target) {
  return chart2.get("colors").getIndex(data2.indexOf(target.dataItem.dataContext));
});

series2.data.setAll(data2);

/**
 * Chart 3
 */

// Create root element
var root3 = am5.Root.new("chartdiv3");

// Set themes
root3.setThemes([am5themes_Animated.new(root3), am5themes_Dataviz.new(root3)]);

var data3 = [
  {
    country: "USA",
    year2004: 3.5,
    year2005: 4.2
  },
  {
    country: "UK",
    year2004: 1.7,
    year2005: 3.1
  },
  {
    country: "Canada",
    year2004: 2.8,
    year2005: 2.9
  },
  {
    country: "Japan",
    year2004: 2.6,
    year2005: 2.3
  },
  {
    country: "France",
    year2004: 1.4,
    year2005: 2.1
  },
  {
    country: "Brazil",
    year2004: 2.6,
    year2005: 4.9
  }
];

// Create chart
var chart3 = root3.container.children.push(
  am5xy.XYChart.new(root3, {
    paddingBottom: 20
  })
);

// Create axes
var xAxis3 = chart3.xAxes.push(
  am5xy.CategoryAxis.new(root3, {
    categoryField: "country",
    renderer: am5xy.AxisRendererX.new(root3, {
      minGridDistance: 10
    })
  })
);

xAxis3.get("renderer").labels.template.set("forceHidden", true);

xAxis3.data.setAll(data3);

var yAxis3 = chart3.yAxes.push(
  am5xy.ValueAxis.new(root3, {
    maxDeviation: 0.1,
    renderer: am5xy.AxisRendererY.new(root3, {})
  })
);

yAxis3.get("renderer").labels.template.set("forceHidden", true);

// Add series
var series31 = chart3.series.push(
  am5xy.ColumnSeries.new(root3, {
    minBulletDistance: 10,
    xAxis: xAxis3,
    yAxis: yAxis3,
    clustered: false,
    valueYField: "year2004",
    categoryXField: "country"
  })
);

series31.columns.template.setAll({
  strokeOpacity: 0,
  cornerRadiusTL: 10,
  cornerRadiusTR: 10,
  width: am5.percent(80)
});

series31.data.setAll(data3);

var series32 = chart3.series.push(
  am5xy.ColumnSeries.new(root3, {
    minBulletDistance: 10,
    xAxis: xAxis3,
    yAxis: yAxis3,
    clustered: false,
    valueYField: "year2005",
    categoryXField: "country"
  })
);

series32.columns.template.setAll({
  strokeOpacity: 0,
  cornerRadiusTL: 6,
  cornerRadiusTR: 6,
  width: am5.percent(50)
});

series32.data.setAll(data3);

/**
 * Chart 4
 */

// Create root and chart
var root4 = am5.Root.new("chartdiv4");

root4.setThemes([am5themes_Animated.new(root4), am5themes_Dataviz.new(root4)]);

var chart4 = root4.container.children.push(
  am5percent.PieChart.new(root4, {
    paddingTop: 0,
    paddingRight: 0,
    paddingBottom: 0,
    paddingLeft: 0
  })
);

// Define data
var data4 = [
  {
    country: "Lithuania",
    value: 260
  },
  {
    country: "Czechia",
    value: 230
  },
  {
    country: "Ireland",
    value: 200
  },
  {
    country: "Germany",
    value: 165
  },
  {
    country: "Australia",
    value: 139
  },
  {
    country: "Austria",
    value: 128
  }
];

// Create series
var series4 = chart4.series.push(
  am5percent.PieSeries.new(root4, {
    name: "Series",
    valueField: "value",
    categoryField: "country"
  })
);

series4.labels.template.set("forceHidden", true);
series4.ticks.template.set("forceHidden", true);
series4.slices.template.set("cornerRadius", 6);

series4.slices.template.adapters.add("radius", function (radius, target) {
  var dataItem = target.dataItem;
  var high = series4.getPrivate("valueHigh");

  if (dataItem) {
    var value = target.dataItem.get("valueWorking", 0);
    return (radius * value) / high;
  }
  return radius;
});

series4.data.setAll(data4);
```

## HTML

```html
<div class="main">
  <input type="button" value="Save as PDF" onclick="savePDF()" />

  <h1>In accumsan velit in orci tempor</h1>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sem quam, sodales ac volutpat sed,
    vestibulum id quam. Sed quis arcu non elit fringilla mattis. Sed auctor mi sed efficitur
    vehicula. Sed bibendum odio urna, quis lobortis dui luctus ac. Duis eu lacus sodales arcu
    tincidunt ultrices viverra a risus. Vivamus justo massa, malesuada quis pellentesque ut,
    placerat in massa. Nunc bibendum diam justo, in consequat ipsum fringilla ac. Praesent porta
    nibh ac arcu viverra, at scelerisque neque venenatis. Donec aliquam lorem non ultrices ultrices.
    Aliquam efficitur eros quis tortor condimentum, id pellentesque metus iaculis. Aenean at
    consequat neque, a posuere lectus. In eu libero magna. Pellentesque molestie tellus nec nisi
    molestie, eu dignissim lacus tristique. Sed tellus nulla, suscipit a velit non, mattis dictum
    metus. Curabitur mi mi, convallis nec libero quis, venenatis vestibulum ante.
  </p>
  <h2>Aliquam lacinia justo</h2>
  <div id="chartdiv" class="chart"></div>

  <h2>Phasellus suscipit in diam a interdum</h2>
  <table>
    <tr>
      <th>USA</th>
      <th>Japan</th>
      <th>France</th>
      <th>Mexico</th>
    </tr>
    <tr>
      <td>2500</td>
      <td>1900</td>
      <td>2200</td>
      <td>1200</td>
    </tr>
    <tr>
      <td>800</td>
      <td>1200</td>
      <td>990</td>
      <td>708</td>
    </tr>
    <tr>
      <td>2100</td>
      <td>2150</td>
      <td>900</td>
      <td>1260</td>
    </tr>
  </table>

  <h2>Duis sed efficitur mauris</h2>
  <div>
    <div class="col">
      <div id="chartdiv2" class="chart"></div>
    </div>
    <div class="col">
      <div id="chartdiv3" class="chart"></div>
    </div>
  </div>

  <br />
  <h2>Aliquam semper lacinia</h2>
  <div id="chartdiv4" class="chart"></div>
  <p>
    Maecenas congue leo vel tortor faucibus, non semper odio viverra. In ac libero rutrum libero
    elementum blandit vel in orci. Donec sit amet nisl ac eros mollis molestie. Curabitur ut urna
    vitae turpis bibendum malesuada sit amet imperdiet orci. Etiam pulvinar quam at lorem
    pellentesque congue. Integer sed odio enim. Maecenas eu nulla justo. Sed quis enim in est
    sodales facilisis non sed erat. Aenean vel ornare urna. Praesent viverra volutpat ex a aliquet.
  </p>

  <p>
    Fusce sed quam pharetra, ornare ligula id, maximus risus. Integer dignissim risus in placerat
    mattis. Fusce malesuada dui ut lectus ultricies, et sollicitudin nisl placerat. In dignissim
    elit in pretium lobortis. Fusce ornare enim at metus laoreet, ut convallis elit lacinia.
    Maecenas pharetra aliquet mi. Nulla orci nunc, egestas id nisi ut, volutpat sollicitudin mi.
  </p>
</div>
```

## CSS

```css
input {
  font-size: 17px;
  padding: 10px 20px;
  float: right;
  margin: 15px 0 0 15px;
}

.chart {
  width: 100%;
  height: 250px;
  border: 1px solid #eee;
}

#chartdiv4 {
  float: left;
  margin: 0 20px 20px 0;
  width: 30%;
}

.main {
  max-width: 600px;
  margin: 0 auto;
}

h2 {
  margin-top: 2em;
  clear: both;
}

br {
  clear: both;
}

table {
  width: 100%;
  border: 1px solid #eee;
  border-collapse: collapse;
}

table td,
table th {
  border: 1px solid #eee;
  padding: 5px;
}

.col {
  width: 50%;
  float: left;
}
```

## Required resources

- https://cdn.amcharts.com/lib/5/index.js
- https://cdn.amcharts.com/lib/5/xy.js
- https://cdn.amcharts.com/lib/5/percent.js
- https://cdn.amcharts.com/lib/5/themes/Animated.js
- https://cdn.amcharts.com/lib/5/themes/Dataviz.js
- https://cdn.amcharts.com/lib/5/plugins/exporting.js
