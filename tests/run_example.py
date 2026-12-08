"""Check the example pack (ARTEX) against tests/example-expect.json (#77). A difference fails.

Usage: python -I run_example.py <built.html> [--update]

Runs tests/example-facts.js in the built page in headless Chrome: card counts per type, each type's role, the tabs, a sample draft's
Report output headings in order, the Framework tab opening on Why / Hypothesis, and no console errors or uncaught exceptions.
--update writes what the page reported as the new expectations (do it only for a change you meant, in the same PR).
"""
import html
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
EXPECT = HERE / "example-expect.json"


def find_chrome():
    """The shared lookup in tests/browser.py: RB_CHROME, then Playwright's Chromium, then Google Chrome."""
    import importlib.util
    spec = importlib.util.spec_from_file_location("rb_browser", HERE / "browser.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.find_chrome()


CATCH = """<script>window.__errors = [];
addEventListener('error', e => window.__errors.push('uncaught: ' + (e.message || e.type)));
addEventListener('unhandledrejection', e => window.__errors.push('unhandled rejection: ' + String(e.reason && e.reason.message || e.reason)));
(() => { const ce = console.error.bind(console); console.error = (...a) => { window.__errors.push('console.error: ' + a.map(String).join(' ').slice(0, 300)); ce(...a); }; })();
</script>"""

args = [a for a in sys.argv[1:] if not a.startswith("--")]
src = Path(args[0])
page = src.read_text(encoding="utf-8")
head = re.search(r"<head[^>]*>", page, re.I)
page = (page[:head.end()] + CATCH + page[head.end():]) if head else CATCH + page
page += "\n<script>\n" + (HERE / "example-facts.js").read_text(encoding="utf-8") + "\n</script>\n"
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
    test = Path(d) / "test.html"
    test.write_text(page, encoding="utf-8")
    r = subprocess.run([find_chrome(), "--headless=new", "--disable-gpu", "--no-sandbox", f"--user-data-dir={d}/profile",
                        "--virtual-time-budget=30000", "--dump-dom", test.as_uri()], capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=300)
m = re.search(r'<pre id="__out">(.*?)</pre>', r.stdout, re.S)
if not m:
    print("example: no output from the page", r.stderr[-500:])
    sys.exit(1)
got = json.loads(html.unescape(m.group(1)))
facts, errors = got["facts"], got["errors"]
if "--update" in sys.argv:
    EXPECT.write_text(json.dumps(facts, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"example: wrote {EXPECT.name}")
want = json.loads(EXPECT.read_text(encoding="utf-8")) if EXPECT.exists() else {}
bad = [f"  {k}: expected {json.dumps(want.get(k), ensure_ascii=False)}, got {json.dumps(facts.get(k), ensure_ascii=False)}"
       for k in sorted(set(want) | set(facts)) if want.get(k) != facts.get(k)]
if not want:
    bad.append(f"  {EXPECT.name} is missing: run with --update once and commit it")
bad += ["  " + e for e in errors]
if bad:
    print("example: FAILED\n" + "\n".join(bad))
    print("If a difference is meant (new evidence, a renamed tab), run `python -I tests/run_example.py <built.html> --update` and commit the file.")
    sys.exit(1)
print(f"example: {len(want)} facts match, no console errors")
