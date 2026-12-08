// How to use (#166): reshoots the guide's screenshots (engine/howto/shots/*.webp) from the AI Attack Framework report.
// Run by hand when the UI changes enough to matter, then rebuild every pack:
//   python -I build.py artex && node engine/howto/shoot.js [id,id,...]
// Needs Playwright (require('playwright')) and Python 3 with Pillow for the WebP step (pip install pillow).
// The page runs behind a fake in-memory host that serves the example's plan and drafts (packs/artex/example/store);
// nothing is written anywhere but the PNG/WebP files.
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path'), {spawnSync} = require('child_process');
const ROOT = path.resolve(__dirname, '..', '..');
const HTML = path.join(ROOT, 'packs', 'artex', 'dist', 'report-builder.html');
const STORE = path.join(ROOT, 'packs', 'artex', 'example', 'store');
const OUT = path.join(__dirname, 'shots');
const W = 1440, H = 900;

function loadStore(dir){
  const docs = {};
  const walk = d => fs.readdirSync(d, {withFileTypes: true}).forEach(e => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p); else if (e.name.endsWith('.json')) docs[path.relative(dir, p).split(path.sep).join('/').slice(0, -5)] = JSON.parse(fs.readFileSync(p, 'utf8'));
  });
  walk(dir); return docs;
}
const hostScript = docs => `window.__RB_NO_HOWTO__ = true; (() => { const docs = ${JSON.stringify(docs)}; const ls = {};
  window.__rbHost = { invoke: async (op, a) => {
    if (op === 'db.get') return a.path in docs ? {exists: true, data: docs[a.path]} : {exists: false};
    if (op === 'db.set'){ docs[a.path] = a.data; return {ok: true}; }
    if (op === 'db.update'){ docs[a.path] = {...(docs[a.path] || {}), ...a.data}; return {ok: true}; }
    if (op === 'db.delete'){ delete docs[a.path]; return {ok: true}; }
    if (op === 'db.list') return Object.keys(docs).filter(k => k.startsWith(a.collection + '/') && k.split('/').length === a.collection.split('/').length + 1).sort().map(k => ({id: k.split('/').pop(), data: docs[k]}));
    if (op === 'sample.available') return true;
    if (op === 'sample.run') return new Promise(() => {});
    return {ok: true};
  }, on: (ev, cb) => { (ls[ev] = ls[ev] || []).push(cb); } }; })();`;

const pause = (p, ms = 600) => p.waitForTimeout(ms);
const click = async (p, sel) => { await p.click(sel); await pause(p, 700); };
const js = (p, code) => p.evaluate(code);
// id, what it shows, steps to get there
const SHOTS = [
  ['build', 'Build: Library and the draft', async p => {}],
  ['build-section', 'Build: a section with cards in its write area', async p => {
    await js(p, `(() => { const s = document.querySelectorAll('section.sec')[7]; /* Appendix A: a section full of cards */ if (s) window.scrollTo(0, s.getBoundingClientRect().top + scrollY - 110); })()`); }],
  ['card-details', 'A card opened in the left panel', async p => {
    await js(p, `(() => { const c = DATA.cards.find(c => c.type === 'finding'); ui.open = c.id; ui.side = 'detail'; ui.lib = true; render(); })()`); }],
  ['fw-why', 'Framework: Why / Hypothesis', async p => { await js(p, `ui.tab = 'plan'; ui.plStep = 'why'; render()`); }],
  ['fw-why-actions', 'Framework: Why / Hypothesis, further down', async p => {
    await js(p, `ui.tab = 'plan'; ui.plStep = 'why'; render()`); await pause(p);
    await js(p, `window.scrollTo(0, 780)`); }],
  ['fw-sections', 'Framework: Sections', async p => { await js(p, `ui.tab = 'plan'; ui.plStep = 'sections'; render()`); }],
  ['fw-review', 'Framework: Review', async p => { await js(p, `ui.tab = 'plan'; ui.plStep = 'review'; render()`); }],
  ['canvas', 'Build: Canvas', async p => { await click(p, '[data-act="out"][data-mode="canvas"]'); await pause(p, 1200); }],
  ['output', 'Build: Report output', async p => { await click(p, '[data-act="out"][data-mode="read"]');
    await js(p, `(() => { const h = [...document.querySelectorAll('.report-out h3')].find(n => /Appendix A/.test(n.textContent)); if (h) window.scrollTo(0, h.getBoundingClientRect().top + scrollY - 240); })()`); }],
  ['draft-review', 'Build: Draft review', async p => { await click(p, '[data-act="out"][data-mode="review"]'); }],
  ['export', 'Export draft', async p => { await click(p, '#exportBtn');
    await js(p, `(() => { const t = document.querySelector('.modal textarea'); if (t){ const i = t.value.indexOf('## Appendix A'); t.scrollTop = i > 0 ? t.scrollHeight * i / t.value.length - 8 : 0; } })()`); }],
  ['edits', 'Claude edits tab', async p => { await js(p, `ui.tab = TABS.some(t => t.id === 'edits') && store.db ? 'edits' : ui.tab; render()`); }],
  ['table', 'A table tab: Findings and checks', async p => { await click(p, '.tab[data-tab="findings"]'); }],
];
const only = process.argv[2] ? process.argv[2].split(',') : null;

(async () => {
  if (!fs.existsSync(HTML)) throw new Error('build the example first: python -I build.py artex');
  fs.mkdirSync(OUT, {recursive: true});
  const docs = loadStore(STORE), b = await chromium.launch(), pngs = [];
  for (const [id, what, steps] of SHOTS){
    if (only && !only.includes(id)) continue;
    const ctx = await b.newContext({viewport: {width: W, height: H}, deviceScaleFactor: 1});
    const p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.route(/fonts\.(googleapis|gstatic)\.com/, r => r.continue().catch(() => r.abort()));
    await p.addInitScript(hostScript(docs));
    await p.goto('file://' + HTML); await pause(p, 2500);
    await steps(p); await pause(p, 700);
    const png = path.join(OUT, id + '.png');
    await p.screenshot({path: png}); pngs.push(png);
    console.log(errs.length ? 'ERR ' : 'ok  ', id, '-', what, errs[0] || '');
    await ctx.close();
  }
  await b.close();
  // WebP at quality 80: the page carries these, so they stay small
  const py = spawnSync(process.platform === 'win32' ? 'python' : 'python3', ['-c', `import sys\nfrom PIL import Image\nfor f in sys.argv[1:]:\n    Image.open(f).convert('RGB').save(f[:-4] + '.webp', 'WEBP', quality=80, method=6)`, ...pngs], {encoding: 'utf8'});
  if (py.status !== 0){ console.error(py.stderr); process.exit(1); }
  pngs.forEach(f => fs.unlinkSync(f));
  const total = fs.readdirSync(OUT).filter(f => f.endsWith('.webp')).reduce((n, f) => n + fs.statSync(path.join(OUT, f)).size, 0);
  console.log(`${pngs.length} screenshots, ${Math.round(total / 1024)} KB of WebP in ${path.relative(ROOT, OUT)}`);
})();
