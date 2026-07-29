#!/usr/bin/env python3
"""
Point each page's og:image + twitter:image at its bespoke card in /og/.
Pages with a matching og-<slug>.png get it; everything else gets og-default.png.
"""
import os, re

ROOT = "/Users/johnluke/Documents/Claude/Projects/MortalityIndex/Website"
OGDIR = os.path.join(ROOT, "og")
BASE = "https://mortalityindex.com/og/"
VER = "?v=1"

available = {f[3:-4] for f in os.listdir(OGDIR) if f.startswith("og-") and f.endswith(".png")}
# match the existing shared og.png reference (any version, or none)
URL_RE = re.compile(r"https://mortalityindex\.com/og\.png(?:\?v=\d+)?")

def target_slug(folder_slug):
    if folder_slug == ".":          # home
        return "home"
    if folder_slug in available:
        return folder_slug
    return "default"

pages = []
for dp, _, files in os.walk(ROOT):
    if "april-2025-website" in dp or "node_modules" in dp:
        continue
    if "index.html" in files:
        pages.append(os.path.join(dp, "index.html"))

bespoke, fallback = 0, 0
for p in sorted(pages):
    folder = os.path.relpath(os.path.dirname(p), ROOT)
    slug = target_slug(folder)
    new_url = f"{BASE}og-{slug}.png{VER}"
    html = open(p, encoding="utf-8").read()
    if not URL_RE.search(html):
        continue
    html2 = URL_RE.sub(new_url, html)
    if html2 != html:
        open(p, "w", encoding="utf-8").write(html2)
        if slug == "default":
            fallback += 1
        else:
            bespoke += 1

print(f"Bespoke card wired: {bespoke} pages")
print(f"Default fallback:   {fallback} pages")
print(f"Total updated:      {bespoke + fallback} / {len(pages)}")
