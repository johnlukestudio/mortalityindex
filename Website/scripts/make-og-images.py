#!/usr/bin/env python3
"""
Generate 1200x630 Open Graph share cards for MortalityIndex in the paper
aesthetic, rendered to PNG via headless Chrome. Output -> Website/og/.
Usage: python3 scripts/make-og-images.py [slug ...]   (no args = all)
"""
import os, sys, subprocess, html

ROOT = "/Users/johnluke/Documents/Claude/Projects/MortalityIndex/Website"
OUT  = os.path.join(ROOT, "og")
SRC  = "/private/tmp/claude-501/-Users-johnluke-Documents-Claude-Projects-brandarchetypes--claude-worktrees-relaxed-varahamihira-1f1866/3338a495-3e2b-4069-9fab-bc5799d7e405/scratchpad/og_src"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

os.makedirs(OUT, exist_ok=True)
os.makedirs(SRC, exist_ok=True)

LOGO = open(os.path.join(ROOT, "mi-logo.svg"), encoding="utf-8").read()

# slug, kicker, headline (with <span class="m">accent</span>), subtitle
CARDS = [
  ("default", "MortalityIndex",
   'We are afraid of the <span class="m">wrong things</span>.',
   "Every cause of death, measured three ways: by research funding, by lives taken, by news coverage."),
  ("home", "What actually ends human lives",
   'The things we fear vs the things that <span class="m">kill us</span>.',
   "A live count, a spinning globe, and the gap between attention and death."),
  ("about", "The manifesto",
   'We are afraid of the wrong things. It has a <span class="m">body count</span>.',
   "Why MortalityIndex exists, and how it counts. Every figure cited."),
  ("funding-deaths-news", "The flagship",
   'Funding &middot; Deaths &middot; <span class="m">News coverage</span>.',
   "What we fund, what kills us, and what the media shows, on one chart."),
  ("anomalies", "The anomalies",
   'The ranking <span class="m">nobody sees</span>.',
   "Every cause of death, ranked by the gap between coverage and deaths."),
  ("death-vs-news", "Death vs News",
   'What the media shows vs what <span class="m">kills you</span>.',
   "Share of deaths against share of coverage, cause by cause."),
  ("death-vs-funding", "Death vs Funding",
   'Research dollars per <span class="m">life lost</span>.',
   "Where the money goes, against where the deaths actually are."),
  ("atlas", "The atlas",
   'Seven global overlays. <span class="m">One map</span>.',
   "How death rate tracks with the factors that shape it."),
  ("dangerous-countries", "The world &middot; Danger",
   'The most dangerous places to be <span class="m">alive</span>.',
   "Homicide and road deaths, per country. UNODC and WHO."),
  ("causes-by-country", "The world &middot; Cause of death",
   "Where you're born decides what <span class=\"m\">kills you</span>.",
   "Leading causes of death, by country income level. WHO."),
  ("death-vs-country", "Death vs Country",
   'A <span class="m">30-year gap</span> between countries.',
   "Life expectancy at birth, every country on one map. Japan ~85, Nigeria ~55."),
  ("death-vs-county", "Death vs County",
   'A <span class="m">20-year gap</span> inside one country.',
   "US life expectancy, from Colorado's peaks to the Dakota reservations."),
  ("leading-causes", "Leading cause of death",
   'Heart disease leads <span class="m">almost</span> everywhere.',
   "The #1 cause of death in every US state. Cancer leads in ten."),
  ("suicide", "Disease deep dive &middot; Suicide",
   'A Mountain West map, and a <span class="m">firearm story</span>.',
   "49,000 US deaths a year. Where, and why."),
  ("firearm-deaths", "Firearm deaths",
   'Why the US is the <span class="m">outlier</span>.',
   "47,000 deaths a year: homicide, suicide, and accidents."),
  ("heart-disease", "Disease deep dive &middot; Heart disease",
   'The #1 killer in <span class="m">41 states</span>.',
   "702,000 US deaths a year, mapped state by state."),
  ("cancer", "Disease deep dive &middot; Cancer",
   '<span class="m">609,000</span> deaths, mapped.',
   "The second-leading US killer, concentrated in Appalachia and the South."),
  ("drug-overdose", "Disease deep dive &middot; Overdose",
   '<span class="m">105,000</span>. The fentanyl era.',
   "The overdose map of America, by drug class and by state."),
  ("death-vs-infant", "Death vs Infant",
   'Twice the <span class="m">OECD average</span>.',
   "US infant mortality: 5.6 deaths per 1,000 live births."),
  ("homicide", "Crime &middot; Homicide",
   'The US at <span class="m">4&ndash;8&times;</span> its peers.',
   "19,800 US homicides a year, against comparable democracies."),
  ("death-vs", "The comparisons",
   'Death vs <span class="m">everything</span>.',
   "Every cause of death against funding, news, money, and time."),
  ("diseases", "The diseases",
   'Every cause, <span class="m">mapped</span>.',
   "Per-cause mortality maps, state by state and worldwide."),
  ("crime", "The crime section",
   'Violence, by the <span class="m">numbers</span>.',
   "Homicide, assault, robbery, and more, mapped and ranked."),
  ("deep-dives", "Deep dives",
   'Cross-cutting <span class="m">analyses</span>.',
   "Subtype dissections, anomalies, and the maps that scope it all."),
]

