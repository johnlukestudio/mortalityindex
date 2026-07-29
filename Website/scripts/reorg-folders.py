#!/usr/bin/env python3
"""
Reorganize MortalityIndex into pretty URLs: each content page `foo.html`
becomes `foo/index.html`, internal links become `/foo/`, assets become
root-relative, and a redirect stub is left at `foo.html`.

Dry-run by default. Pass --apply to write.
"""
import os, re, sys, shutil

ROOT = "/Users/johnluke/Documents/Claude/Projects/MortalityIndex/Website"
APPLY = "--apply" in sys.argv

# Pages that STAY at root (not converted to folders)
KEEP_AT_ROOT = {
    "index.html",            # home
    "404.html",              # error page
    "index-editorial-v2.html",  # backup, unlinked
    "funding-vs-death.html",     # existing redirect stub
    "funding-vs-treatment.html", # existing redirect stub
}

# Root-relative-ize these asset references (attribute-based)
ASSETS = [
    "styles.css", "viz.js", "data.js", "favicon.svg", "mi-logo.svg",
    "atlas-data.js", "country-metrics.js", "country-fertility.js",
    "crime-state-data.js", "crime-world-data.js", "disease-page.js",
    "disease-state-data.js", "disease-world-data.js", "peer-countries.js",
    "trend-data.js", "JOHNLUKE.svg",
]

all_html = sorted(f for f in os.listdir(ROOT)
                  if f.endswith(".html") and os.path.isfile(os.path.join(ROOT, f)))
convert = [f for f in all_html if f not in KEEP_AT_ROOT]
CONVERT_SLUGS = [f[:-5] for f in convert]

def rewrite_assets(text):
    for name in ASSETS:
        # src="name" / href="name"  ->  /name   (skip if already /name)
        text = re.sub(r'((?:src|href)=")(?!/)' + re.escape(name) + r'(")',
                      r'\1/' + name + r'\2', text)
        text = re.sub(r"((?:src|href)=')(?!/)" + re.escape(name) + r"(')",
                      r"\1/" + name + r"\2", text)
    return text

def rewrite_links(text):
    # index.html -> /
    text = re.sub(r'(["\'])/?index\.html(["\'])', r'\1/\2', text)
    text = re.sub(r'(["\'])/?index\.html#', r'\1/#', text)
    # each converted slug: "foo.html" or "/foo.html" or "foo.html#x" -> "/foo/"
    for s in CONVERT_SLUGS:
        text = re.sub(
            r'(["\'])/?' + re.escape(s) + r'\.html((?:#[\w-]+)?)(["\'])',
            lambda m: m.group(1) + "/" + s + "/" + (m.group(2) or "") + m.group(3),
            text,
        )
    return text

def stub(slug):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="robots" content="noindex, follow" />
<title>Moved &middot; MortalityIndex</title>
<link rel="canonical" href="/{slug}/" />
<meta http-equiv="refresh" content="0; url=/{slug}/" />
<script>location.replace("/{slug}/");</script>
</head>
<body><p>This page has moved to <a href="/{slug}/">/{slug}/</a>.</p></body>
</html>
"""

def process_page_content(text, slug):
    text = rewrite_assets(text)
    text = rewrite_links(text)
    # absolute canonical / og:url for this page's own slug
    text = text.replace(f"mortalityindex.com/{slug}.html", f"mortalityindex.com/{slug}/")
    return text

# ---- 1. Convert content pages ----
print(f"{'APPLY' if APPLY else 'DRY-RUN'} · converting {len(convert)} pages\n")
for f in convert:
    slug = f[:-5]
    src = os.path.join(ROOT, f)
    with open(src, encoding="utf-8") as fh:
        content = fh.read()
    new_content = process_page_content(content, slug)
    folder = os.path.join(ROOT, slug)
    dest = os.path.join(folder, "index.html")
    if APPLY:
        os.makedirs(folder, exist_ok=True)
        with open(dest, "w", encoding="utf-8") as fh:
            fh.write(new_content)
        with open(src, "w", encoding="utf-8") as fh:
            fh.write(stub(slug))
if not APPLY:
    print(f"  would create {len(convert)} folders + rewrite links, and replace each root file with a redirect stub")

# ---- 2. Rewrite shared JS (viz.js, data.js) link targets ----
for jsf in ["viz.js", "data.js"]:
    p = os.path.join(ROOT, jsf)
    if not os.path.exists(p):
        continue
    with open(p, encoding="utf-8") as fh:
        t = fh.read()
    nt = rewrite_links(t)
    changed = (nt != t)
    print(f"  {jsf}: {'CHANGED' if changed else 'unchanged'}")
    if APPLY and changed:
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(nt)

# ---- 3. Rewrite pages that stay at root (home, 404) ----
for rootf in ["index.html", "404.html"]:
    p = os.path.join(ROOT, rootf)
    if not os.path.exists(p):
        continue
    with open(p, encoding="utf-8") as fh:
        t = fh.read()
    nt = rewrite_assets(rewrite_links(t))
    changed = (nt != t)
    print(f"  {rootf}: {'CHANGED' if changed else 'unchanged'}")
    if APPLY and changed:
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(nt)

# ---- 4. Update existing stubs' targets + sitemap ----
for stubf in ["funding-vs-death.html", "funding-vs-treatment.html"]:
    p = os.path.join(ROOT, stubf)
    if not os.path.exists(p):
        continue
    with open(p, encoding="utf-8") as fh:
        t = fh.read()
    nt = rewrite_links(t)
    if APPLY and nt != t:
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(nt)
    print(f"  {stubf}: {'CHANGED' if nt != t else 'unchanged'}")

sm = os.path.join(ROOT, "sitemap.xml")
if os.path.exists(sm):
    with open(sm, encoding="utf-8") as fh:
        t = fh.read()
    nt = t
    nt = re.sub(r'(mortalityindex\.com)/index\.html', r'\1/', nt)
    for s in CONVERT_SLUGS:
        nt = nt.replace(f"mortalityindex.com/{s}.html", f"mortalityindex.com/{s}/")
    print(f"  sitemap.xml: {'CHANGED' if nt != t else 'unchanged'}")
    if APPLY and nt != t:
        with open(sm, "w", encoding="utf-8") as fh:
            fh.write(nt)

print("\nDone." + ("" if APPLY else "  (dry run — re-run with --apply)"))
