"""Compare two smoke outputs by visible text and tag counts, ignoring attribute and whitespace formatting.

Usage: python -I compare.py before.txt after.txt

Exits 1 when the visible text, the section order or the number of sections differs (tag-count changes alone only print).
"""
import re
import sys
from collections import Counter

# check_all.py runs this with python -I, which ignores PYTHONUTF8: on a cp1252 Windows console a diff line with a
# character such as → crashed the script, so the rest of the diff was lost.
sys.stdout.reconfigure(encoding="utf-8", errors="replace")


def sections(path):
    text = open(path, encoding="utf-8").read()
    parts = re.split(r"^(### .*|--[a-z\"' ].*--)$", text, flags=re.M)
    return {(parts[i], i): parts[i + 1] for i in range(1, len(parts) - 1, 2)}, parts


def visible(html):
    html = re.sub(r"<svg.*?</svg>", "", html, flags=re.S)
    t = re.sub(r"<[^>]+>", "\n", html)
    return [x.strip() for x in t.split("\n") if x.strip()]


def tags(html):
    return Counter(re.findall(r"<([a-z0-9]+)[ >]", html))


a, pa = sections(sys.argv[1]); b, pb = sections(sys.argv[2])
bad = 0
for ((ka, ia), ta), ((kb, ib), tb) in zip(a.items(), b.items()):
    va, vb = visible(ta), visible(tb)
    if ka != kb:
        print("SECTION ORDER DIFFERS:", ka, kb); bad += 1; continue
    if va != vb:
        bad += 1
        print(f"TEXT DIFFERS in {ka!r}:")
        sa, sb = set(va), set(vb)
        for x in [x for x in va if x not in sb][:4]: print("  - before only:", x[:140])
        for x in [x for x in vb if x not in sa][:4]: print("  + after only: ", x[:140])
    elif tags(ta) != tags(tb):
        d = tags(ta) - tags(tb), tags(tb) - tags(ta)
        print(f"tag counts differ in {ka!r}: before-only {dict(d[0])} after-only {dict(d[1])}")
if len(a) != len(b):  # zip above stops at the shorter list, so added or lost sections need their own check
    bad += 1
    print(f"SECTION COUNT DIFFERS: {len(a)} before, {len(b)} after")
print("sections compared:", min(len(a), len(b)), "| differences:", bad)
sys.exit(1 if bad else 0)
