"""Scaffold a new report-builder pack.

Usage: python -I new_pack.py <name> --title "Report title builder" --subtitle "One line" [--into <folder>]

Writes <folder>/<name>/pack.json and extract.py. <folder> is --into, else <Research>/builder-packs/ when the Research
folder is found (packpaths.py: RB_RESEARCH, or this builder sitting at <Research>/tools/report-builder), else packs/ here.
Private packs belong in the Research folder; packs/ holds only the packs that ship with the builder. Writes (a skeleton to fill in). The manifest is valid as written (every type
names a role, the Console design is on); the build refuses until the extractor returns cards (validate_pack.py),
so a half-mapped pack can't be published by accident. Jira keys are no longer used; add "jira" by hand if ever needed.
"""
import argparse
import importlib.util
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ap = argparse.ArgumentParser()
ap.add_argument("name")
ap.add_argument("--title", required=True)
ap.add_argument("--subtitle", required=True)
ap.add_argument("--into", help="the folder to create the pack in (default: <Research>/builder-packs, else packs/)")
a = ap.parse_args()
if not re.fullmatch(r"[a-z0-9][a-z0-9-]*", a.name):
    sys.exit("name: lower-case letters, digits and hyphens")
_spec = importlib.util.spec_from_file_location("packpaths", HERE / "packpaths.py")
paths = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(paths)
if paths.find_pack(a.name):
    sys.exit(f"a pack called {a.name} already exists: {paths.find_pack(a.name)}")
research = paths.research_dir()
d = (Path(a.into).expanduser().resolve() if a.into else research / "builder-packs" if research else HERE / "packs") / a.name
if d.exists():
    sys.exit(f"{d} already exists")
d.mkdir(parents=True)
manifest = {
    "formatVersion": 1, "id": a.name, "title": a.title, "pageTitle": re.sub(r"\b(\w)", lambda m: m.group(1).upper(), a.title), "subtitle": a.subtitle,
    "storage": f"{a.name}-builder", "exportSlug": a.name,
    "idPattern": "\\b[A-Z][A-Z0-9]{0,5}-\\d{1,4}\\b",
    "unknownRefHint": "Not a card in this builder", "citedByTitle": "Referenced by", "quoteCite": "none",
    "design": "console",
    "types": [{"k": "finding", "label": "Finding", "role": "finding", "colour": "#B985FF", "tint": True},
              {"k": "limit", "label": "Limit", "role": "limit", "colour": "#A1A1AB"},
              {"k": "vuln", "label": "Vulnerability", "role": "vulnerability", "colour": "#8C9EFF"}],
    "filters": [], "tabs": [],
}
(d / "pack.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
(d / "extract.py").write_text('''"""%s pack: turns <folder> into builder cards and tables.

extract(repo_root) -> {"built", "cards", "tables", "framework", "filterOptions"}
Read-only. See PACK-SPEC.md in the report builder for the card contract.
"""
from pathlib import Path


def extract(repo):
    # the report's own files. A pack in <Research>/builder-packs/<name>/ finds the Research folder from where it sits;
    # repo is the Research folder build.py found (or None), so don't rely on it unless pack.json says "needsResearch": true
    root = Path(__file__).resolve().parents[2] / "TODO" / "folder"
    cards = []
    # TODO: one card per piece of evidence. Required: id (unique), type (in pack.json), title.
    # Add quote/source/loc (+ citation if quoteCite is "card"), facts, detailFacts, sub, refs, chips as the data allows.
    # cards.append({"id": "X-01", "type": "finding", "title": "...", "body": "...", "quote": "...", "source": "..."})
    return {
        "built": "TODO-date",   # shown in the header
        "cards": cards,
        "tables": {},           # reference tables for pack.json tabs; see PACK-SPEC.md
        "framework": "",        # leave blank to have the page coach the author; or put framework.md next to this file
        "filterOptions": {},
    }
''' % a.title, encoding="utf-8")
print(f"created {d / 'pack.json'} and extract.py\nnext: fill in extract.py, then python -I build.py {a.name}"
      + ("" if paths.find_pack(a.name) else f"\n(build.py won't find it until {d.parent} is in RB_PACK_DIRS)"))
