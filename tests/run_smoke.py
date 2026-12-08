"""Run tests/smoke.js against a built builder page in headless Chrome and write what it saw.

Usage: python -I run_smoke.py <built.html> <out.txt>

Exits 1 when the run ends in FATAL or any step raised ("!!!" lines in the output).
"""
import html
import re
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent


def find_chrome():
    """The shared lookup in tests/browser.py: RB_CHROME, then Playwright's Chromium, then Google Chrome."""
    import importlib.util
    spec = importlib.util.spec_from_file_location("rb_browser", Path(__file__).resolve().parent / "browser.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.find_chrome()

args = [a for a in sys.argv[1:] if not a.startswith("--")]
src, out = Path(args[0]), Path(args[1])
flags = ""
page = src.read_text(encoding="utf-8") + "\n<script>\n" + flags + (HERE / "smoke.js").read_text(encoding="utf-8") + "\n</script>\n"
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
    test = Path(d) / "test.html"
    test.write_text(page, encoding="utf-8")
    r = subprocess.run([find_chrome(), "--headless=new", "--disable-gpu", "--no-sandbox", f"--user-data-dir={d}/profile",
                        "--virtual-time-budget=60000", "--dump-dom", test.as_uri()], capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=480)  # ot-modules (1,522 cards) takes about 3 minutes
m = re.search(r'<pre id="__out">(.*?)</pre>', r.stdout, re.S)
if not m:
    print("no output from the page", r.stderr[-500:])
    sys.exit(1)
text = html.unescape(m.group(1))
out.write_text(text, encoding="utf-8")
errors = text.count("\n!!! ")
status = "FATAL" if "\nFATAL " in text else "step errors" if errors else "ok"
print(f"wrote {out} ({len(text)} chars, {errors} step errors, {status})")
sys.exit(0 if status == "ok" else 1)
