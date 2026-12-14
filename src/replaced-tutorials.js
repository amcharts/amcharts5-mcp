// Tutorials on docs.amcharts.com that this server leaves out, because a setting
// or another page does the job better: the tutorial's name → what to do instead
// (read after "Instead, ").
// get_doc and the searches answer the tutorial's address with it, and
// scripts/import-docs-md.mjs doesn't import these pages.
export const REPLACED_TUTORIALS = {
  "a-custom-heat-legend-using-a-gradient": 'let HeatLegend draw the stepped legend, with `colors` and `stepCount`: get_doc(path: "concepts/legend/heat-legend").',
  "align-legend-width-plot-area": 'see get_doc(path: "tutorials/aligning-a-legend-with-plot-container").',
  "automatically-adjust-maximum-width-of-piechart-labels-base-on-available-space": 'set `autoLabels: true` on the series, which fits the labels: get_doc(path: "tutorials/handling-pie-chart-labels-that-dont-fit").',
  "limit-to-single-open-branch-in-forcedirectedseries": 'set `singleBranchOnly: true` on the series: get_doc(path: "charts/hierarchy/hierarchy-drill-down").',
  "pdfmake-upgrade-notice-02-03": 'for PDF export see get_doc(path: "concepts/exporting/exporting-pdf").',
  "set-the-minimum-upper-scale-of-a-valueaxis": 'use an axis range with `affectsMinMax: true`, which the scale always includes: get_doc(path: "charts/xy-chart/axes/axis-ranges").',
  "syncing-zero-grid-line-across-multiple-axes": 'set `syncWithAxis` on the second value axis: get_doc(path: "charts/xy-chart/axes/value-axis").',
  "triggering-bullet-hover-with-an-xy-cursor": 'see get_doc(path: "tutorials/triggering-bullet-hover-effects-with-chart-cursor").',
  "upgrading-version-of-the-xlsx-library": 'use the exporting plugin as it is; it writes XLSX files without that package: get_doc(path: "concepts/exporting/exporting-data").',
  "using-custom-theme-to-apply-patterns-to-pie-chart-slices": 'set `patterns: am5.PatternSet.new(root, {})` on the series, which gives each slice its own pattern: get_doc(path: "concepts/colors-gradients-and-patterns/patterns").',
};
