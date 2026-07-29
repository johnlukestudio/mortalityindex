#!/usr/bin/env python3
"""
Extract the visible English copy from every page into one translation-ready
Markdown file. Each string is labelled with its role (H1, Lede, Card body,
SEO title, etc.) so a translation can be mapped straight back to the page.

Output -> MortalityIndex/translation/en-source.md
Note: shared nav/footer/chart-label strings live in viz.js/data.js and are
listed in their own section at the top (they are injected by JS, not in the
page HTML).
"""
import os, re
from bs4 import BeautifulSoup

ROOT = "/Users/johnluke/Documents/Claude/Projects/MortalityIndex/Website"
OUT_DIR = "/Users/johnluke/Documents/Claude/Projects/MortalityIndex/translation"
OUT = os.path.join(OUT_DIR, "en-source.md")
os.makedirs(OUT_DIR, exist_ok=True)

# leaf content elements to emit
BLOCK_TAGS = {"h1","h2","h3","h4","h5","h6","p","li","blockquote","figcaption","summary","dt","dd","button"}
CLASS_ROLE = {
    "kicker":"Kicker", "lede":"Lede", "sub":"Sub", "name":"Card title", "ratio":"Card stat",
    "body":"Card body", "rl":"Link title", "rd":"Link desc", "lab":"Label", "m-quote":"Pull quote",
    "closer":"Closer", "m-kicker":"Kicker", "sc-claim":"Claim", "sc-label":"Field label",
    "sc-text":"Field text", "sc-status":"Status", "cs-label":"Label",
}
TAG_ROLE = {"h1":"H1","h2":"H2","h3":"H3","h4":"H4","h5":"H5","h6":"H6",
            "p":"Paragraph","li":"List item","blockquote":"Pull quote","figcaption":"Caption",
            "summary":"Toggle","button":"Button","dt":"Term","dd":"Definition"}

def role_of(el):
    classes = el.get("class") or []
    for c in classes:
        if c in CLASS_ROLE:
            return CLASS_ROLE[c]
    return TAG_ROLE.get(el.name, el.name)

def is_emittable(el):
    if getattr(el, "name", None) is None:
        return False
    if el.name in BLOCK_TAGS:
        return True
    classes = el.get("class") or []
    return any(c in CLASS_ROLE for c in classes)

def clean(t):
    return re.sub(r"\s+", " ", t).strip()

def extract_page(path):
    with open(path, encoding="utf-8") as fh:
        soup = BeautifulSoup(fh.read(), "html.parser")
    for bad in soup(["script","style","svg","noscript"]):
        bad.decompose()

    rows = []
    # SEO / social
    if soup.title and clean(soup.title.get_text()):
        rows.append(("SEO title", clean(soup.title.get_text())))
    def meta(attr, val, label):
        m = soup.find("meta", attrs={attr: val})
        if m and m.get("content"):
            rows.append((label, clean(m["content"])))
    meta("name","description","SEO description")
    meta("property","og:title","Social title")
    meta("property","og:description","Social description")

    # body prose: emit leaf content blocks in document order
    scope = soup.find(class_="wrap") or soup.body or soup
    seen_ids = set()
    for el in scope.find_all(True):
        if not is_emittable(el):
            continue
        # leaf test: no emittable descendant
        if any(is_emittable(d) for d in el.find_all(True)):
            continue
        # skip if inside the JS-injected nav / tooltip
        if el.find_parent(id="sitenav") or el.find_parent(class_="tooltip"):
            continue
        txt = clean(el.get_text(" "))
        if not txt or len(txt) < 2:
            continue
        key = (role_of(el), txt)
        if key in seen_ids:
            continue
        seen_ids.add(key)
        rows.append((role_of(el), txt))
    return rows

def slug_of(path):
    rel = os.path.relpath(os.path.dirname(path), ROOT)
    return "/" if rel == "." else "/" + rel + "/"

# gather pages
pages = []
for dp, _, files in os.walk(ROOT):
    if "april-2025-website" in dp or "node_modules" in dp:
        continue
    if "index.html" in files:
        pages.append(os.path.join(dp, "index.html"))

PRIORITY = ["/", "/about/", "/funding-deaths-news/", "/anomalies/", "/death-vs-news/",
    "/death-vs-funding/", "/atlas/", "/dangerous-countries/", "/causes-by-country/",
    "/death-vs-country/", "/death-vs-county/", "/leading-causes/"]
def sortkey(p):
    s = slug_of(p)
    return (PRIORITY.index(s) if s in PRIORITY else len(PRIORITY), s)
pages.sort(key=sortkey)

# build markdown
lines = []
lines.append("# MortalityIndex — English source copy (for Spanish translation)\n")
lines.append("Each string is labelled with its role so the translation maps back to the page. "
             "Keep numbers, names, and cited figures unchanged. Preserve the voice: punchy, specific, "
             "no hedging, no em dashes. Translate meaning, not words.\n")
lines.append(f"**{len(pages)} pages.** Priority pages first, then alphabetical.\n")
lines.append("> Not included here: the shared nav, footer, chart labels, cause names, and tooltips "
             "(injected by `viz.js` / `disease-page.js` / `data.js`). Those translate once into a shared "
             "dictionary; ask and they'll be added as a separate section.\n")
lines.append("---\n")

# table of contents
lines.append("## Contents\n")
for p in pages:
    s = slug_of(p)
    anchor = s.strip("/").replace("/","-") or "home"
    lines.append(f"- [{s}](#{anchor})")
lines.append("\n---\n")

for p in pages:
    s = slug_of(p)
    anchor = s.strip("/").replace("/","-") or "home"
    rows = extract_page(p)
    lines.append(f'<a id="{anchor}"></a>\n')
    lines.append(f"## {s}\n")
    if not rows:
        lines.append("_(no extractable prose)_\n")
        continue
    for role, txt in rows:
        lines.append(f"- **{role}:** {txt}")
    lines.append("")  # blank line between pages

with open(OUT, "w", encoding="utf-8") as fh:
    fh.write("\n".join(lines) + "\n")

# stats
total_strings = sum(1 for l in lines if l.startswith("- **"))
print(f"Wrote {OUT}")
print(f"{len(pages)} pages, ~{total_strings} strings, {os.path.getsize(OUT)//1024} KB")
