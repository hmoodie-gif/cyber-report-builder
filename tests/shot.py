"""Screenshot a built page after running a snippet of JS (for checking a layout by eye).
Usage: python -I tests/shot.py <built.html> <out.png> [width] [height] [js]"""
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path


def find_chrome():
    """The shared lookup in tests/browser.py: RB_CHROME, then Playwright's Chromium, then Google Chrome."""
    import importlib.util
    spec = importlib.util.spec_from_file_location("rb_browser", Path(__file__).resolve().parent / "browser.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.find_chrome()


built, out = Path(sys.argv[1]), Path(sys.argv[2]).resolve()
w = int(sys.argv[3]) if len(sys.argv) > 3 else 1440
h = int(sys.argv[4]) if len(sys.argv) > 4 else 900
js = sys.argv[5] if len(sys.argv) > 5 else ""
page = built.read_text(encoding="utf-8") + "\n<script>\nwindow.addEventListener('load', () => setTimeout(() => { try {" + js + "} catch (e) { document.body.insertAdjacentHTML('afterbegin', '<pre style=\"color:red\">' + e.stack + '</pre>'); } }, 300));\n</script>\n"
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
    test = Path(d) / "shot.html"
    test.write_text(page, encoding="utf-8")
    subprocess.run([find_chrome(), "--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars", f"--user-data-dir={d}/profile", f"--window-size={w},{h}",
                    "--virtual-time-budget=8000", f"--screenshot={out}", test.as_uri()], capture_output=True, timeout=300)
print(out, out.exists())
