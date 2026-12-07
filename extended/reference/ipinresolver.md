---
title: "IPinResolver"
type: "interface"
source: "https://docs.amcharts.com/v5/reference/ipinresolver/"
generatedFrom: "@amcharts/amcharts5@5.25.1"
---

Turns points of an annotation into positions on the chart (relative to `Root`) and back.

## Inheritance

Extends: (none)
TypeScript: not exported by name from the package.

## Properties

- **toGlobal** (`(point: IAnnotationPoint) => IPoint | undefined`)
- **toPin** (`(point: IPoint) => IAnnotationPoint`)
- **clip** (`() => IBounds | undefined`)
- **isVisible** (`() => boolean`)
- **stale** (`() => boolean`)
- **center** (`() => IPoint`)
