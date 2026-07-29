#!/usr/bin/env python3
"""Remap the dark-theme hardcoded hex colors in inline <style> blocks to the
paper palette, for the ~15 pages that still carry bespoke dark styling.
Dry-run by default; --apply to write."""
import re, sys, os

ROOT = "/Users/johnluke/Documents/Claude/Projects/MortalityIndex/Website"
APPLY = "--apply" in sys.argv

PAGES = ["atlas", "crime", "diseases", "cite", "coverage", "all", "heart-disease",
         "death-vs-money-vs-media", "death-vs-flu", "death-vs-vaccination",
         "death-vs-time-of-day", "death-vs-day-of-week", "death-vs-abortion",
         "death-vs-decade", "death-vs-season"]

# dark hex -> paper hex
MAP = {
    "#0e0f12": "#EDE8DE", "#0e1016": "#EDE8DE",
    "#16181d": "#F4EFE6", "#12141a": "#F4EFE6", "#141822": "#F4EFE6",
    "#151821": "#F4EFE6", "#0c0d11": "#F4EFE6", "#141720": "#F4EFE6", "#121722": "#F4EFE6",
    "#0b0c10": "#E4DED2", "#0a0b0e": "#E4DED2", "#0d0f15": "#E4DED2",
    "#1b1e24": "#E4DED2", "#1b1f27": "#E4DED2",
    "#0d0e12": "#E4DED2", "#14161c": "#F4EFE6", "#1a1d25": "#F4EFE6",
    "#1e2028": "#E4DED2", "#242832": "#F4EFE6", "#2a2e37": "#E4DED2",
    "#0f172a": "#E4DED2", "#111": "#1E1B18", "#1a1a1a": "#1E1B18",
    "#1f2937": "#E4DED2",
    "#26303a": "#C6BEAF", "#2a2d35": "#C6BEAF", "#1e2130": "#C6BEAF",
    "#1d2230": "#C6BEAF", "#2e3642": "#C6BEAF", "#3c4150": "#C6BEAF",
    "#3a3d46": "#C6BEAF", "#3a3e48": "#C6BEAF",
    "#e9eaee": "#1E1B18", "#eee": "#E4DED2",
    "#c9cdd6": "#3A342D",
    "#b0b5c1": "#6A6459",
    "#9aa1ae": "#8C8478", "#8a8f9b": "#8C8478", "#8b93a1": "#8C8478",
    "#6c7280": "#8C8478", "#6e7585": "#8C8478", "#66707f": "#8C8478",
    "#e63946": "#C33A34",
    # white text on former dark panels -> ink (word-boundary handled below)
    "#ffffff": "#1E1B18", "#fff": "#1E1B18",
}
# longest-first so #ffffff matches before #fff, #0e1016 before #0e...
KEYS = sorted(MAP, key=len, reverse=True)
PAT = re.compile("(" + "|".join(re.escape(k) for k in KEYS) + r")\b", re.IGNORECASE)

def remap(text):
    n = 0
    def sub(m):
        nonlocal n
        n += 1
        return MAP[m.group(1).lower()]
    return PAT.sub(sub, text), n

total = 0
for p in PAGES:
    f = os.path.join(ROOT, p, "index.html")
    if not os.path.exists(f):
        print(f"  MISS  {p}")
        continue
    with open(f, encoding="utf-8") as fh:
        t = fh.read()
    nt, n = remap(t)
    total += n
    print(f"  {'EDIT' if APPLY else 'plan'}  {p}: {n} colors remapped")
    if APPLY and n:
        with open(f, "w", encoding="utf-8") as fh:
            fh.write(nt)

print(f"\nTotal: {total} color refs {'remapped' if APPLY else 'to remap'}." +
      ("" if APPLY else "  (dry run — --apply to write)"))
