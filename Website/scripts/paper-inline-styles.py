#!/usr/bin/env python3
"""
Re-theme the dark hardcoded colors inside each page's inline <style> block
to the paper palette. Only touches text within <style>...</style> so page
JS/data colors are untouched. Dry-run by default; --apply to write.
"""
import os, re, sys

ROOT = "/Users/johnluke/Documents/Claude/Projects/MortalityIndex/Website"
APPLY = "--apply" in sys.argv

# dark grays / old-accent -> paper. Chart data hues (blue/green/purple/orange)
# are deliberately left alone.
MAP = {
    # deepest backgrounds -> paper
    "#0e0f12": "#EDE8DE", "#0b0c10": "#EDE8DE", "#0a0b0e": "#EDE8DE",
    "#0c0d11": "#EDE8DE", "#0d0f15": "#EDE8DE", "#0e1016": "#EDE8DE",
    "#0a0c10": "#EDE8DE",
    # panels / cards -> paper-warm
    "#12141a": "#F4EFE6", "#141822": "#F4EFE6", "#141720": "#F4EFE6",
    "#121722": "#F4EFE6", "#16181d": "#F4EFE6", "#131620": "#F4EFE6",
    "#151821": "#F4EFE6", "#1b1f27": "#F4EFE6", "#1a1f29": "#F4EFE6",
    "#12141b": "#F4EFE6", "#131a24": "#F4EFE6",
    # tracks -> paper-shade
    "#1b1e24": "#E4DED2", "#1b1d23": "#E4DED2", "#1a1d23": "#E4DED2",
    "#1e2130": "#E4DED2",
    # borders -> line
    "#2a2d35": "#C6BEAF", "#26303a": "#C6BEAF", "#2e3642": "#C6BEAF",
    "#3c4150": "#C6BEAF", "#3a3d46": "#C6BEAF", "#2e303a": "#C6BEAF",
    "#1d2230": "#C6BEAF", "#3a3e48": "#C6BEAF", "#2b2f38": "#C6BEAF",
    # light text -> ink shades
    "#ffffff": "#1E1B18", "#fff": "#1E1B18",
    "#e9eaee": "#1E1B18", "#e6e8ee": "#1E1B18", "#eee": "#1E1B18",
    "#c9cdd6": "#3A342D", "#b0b5c1": "#3A342D",
    "#9aa1ae": "#6A6459", "#8a8f9b": "#6A6459", "#8b93a1": "#8C8478",
    "#6c7280": "#8C8478", "#6e7585": "#8C8478",
    # old accent red -> paper accent
    "#e63946": "#C33A34", "#c92c39": "#A22E28", "#ff5a68": "#C33A34",
}

def remap(css):
    def sub(m):
        hexv = m.group(0).lower()
        return MAP.get(hexv, m.group(0))
    # match #rgb or #rrggbb (word-boundary-ish)
    return re.sub(r"#[0-9a-fA-F]{3}\b|#[0-9a-fA-F]{6}\b", sub, css)

def process(html):
    changed = 0
    def style_sub(m):
        nonlocal changed
        inner = m.group(1)
        new = remap(inner)
        if new != inner:
            changed += 1
        return "<style>" + new + "</style>"
    out = re.sub(r"<style>(.*?)</style>", style_sub, html, flags=re.DOTALL)
    return out, changed

pages = []
for dirpath, _, files in os.walk(ROOT):
    if "april-2025-website" in dirpath or "node_modules" in dirpath:
        continue
    if "index.html" in files:
        pages.append(os.path.join(dirpath, "index.html"))

total = 0
for p in sorted(pages):
    with open(p, encoding="utf-8") as fh:
        html = fh.read()
    if "<style>" not in html:
        continue
    out, changed = process(html)
    if changed and out != html:
        # count how many hex swaps happened
        before = sum(html.count(k) for k in MAP)
        rel = os.path.relpath(os.path.dirname(p), ROOT)
        print(f"  {'EDIT' if APPLY else 'PLAN'}  {rel}  ({before} dark refs in <style>)")
        total += 1
        if APPLY:
            with open(p, "w", encoding="utf-8") as fh:
                fh.write(out)

print(f"\n{'Applied' if APPLY else 'Would edit'} {total} inline-style pages." + ("" if APPLY else "  (re-run with --apply)"))
