"""No sideways scroll: load a built page at desktop widths, put cards on a draft, and check that nothing in the
library, the panel's other tabs or the board is wider than its box. Exits 1 on any overflow.

Usage: python -I tests/run_overflow.py <built.html> [<built.html> ...]
"""
import html
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import os


def find_chrome():
    """The shared lookup in tests/browser.py: RB_CHROME, then Playwright's Chromium, then Google Chrome."""
    import importlib.util
    spec = importlib.util.spec_from_file_location("rb_browser", Path(__file__).resolve().parent / "browser.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.find_chrome()

SCRIPT = r"""
(function(){
  const out = [], tick = () => new Promise(r => setTimeout(r, 30));
  const over = sel => [...document.querySelectorAll(sel)].filter(n => n.offsetParent !== null && n.scrollWidth > n.clientWidth + 1)
    .map(n => (n.id || n.className.split(' ')[0]) + ' ' + n.scrollWidth + '>' + n.clientWidth);
  const wide = () => [...document.querySelectorAll('.lib-list .card, #fwBody .element, #board .element, #board .sec')].filter(n => {
    const p = n.parentElement.getBoundingClientRect(), r = n.getBoundingClientRect(); return n.offsetParent !== null && r.right > p.right + 1; })
    .map(n => (n.dataset.card || n.dataset.element || n.dataset.sec || n.className) + ' sticks out');
  async function run(){
    // a draft with the longest-id cards of every type, so long names are on the board and in the Elements tab
    const byType = {}; DATA.cards.forEach(c => { if (!byType[c.type] || c.id.length > byType[c.type].id.length) byType[c.type] = c; });
    const longest = Object.values(byType);
    state.sections = [{id: 'ov1', title: 'A long section title that goes on for a while to test wrapping in the header row', elements: longest.map((c, i) => ({uid: 'o' + i, kind: 'card', ref: c.id, text: '', details: i % 2 === 0}))}];
    ui.lastSec = 'ov1'; render(); await tick();
    for (const pw of ['normal', 'wide', 360]){
      for (const side of ['library', 'elements', 'framework']){
        ui.lib = true; ui.pw = pw; ui.side = side; render(); await tick();
        const bad = [...over('.lib-list, #fwBody, #board, .lp, .build, body'), ...wide()];
        out.push(`${innerWidth}px panel ${pw} ${side}: ${bad.length ? 'OVERFLOW ' + bad.slice(0, 6).join('; ') : 'ok'}`);
      }
    }
    // #124: a card's details in the left panel on every other tab (the first clickable row, else the first card)
    for (const t of TABS.map(x => x.id).filter(x => x !== 'build')){
      ui.tab = t; ui.open = null; render(); await tick();
      const row = document.querySelector('#main tr.click'); ui.open = row ? row.dataset.id : (longest[0] || {}).id; if (!ui.open) continue; ui.pw = 'normal'; ui.dRail = false; render(); await tick();
      const bad = over('#dBody, .dsplit-main, .build, body');
      out.push(`${innerWidth}px tab ${t} with details: ${bad.length ? 'OVERFLOW ' + bad.slice(0, 6).join('; ') : 'ok'}`);
    }
    ui.tab = 'build'; ui.open = null;
    ui.lib = false; render(); await tick();
    const bad = [...over('#board, .build, body'), ...wide()];
    out.push(`${innerWidth}px panel rail: ${bad.length ? 'OVERFLOW ' + bad.slice(0, 6).join('; ') : 'ok'}`);
    const o = document.createElement('pre'); o.id = '__out'; o.textContent = out.join('\n'); document.body.appendChild(o);
  }
  window.addEventListener('load', () => setTimeout(() => run().catch(e => { const o = document.createElement('pre'); o.id = '__out'; o.textContent = out.join('\n') + '\nFATAL ' + e.stack; document.body.appendChild(o); }), 500));
})();
"""

failed = False
for built in sys.argv[1:]:
    page = Path(built).read_text(encoding="utf-8") + "\n<script>\n" + SCRIPT + "\n</script>\n"
    for w in (1366, 1920):
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
            test = Path(d) / "test.html"
            test.write_text(page, encoding="utf-8")
            r = subprocess.run([find_chrome(), "--headless=new", "--disable-gpu", "--no-sandbox", f"--user-data-dir={d}/profile", f"--window-size={w},900",
                                "--virtual-time-budget=30000", "--dump-dom", test.as_uri()], capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=480)
        m = re.search(r'<pre id="__out">(.*?)</pre>', r.stdout, re.S)
        text = html.unescape(m.group(1)) if m else "no output from the page"
        bad = "OVERFLOW" in text or "FATAL" in text or not m
        failed |= bad
        print(f"{Path(built).parent.parent.name} at {w}px: {'FAIL' if bad else 'ok'}")
        if bad:
            print("  " + text.replace("\n", "\n  "))
sys.exit(1 if failed else 0)
