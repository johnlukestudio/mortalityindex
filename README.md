# MortalityIndex

Data journalism on how people actually die, and how little that resembles what we fear.

**Live:** [mortalityindex.com](https://mortalityindex.com) · [mortalityindex.com/es](https://mortalityindex.com/es)

A John Luke Studio project.

---

## What it is

Every major cause of death, measured three ways: by the research dollars it receives,
by the lives it takes, and by the coverage it commands. Where those three line up, the
story is honest. Where they diverge, it is not.

Roughly 88 pages in English, each one a single specific mismatch, mirrored in full in
Spanish. Every figure is traceable to its source, and every source is named on the page.

**Data comes from** CDC WONDER, the WHO Mortality Database, NCHS, NIH, IHME, UNODC,
UN WPP, and the World Bank. Nothing is synthesized to make a chart land harder.

## Stack

Static HTML, CSS, and vanilla JavaScript. No build step, no framework.

- **Charts and maps** — D3 v7 + TopoJSON
- **Type** — Corsario Variable (Adobe Fonts) for display, Inter for text
- **i18n** — `i18n-es.js` dictionary + `lang-switch.js`; charts localize through `viz.js`
- **URLs** — every page is `<slug>/index.html` for clean URLs; flat `.html` files are
  `noindex` redirect stubs from an earlier structure

## Layout

```
Website/              the deployable site (this is what ships)
  index.html          English home
  es/                 complete Spanish mirror
  <slug>/index.html   one page per analysis
  styles.css          shared design system
  viz.js              shared chart engine
  i18n-es.js          Spanish dictionary + place-name helpers
  og/                 48 generated share cards (EN + ES)
  sitemap.xml         172 URLs with hreflang alternates
  scripts/            generators (OG cards, utilities) — not deployed
translation/          translation working files
Video/                Remotion video experiments
```

## Deploying

The site is static. Upload the contents of `Website/` (minus `node_modules/`, `app/`,
`components/`, `lib/`, `public/`, `scripts/`, and `april-2025-website/`, none of which
are used to serve the live site) to the web root.

Local preview:

```bash
cd Website && python3 -m http.server 8000
```

## Regenerating share cards

```bash
python3 Website/scripts/make-og-images.py       # English
python3 Website/scripts/make-og-images-es.py    # Spanish
```

Requires Google Chrome; renders each card headless at 1200x630.

## License

All rights reserved. The underlying mortality data belongs to its cited public sources.
