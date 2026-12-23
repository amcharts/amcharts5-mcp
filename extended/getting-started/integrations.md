---
title: "Integrations"
source: "https://docs.amcharts.com/v5/getting-started/integrations/"
scraped: "2026-12-23"
---

Packages and tutorials for using amCharts 5 with frameworks.

## Framework packages

For these frameworks there are packages that create and dispose the chart with your component. They load the library in the browser only, so they work with server rendering, and take a chart written in code or a chart from a [JSON config](https://docs.amcharts.com/v5/concepts/serializing/).

| Framework    | Package                                                                                              | Tutorials                                                                                                                                                       |
| ------------ | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| React        | [`@amcharts/amcharts5-react`](https://www.npmjs.com/package/@amcharts/amcharts5-react)               | [React](https://docs.amcharts.com/v5/getting-started/integrations/react/), [Next.js](https://docs.amcharts.com/v5/getting-started/integrations/next-js/), [React Router](https://docs.amcharts.com/v5/getting-started/integrations/remix/) |
| Vue          | [`@amcharts/amcharts5-vue`](https://www.npmjs.com/package/@amcharts/amcharts5-vue)                   | [Vue.js](https://docs.amcharts.com/v5/getting-started/integrations/vue/), [Nuxt](https://docs.amcharts.com/v5/getting-started/integrations/nuxt/)                                                                 |
| Angular      | [`@amcharts/amcharts5-angular`](https://www.npmjs.com/package/@amcharts/amcharts5-angular)           | [Angular](https://docs.amcharts.com/v5/getting-started/integrations/angular/)                                                                                                            |
| Svelte       | [`@amcharts/amcharts5-svelte`](https://www.npmjs.com/package/@amcharts/amcharts5-svelte)             | [SvelteKit](https://docs.amcharts.com/v5/getting-started/integrations/sveltekit/)                                                                                                        |
| React Native | [`@amcharts/amcharts5-react-native`](https://www.npmjs.com/package/@amcharts/amcharts5-react-native) | [React Native](https://docs.amcharts.com/v5/getting-started/integrations/react-native/)                                                                                                  |

Each package's README has the full API, and its [folder on GitHub](https://github.com/amcharts/amcharts5/tree/master/integrations) has example apps.

> **Note:** With a commercial license, call `am5.addLicense()` once when the app starts, before any chart is made. In React Native, use the `licenses` prop.
> 
> Without one, charts show the amCharts logo. You can choose its corner: see "[Logo position](https://docs.amcharts.com/v5/getting-started/root-element/#logo-position)".

## Streamlit

Our Python package [`streamlit-amcharts`](https://pypi.org/project/streamlit-amcharts/) draws world maps and Sankey diagrams from a table, and any other chart from a JSON config, in Streamlit apps. See "[Using amCharts 5 with Streamlit](https://docs.amcharts.com/v5/getting-started/integrations/streamlit/)".

## Figma

amCharts plugins for Figma insert charts and maps into designs. In Dev Mode, a chart made with Chart Maker has its code for these frameworks and HTML. See "[Using amCharts 5 with Figma](https://docs.amcharts.com/v5/getting-started/integrations/figma/)".

## Other tutorials

Select a tutorial related to the framework you are using.
