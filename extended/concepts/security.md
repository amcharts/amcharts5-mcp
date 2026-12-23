---
title: "Security"
source: "https://docs.amcharts.com/v5/concepts/security/"
scraped: "2026-12-23"
---

> How amCharts 5 handles security, how to use it safely, and how to get security updates.

## What amCharts 5 is

amCharts 5 is a JavaScript library that draws charts and maps in the browser. It runs entirely in the page that loads it:

* it has no server side, accounts or telemetry;
* it does not collect, store or send data about you or your users;
* it only fetches what you tell it to: data from URLs you give the data loader, and its own modules (such as the PDF exporter) when they are first used.

Its security depends on how it is used in your app. The sections below list what to watch for.

## Using it safely

### Keep HTML sanitation on

Labels, tooltips, modals and toolbar items that use HTML are cleaned before they go into the page: scripts, event handlers and script URLs are removed. This is on by default (`sanitizeHTML` root setting). See "[HTML sanitation](https://docs.amcharts.com/v5/getting-started/root-element/#html-sanitation)".

Turn it off only if every piece of HTML in your charts comes from you, never from data or user input.

### Load data and configs from sources you trust

Data values are shown as text, so they can't run code. But a [JSON config](https://docs.amcharts.com/v5/concepts/serializing/) can set any setting of the chart, including URLs it loads data from. Load configs only from sources you trust, and use the parser's [`trusted` option](https://docs.amcharts.com/v5/concepts/serializing/#trusted-configs) only for configs you wrote yourself.

Configs written by an AI model are untrusted too: text the model reads can steer it. The [AI Kit](https://docs.amcharts.com/v5/ai/ai-kit/#security)'s `LiveChart` loads pictures and links only from your own site unless you list others, and keeps a config's HTML inside the chart.

### Keep formula escaping on in exports

CSV and XLSX exports escape text that starts with `=`, `+`, `-` or `@`, so spreadsheet programs don't run it as a formula. This is on by default (the `escapeFormulas` option of the CSV and XLSX formats, see "[Exporting data](https://docs.amcharts.com/v5/concepts/exporting/exporting-data/)"). Keep it on when the exported data comes from users.

### Content Security Policy

On a page with a strict Content Security Policy:

* allow scripts from where you load amCharts (your own server, `cdn.amcharts.com` or `cdnjs.cloudflare.com`);
* the chart adds `<style>` elements for its menus, modals and toolbars; if your policy restricts styles, set your page's nonce on the root right after creating it:

TypeScript:

```ts
const root = am5.Root.new("chartdiv");
root.nonce = "your-page-nonce";
```

JavaScript:

```js
var root = am5.Root.new("chartdiv");
root.nonce = "your-page-nonce";
```

See "[Content Security Policy](https://docs.amcharts.com/v5/getting-started/root-element/#content-security-policy)".

### Pin the version you load

* **npm:** your lockfile pins the version. Upgrade when you choose to.
* **CDN:** `https://cdn.amcharts.com/lib/5/` always serves the latest version. For a fixed version, use `https://cdn.amcharts.com/lib/version/5.26.0/` (with the version you want). Versioned files never change.
* **Subresource integrity:** to have the browser check each file, load amCharts from [cdnjs](https://cdnjs.com/libraries/amcharts5), which lists an `integrity` hash for each file.

## Security updates

Security fixes go into the latest release of amCharts 5. Earlier releases are not patched: upgrading is how you get a fix. Updates are free for every license during the [support period](https://www.amcharts.com/versions/).

* **npm:** `npm install @amcharts/amcharts5@latest` (or `yarn upgrade @amcharts/amcharts5 --latest`).
* **CDN:** the unversioned `lib/5/` path gets fixes automatically. With a versioned path, change the version in your script tags.
* **ZIP:** download the latest from the [download page](https://www.amcharts.com/download/).

Fixed vulnerabilities are listed in the [changelog](https://github.com/amcharts/amcharts5/blob/master/packages/shared/CHANGELOG.md) entry of the release that fixes them, with the affected versions, their severity and what to do.

To stop getting updates automatically, pin a version as described in "[Pin the version you load](#pin-the-version-you-load)".

## Support period

amCharts 5 gets security updates for at least 5 years after its end of life is announced. No end of life has been announced yet. The current end date is on the [versions page](https://www.amcharts.com/versions/).

## Removing amCharts 5

* Remove the package (`npm uninstall @amcharts/amcharts5`) or the script tags.
* Stock charts that save drawings and indicators ([`DataSaveControl`](https://docs.amcharts.com/v5/charts/stock/toolbar/data-save-control/)) keep them in the browser's `localStorage`, under keys that start with `am5-stock-`. The control's "Clear" item removes them; or call `clearData()` on it before removing the chart.

amCharts 5 stores nothing else.

## Reporting a vulnerability

Please don't report a security problem in a public issue. See [Report a vulnerability](https://www.amcharts.com/report-vulnerability/) for how to reach us and what happens next.

## Software bill of materials

A software bill of materials (CycloneDX) for any release is available on request: write to [contact@amcharts.com](mailto:contact@amcharts.com).
