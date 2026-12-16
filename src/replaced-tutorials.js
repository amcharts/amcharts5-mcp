// Tutorials that were on docs.amcharts.com and are gone, because a setting or
// another page does the job better: the tutorial's name → what to do instead
// (read after "Instead, "). get_doc and the searches answer the tutorial's
// address with it, as the docs site redirects it.
export const REPLACED_TUTORIALS = {
  "a-custom-heat-legend-using-a-gradient": 'let HeatLegend draw the stepped legend: one color per step in `colors`, and a `stepCount` above 1: get_section(file: "extended/concepts/legend/heat-legend", heading: "More than two colors").',
  "adaptive-label-colors-on-a-treemap": 'see get_doc(path: "tutorials/treemap-with-auto-colored-labels").',
  "align-legend-width-plot-area": 'see get_doc(path: "tutorials/aligning-a-legend-with-plot-container").',
  "auto-wrapping-category-axis-labels": 'set `autoLabelBehavior: "wrap"` on the x axis renderer, which wraps labels that don\'t fit to their category\'s width: get_section(file: "extended/tutorials/handling-long-category-axis-labels", heading: "Wrapping or truncating").',
  "automatically-adjust-maximum-width-of-piechart-labels-base-on-available-space": 'set `autoLabels: true` on the series, which fits the labels: get_section(file: "extended/tutorials/handling-pie-chart-labels-that-dont-fit", heading: "Fit the labels automatically").',
  "limit-to-single-open-branch-in-forcedirectedseries": 'set `singleBranchOnly: true` on the series: get_section(file: "extended/charts/hierarchy/hierarchy-drill-down", heading: "Limiting to single branch").',
  "pdfmake-upgrade-notice-02-03": 'see get_section(file: "extended/concepts/exporting/exporting-pdf", heading: "Note about pdfmake").',
  "set-the-minimum-upper-scale-of-a-valueaxis": 'use an axis range with `affectsMinMax: true`, which the scale always includes: get_section(file: "extended/charts/xy-chart/axes/axis-ranges", heading: "Including in min/max").',
  "syncing-zero-grid-line-across-multiple-axes": 'set `syncZeros: true`, with `syncWithAxis`, on the second value axis: get_section(file: "extended/charts/xy-chart/axes/value-axis", heading: "Syncing zero lines").',
  "triggering-bullet-hover-with-an-xy-cursor": 'see get_doc(path: "tutorials/triggering-bullet-hover-effects-with-chart-cursor").',
  "upgrading-version-of-the-xlsx-library": 'use the exporting plugin as it is; it writes XLSX files without that package. To use SheetJS anyway: get_section(file: "extended/concepts/exporting/exporting-data", heading: "Using SheetJS").',
  "using-custom-theme-to-apply-patterns-to-pie-chart-slices": 'set `patterns: am5.PatternSet.new(root, {})` on the series, which gives each slice its own pattern: get_section(file: "extended/concepts/colors-gradients-and-patterns/patterns", heading: "Pattern sets").',
};
