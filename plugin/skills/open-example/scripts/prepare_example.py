"""Copy the bundled Artex example builder (page, evidence, drafts) into a folder, ready to publish as one artifact.

Usage: python3 prepare_example.py OUT_FOLDER ["<title>"]
Reads assets/artex-example/ beside this script's folder and writes index.html, pack-data.json and seed-store.json to
OUT_FOLDER. With a title, changes only the text of the page's first <title>. Prints what it wrote.
"""
import html
import json
import re
import shutil
import sys
from pathlib import Path

if len(sys.argv) not in (2, 3):
    sys.exit(__doc__)
src = Path(__file__).resolve().parent.parent / "assets" / "artex-example"
out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
names = ("index.html", "pack-data.json", "seed-store.json")
missing = [n for n in names if not (src / n).is_file()]
if missing:
    sys.exit(f"the plugin is missing assets/artex-example/{', '.join(missing)}: reinstall it, or see references/from-github.md")
page = (src / "index.html").read_text(encoding="utf-8")
if len(sys.argv) == 3:
    name = re.sub(r"\s+", " ", sys.argv[2]).strip()[:80] or "Artex Example Report Builder"
    page, n = re.subn(r"<title>[^<]*</title>", "<title>" + html.escape(name, quote=False) + "</title>", page, count=1)
    if n != 1:
        sys.exit("the bundled page has no <title>: the plugin is damaged, reinstall it")
if 'name="rb-bundled"' not in page:
    sys.exit("the bundled page has no rb-bundled meta, so it would not load its evidence: the plugin is damaged, reinstall it")
(out / "index.html").write_text(page, encoding="utf-8")
for n in names[1:]:
    shutil.copyfile(src / n, out / n)
pack = json.loads((out / "pack-data.json").read_text(encoding="utf-8"))
seed = json.loads((out / "seed-store.json").read_text(encoding="utf-8"))
print(f"{out}: index.html, pack-data.json ({len(pack.get('cards', []))} cards), seed-store.json ({len(seed.get('docs', {}))} documents: {', '.join(sorted(seed.get('docs', {})))})")
