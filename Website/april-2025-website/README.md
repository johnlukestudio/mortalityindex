# MortalityIndex

A public awareness + research tool that compares, for every country in 2025:

- Deaths
- News coverage (articles)
- Philanthropy ($)
- Government spend ($)

It surfaces the gap between what kills people and what gets our attention and
our money. Every number links back to its source.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## How the data is assembled

- `scripts/research_data.json` — raw, sourced 2025 figures compiled from IHME
  GBD, WHO, CDC, SIPRI, EM-DAT, UCDP, ACLED, Candid / Giving USA, OECD CRS,
  World Bank, and national budget portals. 130 country×topic rows with direct
  source URLs.
- `scripts/build-dataset.mjs` — normalizes the raw file into the four files the
  app consumes:
  - `public/data/dataset.json` — one row per country × topic × 2025
  - `public/data/countries.json` — ISO3 + region + lat/lon + 2025 population
  - `public/data/topics.json` — topic name + slug + GDELT query
  - `public/data/meta.json` — coverage stats + GDELT queries
- Missing country×topic cells are filled with per-capita estimates derived
  from the median rate across the 12 sourced reference countries. These rows
  carry `confidence_score ≤ 0.3` and are badged as "est." in the UI.

Regenerate after editing the raw file:

```bash
npm run prepare-data
```

## Stack

- Next.js 14 (App Router) + TypeScript + Tailwind
- ECharts for charts
- react-globe.gl (three.js) for the interactive globe
- Zustand for global filter state
- GeoJSON loaded from jsdelivr at runtime (world-atlas 110m)

## Pages

- `/` — Home: hero, mismatch chart, top quiet killers
- `/explore` — Globe + filters + scatter + four-metric bars + ranking table, with URL deep-links (`?country=BRA&topic=Cancer&year=2025`)
- `/topic/[slug]` — Narrative + worst gaps + most affected + coverage/funding leaders
- `/country/[iso3]` — Snapshot + topic breakdown + compare vs region & world
- `/sources` — Plain-language methodology, source list, Gap Score formula, known limitations
- `/compare` — Side-by-side two-country or two-topic comparison

## Colors

- Deaths — red/orange (`#ff5a3c`)
- News — blue (`#4aa3ff`)
- Philanthropy — green (`#3ccf7a`)
- Government — purple (`#b57bff`)
- Gap Score — amber (`#f7c948`)

## Swapping in real data

The schema in `lib/types.ts` is stable. Replace `scripts/research_data.json`
with a file that uses the same shape, rerun `npm run prepare-data`, and the UI
will follow.