TEMPLATE = """<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://use.typekit.net" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://use.typekit.net/kdx4ebb.css">
<style>
  * {{ margin:0; padding:0; box-sizing:border-box; }}
  html, body {{ width:1200px; height:630px; }}
  .card {{
    width:1200px; height:630px; background:#EDE8DE;
    padding:70px 80px; display:flex; flex-direction:column;
    font-family:'Inter',-apple-system,'Helvetica Neue',sans-serif;
    overflow:hidden; position:relative;
  }}
  .logo {{ height:34px; width:auto; display:block; }}
  .kicker {{
    font-size:19px; letter-spacing:0.22em; text-transform:uppercase; font-weight:600;
    color:#8C8478; margin-top:46px; display:flex; align-items:center; gap:15px;
  }}
  .kicker::before {{ content:""; width:38px; height:2px; background:#C33A34; display:inline-block; }}
  .headline {{
    font-family:'corsario-variable','Fraunces','Georgia',serif; font-weight:600;
    font-size:{fs}px; line-height:1.03; letter-spacing:-0.02em; color:#1E1B18;
    margin-top:26px; max-width:17ch;
  }}
  .headline .m {{ color:#C33A34; }}
  .spacer {{ flex:1; }}
  .sub {{ font-size:26px; line-height:1.42; color:#6A6459; max-width:42ch; font-weight:400; }}
  .foot {{
    display:flex; justify-content:space-between; align-items:center;
    margin-top:30px; padding-top:26px; border-top:1px solid #C6BEAF;
  }}
  .url {{ font-size:23px; font-weight:600; color:#1E1B18; letter-spacing:0.005em; }}
  .studio {{ font-size:17px; color:#8C8478; font-weight:500; }}
</style></head>
<body><div class="card">
  {logo}
  <div class="kicker">{kicker}</div>
  <h1 class="headline">{headline}</h1>
  <div class="spacer"></div>
  <div class="sub">{sub}</div>
  <div class="foot"><span class="url">mortalityindex.com</span><span class="studio">A John Luke Studio project</span></div>
</div></body></html>"""

def render(slug, kicker, headline, sub):
    # shrink font for long headlines so they never clip
    plain = headline.replace('<span class="m">','').replace('</span>','')
    fs = 82 if len(plain) <= 26 else 74 if len(plain) <= 40 else 66
    doc = TEMPLATE.format(logo=LOGO, kicker=kicker, headline=headline, sub=sub, fs=fs)
    src = os.path.join(SRC, f"{slug}.html")
    out = os.path.join(OUT, f"og-{slug}.png")
    open(src, "w", encoding="utf-8").write(doc)
    subprocess.run([
        CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
        "--no-sandbox", "--window-size=1200,630",
        "--virtual-time-budget=7000",
        f"--screenshot={out}", f"file://{src}"
    ], check=True, capture_output=True)
    return out, os.path.getsize(out)

want = set(sys.argv[1:])
made = 0
for slug, kicker, headline, sub in CARDS:
    if want and slug not in want:
        continue
    out, size = render(slug, kicker, headline, sub)
    print(f"  og-{slug}.png  ({size//1024} KB)")
    made += 1
print(f"\nRendered {made} OG cards -> {OUT}")
