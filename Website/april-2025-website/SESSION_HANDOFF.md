# MortalityIndex — Session Handoff

Work completed in a Cowork session, ready to hand off to Claude Code for follow-up, deploy, and verification.

## What changed

### 1. OG image redesigned

New editorial layout matching a reference design: dark background, kicker `GLOBAL · REAL DATA · REAL LIVES`, two-tone serif wordmark (red `Mortality` + white `Index`), three-line tagline `What actually ends human lives / looks almost nothing like / what we talk about.`, red rule, globe icon + `MortalityIndex.com` at bottom-left, halftone dotted Earth globe (orthographic projection centered on the Americas) on the right with a faint sphere shading and edge crop.

Files written:
- `og.png` (root, 1200x630, ~62 KB)
- `upload/og-image.png` (1200x630, ~62 KB)
- `upload/og-image.svg` (an earlier SVG version; the PNG is what social platforms actually serve)

Render script (Python + Pillow + global-land-mask):
- `outputs/render_og.py` from the Cowork session — copy into the repo as `scripts/render_og.py` if you want to keep it under version control. Run with `python3 scripts/render_og.py` after `pip install pillow global-land-mask --break-system-packages`.

### 2. Search Console: "Alternate page with proper canonical tag"

Root cause: every subpage's nav (rendered by `viz.js`) linked the brand and Home as `href="index.html"`, while the home page canonical is `https://mortalityindex.com/`. Google was reporting `/index.html` as a duplicate.

Fix: changed both occurrences in `upload/viz.js`:
- Brand link: `href="/"` (was `index.html`)
- Home nav item: `href: "/"` (was `index.html`)

`upload/viz.js` is the version that ships with the upload bundle. The deployed site appears to be served from the repo root, which has its own `viz.js` — verify whether the deployed `viz.js` has the same issue and apply the same fix there if so.

For belt-and-suspenders, add a 301 redirect on the host from `/index.html` to `/`. The exact rule depends on hosting:
- Netlify: `/_redirects` → `/index.html / 301!`
- Vercel: `vercel.json` redirects array
- Cloudflare Pages: `_redirects` (same syntax as Netlify)
- Apache: `RewriteRule ^index\.html$ / [R=301,L]`

### 3. OG meta tags integrated and cache-busted across all pages

Social platforms cache OG images aggressively by URL. To force re-fetch, the `og:image` and `twitter:image` URLs across the site now have `?v=2` appended.

- 5 pages in `upload/` (`index.html`, `funding-vs-treatment.html`, `funding-vs-death.html`, `cancer-subtypes.html`, `anomalies.html`) also got `og:image:type`, `og:image:secure_url`, and `og:image:alt` tags added.
- 82 root HTML pages updated to the cache-busted URL via:
  ```
  sed -i 's|https://mortalityindex.com/og\.png"|https://mortalityindex.com/og.png?v=2"|g' *.html
  ```
- Future redesigns should bump to `?v=3`, `?v=4`, etc.

### 4. `death-vs-infant.html` restructured

User feedback: too much paragraph at top, more visuals first; add a wealthy-vs-poor countries chart; add a vaccination-count vs infant-mortality scatter for wealthy countries; "OECD" is jargon, name the actual countries.

Changes applied to `death-vs-infant.html`:

