# OG / social share images

24 Open Graph cards, 1200×630 PNG, paper aesthetic, rendered from
`scripts/make-og-images.py` (headless Chrome, real Fraunces + Inter).

To regenerate (all, or a subset by slug):

```
python3 scripts/make-og-images.py                 # all 24
python3 scripts/make-og-images.py home suicide    # just these
```

## Files → pages

| Image | Page | Points at |
|---|---|---|
| `og-default.png` | site-wide fallback | `/` (fallback) |
| `og-home.png` | Home | `/` |
| `og-about.png` | Manifesto | `/about/` |
| `og-funding-deaths-news.png` | Flagship | `/funding-deaths-news/` |
| `og-anomalies.png` | The Anomalies | `/anomalies/` |
| `og-death-vs-news.png` | Death vs News | `/death-vs-news/` |
| `og-death-vs-funding.png` | Death vs Funding | `/death-vs-funding/` |
| `og-atlas.png` | The Atlas | `/atlas/` |
| `og-dangerous-countries.png` | Most Dangerous Countries | `/dangerous-countries/` |
| `og-causes-by-country.png` | Causes by Country | `/causes-by-country/` |
| `og-death-vs-country.png` | Death vs Country | `/death-vs-country/` |
| `og-death-vs-county.png` | Death vs County | `/death-vs-county/` |
| `og-leading-causes.png` | Leading Cause by State | `/leading-causes/` |
| `og-suicide.png` | Suicide | `/suicide/` |
| `og-firearm-deaths.png` | Firearm deaths | `/firearm-deaths/` |
| `og-heart-disease.png` | Heart disease | `/heart-disease/` |
| `og-cancer.png` | Cancer | `/cancer/` |
| `og-drug-overdose.png` | Drug overdose | `/drug-overdose/` |
| `og-death-vs-infant.png` | Infant mortality | `/death-vs-infant/` |
| `og-homicide.png` | Homicide | `/homicide/` |
| `og-death-vs.png` | Death vs (section) | `/death-vs/` |
| `og-diseases.png` | Diseases (section) | `/diseases/` |
| `og-crime.png` | Crime (section) | `/crime/` |
| `og-deep-dives.png` | Deep Dives (section) | `/deep-dives/` |

## Wiring

Not yet wired into the pages — every page still points `og:image` /
`twitter:image` at the shared `/og.png?v=2`. To use these, each page's two
meta tags change to `https://mortalityindex.com/og/og-<slug>.png`. That is a
mechanical find-and-replace per page; ask and it can be scripted in one pass.
