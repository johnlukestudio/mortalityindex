#!/usr/bin/env python3
"""Split translation/en-source.md into per-page files translation/en/<slug>.md."""
import os, re

SRC = "/Users/johnluke/Documents/Claude/Projects/MortalityIndex/translation/en-source.md"
OUT = "/Users/johnluke/Documents/Claude/Projects/MortalityIndex/translation/en"
os.makedirs(OUT, exist_ok=True)

text = open(SRC, encoding="utf-8").read()
# split on level-2 headings, keep heading with its block
parts = re.split(r"\n(?=## )", text)
made = 0
for part in parts:
    m = re.match(r"## (.+)", part)
    if not m:
        continue
    head = m.group(1).strip()
    if head.lower().startswith("contents"):
        continue
    if head.lower().startswith("shared interface"):
        slug = "_shared-ui"
    elif head == "/":
        slug = "home"
    elif head.startswith("/"):
        slug = head.strip("/").replace("/", "-")
    else:
        continue
    body = "# " + head + "\n\n" + part.split("\n", 1)[1].strip() + "\n"
    with open(os.path.join(OUT, f"{slug}.md"), "w", encoding="utf-8") as fh:
        fh.write(body)
    made += 1
print(f"Wrote {made} English per-page files -> {OUT}")