- Cut the two long lede paragraphs to a single sentence so the four-stat strip is visible immediately under the headline.
- Headline updated: `Double the wealthy-country average` (was `Double the OECD average`).
- Lede now names the comparison set: "as a baby born in Japan, Germany, the UK, France, or Canada."
- Added new chart **Wealthy countries vs the rest of the world**: bar chart with 19 countries from Sierra Leone (76.6 per 1,000) down to Finland (1.8). Each row tagged with World Bank income tier (low income / lower middle / upper middle / wealthy). Data: World Bank Open Data 2022.
- Added new chart **Childhood vaccine doses by age 1 vs infant mortality**: scatter plot with 11 wealthy countries (US, Canada, UK, Germany, France, Sweden, Finland, Norway, Japan, Australia, New Zealand, Italy). Linear regression overlay with R² shown. Per the user's vaccine-nuance instruction, the chart caption explicitly notes the relationship is not causal, that wealthy-country IMR is driven mainly by preterm birth rate, maternal health, healthcare access, and how each country counts very-preterm live births, and that childhood vaccines prevent an estimated 4 to 5 million deaths a year worldwide.
- All in-body "OECD" replaced with plain language; "OECD" appears only once in the sources line, fully spelled out as "Organisation for Economic Co-operation and Development (OECD)."
- Sources paragraph compressed and moved below all charts.
- Page order: header → 4-stat strip → US vs other wealthy countries → Wealthy vs rest of world → US by race/ethnicity → Vaccine doses vs IMR scatter → Anomalies grid → sources.
- Verified rendering with jsdom: 4 stat cards, 11 country bars, 19 country bars, 5 race rows, scatter populates with 8 SVG groups, no JS errors.

## Project conventions to keep in mind

These are user preferences captured from earlier sessions. When iterating on this site, follow them:

- **No em dashes anywhere** (`—`, U+2014, `&mdash;`). En dashes for ranges like `2015–2024` are fine. Use commas, colons, periods, or middle dots (`·`) instead.
- **No emojis on the site.** SVG icons are fine; emoji characters are not.
- **Banned LLM-tell words**: delve, landscape, evolving, context, insight, nuanced, perspective, paradigm, comprehensive, framework, facet, dynamic, intricacies, holistic, iterative, synergy, confluence, pivotal, nuance, robust, transformative, underpinning, spectrum, trajectory, in-depth.
- **Banned phrases**: "at the core of", "a myriad of", "on a broader scale", "in the context of", "from a holistic perspective", "taking into account", "a dynamic interplay", "evolving over time", "a comprehensive overview", "intricacies involved", "a pivotal role", "underpinning principles", "the spectrum of", "transformative impact", "it's not about X, it's about Y", "while X is important, Y is even more crucial", "it's not about X, just Y".
- **Never synthesize or "directionally" fill data** to force visual parity. If real data isn't available for a chart row, leave it out.
- **Vaccines are complicated**. Vaccine pages must show benefits AND documented harms; do not frame as one-sided positive or negative. Already applied to the new vaccine scatter on the infant page.
- **Abortion is framed as a cause of death** on `death-vs-abortion.html`. Do not hedge with both-sides framing on that page.

## Repo layout note

There appear to be two parallel sets of HTML files:

- `upload/` — 5 pages (`index.html`, `funding-vs-treatment.html`, `funding-vs-death.html`, `cancer-subtypes.html`, `anomalies.html`) with their own `viz.js`, `data.js`, `styles.css`. May be an older bundle.
- Root — 82+ HTML pages including `index.html`, `anomalies.html`, all the `death-vs-*.html` pages, plus their own `viz.js`, `data.js`, `styles.css`. This appears to be the active deployed site.

Recommend: pick one as canonical and delete the other, or document why both exist. Right now the `viz.js` canonical fix was applied to `upload/viz.js` only — verify the root `viz.js` and apply the same fix if its nav also points to `index.html`.

## Suggested follow-up for Claude Code

1. Verify the deployed site at `https://mortalityindex.com` reflects these changes (check view-source for `og.png?v=2`).
2. Validate the OG image renders correctly in the platform debuggers:
   - Facebook: `https://developers.facebook.com/tools/debug/?q=https://mortalityindex.com/`
   - Twitter/X: `https://cards-dev.twitter.com/validator`
   - LinkedIn: `https://www.linkedin.com/post-inspector/`
3. After deploy, request re-validation in Search Console for any URLs flagged with "Alternate page with proper canonical tag."
4. Decide whether to consolidate `upload/` and root, or to document the split.
5. Apply the `viz.js` brand-link fix to the root `viz.js` if it still points to `index.html`.
6. Add a host-level 301 redirect from `/index.html` to `/`.
7. Consider committing the OG render script to the repo so the image can be regenerated reproducibly.
