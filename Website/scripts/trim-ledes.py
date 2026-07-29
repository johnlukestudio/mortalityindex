#!/usr/bin/env python3
"""
trim-ledes.py — for each root-level HTML page with a multi-sentence
<p class="lede">, keep the first sentence as the lede and move the
remainder to a <p class="lede small"> placed right after the first
<div class="chart-card"> block.

Skips:
  - pages with no <p class="lede">
  - pages where the lede is already single-sentence
  - pages with no <div class="chart-card">
  - pages where the chart-card div doesn't balance (defensive)
  - pages inside subdirectories (april-2025-website/, index-variants/, etc.)

Run: python3 scripts/trim-ledes.py [--apply]
Without --apply, just prints what would change.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APPLY = "--apply" in sys.argv

# Match the FIRST <p class="lede"> block (not "lede small")
LEDE_RE = re.compile(
    r'(<p\s+class="lede"(?![^"]*\bsmall\b)[^>]*>)(.*?)(</p>)',
    re.DOTALL,
)

# Find a sentence boundary: "." optionally followed by inline tags, then whitespace, then a capital
# This skips inline </strong>, </em>, etc. that may sit immediately after the period.
SENTENCE_END = re.compile(
    r'\.(\s*</[a-z]+>)*(\s*<[a-z][^>]*>)*\s+(?=[A-Z])',
)


def split_first_sentence(inner: str):
    """Return (first_sentence, remainder) trimmed, or None if single sentence."""
    text = inner.strip()
    m = SENTENCE_END.search(text)
    if not m:
        return None
    cut = m.start() + 1  # include the period itself
    first = text[:cut].strip()
    rest = text[cut:].strip()
    if len(rest) < 20:
        return None
    return first, rest


def find_chart_card_close(text: str, search_from: int):
    """Return the index just past </div> for the first <div class="chart-card">
    found at-or-after search_from. Balance-counts nested divs."""
    open_re = re.compile(r'<div\s+class="chart-card"[^>]*>')
    m = open_re.search(text, search_from)
    if not m:
        return None
    pos = m.end()
    depth = 1
    div_open = re.compile(r'<div\b', re.IGNORECASE)
    div_close = re.compile(r'</div>', re.IGNORECASE)
    while pos < len(text) and depth > 0:
        no = div_open.search(text, pos)
        nc = div_close.search(text, pos)
        if not nc:
            return None
        if no and no.start() < nc.start():
            depth += 1
            pos = no.end()
        else:
            depth -= 1
            pos = nc.end()
    return pos if depth == 0 else None


def transform(filepath: Path):
    text = filepath.read_text()
    m = LEDE_RE.search(text)
    if not m:
        return ("skip", "no .lede paragraph")
    inner = m.group(2)
    split = split_first_sentence(inner)
    if not split:
        return ("skip", "single-sentence lede")
    first, rest = split

    chart_close = find_chart_card_close(text, m.end())
    if chart_close is None:
        return ("skip", "no balanced chart-card found after lede")

    # Build replacement: lede with just first sentence
    new_lede = f'{m.group(1)}{first}{m.group(3)}'

    # Build the post-chart paragraph
    indent = "\n\n  "
    tail_p = f'{indent}<p class="lede small">{rest}</p>'

    # Apply replacements: first the post-chart insertion (do it from right to left so positions stay stable)
    # 1. Insert tail_p at chart_close
    new_text = text[:chart_close] + tail_p + text[chart_close:]
    # 2. Now replace the lede block (positions are still valid because chart_close > m.end())
    new_text = new_text[:m.start()] + new_lede + new_text[m.end():]

    if APPLY:
        filepath.write_text(new_text)

    return ("change", f"trimmed {len(inner)} → {len(first)} chars; tail moved {len(rest)} chars")


def main():
    files = sorted(p for p in ROOT.glob("*.html") if p.is_file())
    changed = 0
    skipped = 0
    print(f"{'STATUS':<8}  FILE  REASON / DELTA")
    print("-" * 80)
    for fp in files:
        status, msg = transform(fp)
        if status == "change":
            changed += 1
            tag = "EDIT" if APPLY else "PLAN"
        else:
            skipped += 1
            tag = status
        print(f"{tag:<8}  {fp.name}  {msg}")
    print("-" * 80)
    print(f"changed: {changed}  skipped: {skipped}  total: {len(files)}")
    if not APPLY:
        print("\n(Dry run. Re-run with --apply to write changes.)")


if __name__ == "__main__":
    main()
