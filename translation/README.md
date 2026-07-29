# MortalityIndex — translation workspace

Batch-by-batch English → Spanish (Latin American). One file per page.

## Structure
- `en-source.md` — full English master (all 89 pages + shared UI), regenerate with `Website/scripts/extract-en-copy.py`.
- `en/<slug>.md` — English, split per page (for side-by-side review).
- `es/<slug>.md` — **Spanish, per page** — the deliverable. Same roles/order as `en/`.
- `es/_shared-ui.md` — nav + footer (shows on every page).

`<slug>` = the page folder (`death-vs-country`), `home` for `/`.

## Register (locked)
Neutral **Latin American** Spanish, reader addressed as **tú**. Punchy, specific, POV intact, no sensationalizing. Numbers/names/cited figures unchanged. `WHO` kept as-is; `ONU` for the UN. Client-approved calibration:
- "A 30-year gap between countries." → «Treinta años de diferencia entre países.»
- "…but it closely reflects where you were born." → «…pero refleja con inquietante precisión dónde naciste.»
- "It has a body count." → «Y ese error cuesta vidas.»

## Open decisions (please confirm — they apply site-wide)
1. **"Death vs" → «Muerte vs»** (what I used) vs «Comparaciones» / «La muerte frente a». Affects nav + ~40 page titles.
2. **Self-reference**: "the Index" rendered as **«MortalityIndex»** (home). Alt: «el Índice».
3. **Number formatting**: prose uses Spanish style (`86,8` · `100 000` · `42 %`). The charts still render English style (`86.8` · `100,000`) from JS. Decide whether to localize the charts too (`Intl.NumberFormat('es-419')`) so prose and charts match.
4. **Headline numerals**: spelled-out («Treinta años…», «Veinte años…») to match the approved sample, vs numeral («30 años…», «20 años…») which scans faster. Pick a house style.

## Progress — 12 pages + shared UI done
Core + world/geography cluster:
- [x] `_shared-ui` (nav + footer)
- [x] `about` (manifesto)
- [x] `home`
- [x] `death-vs-country`
- [x] `death-vs-county`
- [x] `causes-by-country`
- [x] `dangerous-countries`
- [x] `leading-causes`

Flagship narrative-gap cluster:
- [x] `funding-deaths-news`
- [x] `anomalies`
- [x] `death-vs-news`
- [x] `death-vs-funding`
- [x] `atlas`

Disease deep-dives (static: SEO + section headers; hero/cards/notes come from the JS dictionary below):
- [x] `heart-disease` (full — this one carries inline content)
- [x] `cancer`
- [x] `stroke`
- [x] `alzheimers`
- [x] `diabetes`
- [x] `copd`
- [x] `drug-overdose`
- [x] `suicide`
- [x] `firearm-deaths`
- [x] `motor-vehicle`

**22 pages + shared UI done. ~67 pages left.**

## Important: the JS-data dictionary (required to finish disease/crime pages)
The disease and crime pages are template-driven. Their **hero, the four stat cards, the state-map and world-map notes, and cause names** are generated at runtime from:
- `Website/disease-page.js` — the template strings ("US deaths / year", "Four forces behind the maps above", etc.)
- `Website/disease-state-data.js` — the rich per-cause `note:` analysis (the real substance)
- `Website/disease-world-data.js` — world labels
- `Website/data.js` — cause names + the funding/deaths/news figures

Translating these ~4 files once covers the dynamic content for **all ~20 disease/crime pages** at once, plus the ~157 nav item descriptions. This is its own batch — it's editing JS string values, not per-page `.md`.

**Next batches:**
1. Crime pages (`homicide`, `aggravated-assault`, `robbery`, `rape`, `burglary`, `motor-vehicle-theft`, `drug-offenses`, `incarceration`) — thin, like the disease pages.
2. Remaining `death-vs-*` prose pages (~40) — the meaty ones.
3. Utility/landing pages (`diseases`, `crime`, `coverage`, `cite`, `all`).
4. The JS-data dictionary (above).

> `atlas` has two `[…]` placeholders where the English source itself is blank (JS-injected numbers) — fill from the live page when building `/es/`.
