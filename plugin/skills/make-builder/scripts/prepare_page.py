"""Copy the bundled report builder page with its <title> set to the report's name, ready to publish.

Usage: python3 prepare_page.py "<report name>" OUT.html
Reads assets/report-builder.html beside this script's folder. Changes only the text of the first <title>.
"""
import html
import re
import sys
from pathlib import Path

if len(sys.argv) != 3:
    sys.exit(__doc__)
name = re.sub(r"\s+", " ", sys.argv[1]).strip()[:80] or "Report builder"
page = (Path(__file__).resolve().parent.parent / "assets" / "report-builder.html").read_text(encoding="utf-8")
new, n = re.subn(r"<title>[^<]*</title>", "<title>" + html.escape(name, quote=False) + "</title>", page, count=1)
if n != 1:
    sys.exit("the bundled page has no <title>: the plugin is damaged, reinstall it")
Path(sys.argv[2]).write_text(new, encoding="utf-8")
print(f"{sys.argv[2]}: {len(new.encode('utf-8'))} bytes, title {name!r}")
