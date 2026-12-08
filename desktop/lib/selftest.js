// End-to-end check of the desktop app, run by test/run.js (RB_TEST=<out dir>, RB_STORE_ROOT=<scratch>).
// Opens real workspaces in the real window and asserts what the pages see: the desktop host, saving to the
// store folder, a change made outside the app reaching the page, separate storage per workspace, ATT&CK lookups,
// and (with RB_TEST_CLAUDE=1) one short Claude answer. Writes results.txt and screenshots, then quits.
'use strict';
const fs = require('fs');
const path = require('path');

module.exports = async function selftest(api, outDir){
  const {app} = require('electron');
  const lines = []; let fails = 0;
  const ok = (name, cond, detail) => { lines.push((cond ? 'ok   ' : 'FAIL ') + name + (cond || detail === undefined ? '' : ' :: ' + String(detail).slice(0, 300))); if (!cond) fails++; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const shot = async (wc, name) => { for (let i = 0; i < 3; i++){ try { const img = await wc.capturePage(); if (!img.isEmpty()){ fs.writeFileSync(path.join(outDir, name + '.png'), img.toPNG()); return; } } catch (e) {} await wait(400); } };
  const loaded = wc => new Promise(r => { if (!wc.isLoading()) return r(); wc.once('did-finish-load', r); });
  const js = (wc, code) => wc.executeJavaScript(code, true);
  const until = async (wc, code, ms = 8000) => { const t = Date.now(); while (Date.now() - t < ms){ try { if (await js(wc, code)) return true; } catch (e) {} await wait(150); } return false; };
  try {
    fs.mkdirSync(outDir, {recursive: true});
    await loaded(api.win.webContents); await wait(800);
    ok('home lists the workspaces', await until(api.win.webContents, `document.querySelectorAll('.ws').length >= 5`), await js(api.win.webContents, `document.querySelectorAll('.ws').length`));
    await shot(api.win.webContents, '01-home');

    // a builder workspace
    api.openWorkspace('manufacturing'); const m = api.open.get('manufacturing').view.webContents; await loaded(m);
    ok('manufacturing: page loads from rb://ws/', /^rb:\/\/ws\//.test(m.getURL()), m.getURL());
    ok('manufacturing: the desktop host is in use', await until(m, `!!(window.claude && window.claude.host === 'desktop')`));
    ok('manufacturing: the page has its store', await until(m, `!!store.db`), await js(m, `store.mode`));
    await js(m, `addSection('Desktop test section')`);
    const draftFile = path.join(process.env.RB_STORE_ROOT, 'manufacturing', 'store', 'drafts', 'main.json');
    let saved = false; for (let i = 0; i < 40 && !saved; i++){ await wait(150); try { saved = /Desktop test section/.test(fs.readFileSync(draftFile, 'utf8')); } catch (e) {} }
    ok('manufacturing: a draft edit is saved as a JSON file in the store folder', saved, draftFile);
    ok('manufacturing: status says saved', await until(m, `store.mode === 'saved'`), await js(m, `store.mode`));
    // card edits (#97): kept in the workspace's own store as meta/cardedits.json; the report's own files are never written
    const reportDir = path.join(api.repo(), 'working-drafts', '2026-10-manufacturing-threat-report');
    const newest = d => { let t = 0; const walk = p => { let st; try { st = fs.statSync(p); } catch (e) { return; } if (st.isDirectory()){ if (path.basename(p) === 'builder') return; for (const n of fs.readdirSync(p)) walk(path.join(p, n)); } else t = Math.max(t, st.mtimeMs); }; walk(d); return t; };
    const before = newest(reportDir), cid = await js(m, `BAKED.cards.find(c => c.title && !/vuln/i.test(c.type)).id`);
    await js(m, `ceEdit(${JSON.stringify(cid)}, {fields: {title: 'Edited in the desktop test'}, baseHash: ceHash(BAKED.cards.find(c => c.id === ${JSON.stringify(cid)})), editedAt: plNow()}), 1`);
    const ceFile = path.join(process.env.RB_STORE_ROOT, 'manufacturing', 'store', 'meta', 'cardedits.json');
    let ceSaved = false; for (let i = 0; i < 40 && !ceSaved; i++){ await wait(150); try { ceSaved = /Edited in the desktop test/.test(fs.readFileSync(ceFile, 'utf8')); } catch (e) {} }
    ok('manufacturing: a card edit is saved as meta/cardedits.json in the store folder', ceSaved, ceFile);
    ok('manufacturing: the edited card shows its new title', (await js(m, `CARDS.get(${JSON.stringify(cid)}).title`)) === 'Edited in the desktop test');
    ok('manufacturing: no file in the report folder changed', newest(reportDir) === before, reportDir);
    await js(m, `ceEdit(${JSON.stringify(cid)}, null), 1`);
    // a change made outside the app (as a Claude session or git would) reaches the open page
    const meta = path.join(process.env.RB_STORE_ROOT, 'manufacturing', 'store', 'meta', 'drafts.json');
    fs.mkdirSync(path.dirname(meta), {recursive: true});
    fs.writeFileSync(meta, JSON.stringify({drafts: [{id: 'main', name: 'Draft 1'}, {id: 'ext-1', name: 'Written outside'}], updatedAt: new Date().toISOString()}));
    ok('manufacturing: a draft list written outside the app shows up live', await until(m, `drafts.list.some(d => d.name === 'Written outside')`, 6000), await js(m, `JSON.stringify(drafts.list)`));
    await js(m, `localStorage.setItem('rb-isolation-probe', 'manufacturing')`);
    await wait(500); await shot(m, '02-manufacturing');

    // a second workspace: its own storage
    // the OT workspace opens on a copy of its real imported drafts (import_draft.py), so the import is checked end to end
    const real = path.join(api.repo(), 'working-drafts', '2026-10-ot-attack-modules', 'builder', 'store');
    if (fs.existsSync(real)) fs.cpSync(real, path.join(process.env.RB_STORE_ROOT, 'ot-attack-modules', 'store'), {recursive: true});
    api.openWorkspace('ot-attack-modules'); const o = api.open.get('ot-attack-modules').view.webContents; await loaded(o);
    if (fs.existsSync(real)){
      ok('ot: imported drafts are on the tabs', await until(o, `drafts.list.some(d => d.name === 'Part 1: Getting in (R2)') && drafts.list.filter(d => d.archived).length === 3`, 10000), await js(o, `JSON.stringify(drafts.list.map(d => d.name))`));
      ok('ot: the current draft has its sections and evidence', await until(o, `state.sections.length >= 6 && state.sections.some(s => s.elements.some(e => e.kind === 'card'))`, 10000), await js(o, `state.sections.length + ' sections'`));
    }
    ok('ot: the desktop host is in use', await until(o, `!!(window.claude && window.claude.host === 'desktop' && store.db)`));
    ok('ot: browser storage is separate from manufacturing', (await js(o, `localStorage.getItem('rb-isolation-probe')`)) === null);
    ok('ot: no manufacturing keys in its storage', !(await js(o, `Object.keys(localStorage).some(k => k.startsWith('mfg'))`)));
    ok('ot: dictation is offered (Windows speech)', await until(o, `!!dict.api`), 'no dictation capability');
    ok('ot: the top bar shows both workspaces', await until(api.win.webContents, `document.querySelectorAll('.tab').length === 2`));
    await wait(500); await shot(api.win.webContents, '03-bar'); await shot(o, '03-ot');

    // a page workspace
    api.openWorkspace('graphrag-cti'); const g = api.open.get('graphrag-cti').view.webContents; await loaded(g);
    ok('graphrag: the playground page loads', await until(g, `document.title.length > 0 && document.body.innerText.length > 200`), await js(g, `document.title`));
    await wait(500); await shot(g, '04-graphrag');

    // home again, closing a tab
    api.closeWorkspace('graphrag-cti'); api.show('home');
    ok('home: closing a tab leaves the others', api.open.size === 2 && api.open.has('manufacturing'));

    if (process.env.RB_TEST_CLAUDE === '1'){
      const r = await js(m, `window.claude.use('sample').then(f => f ? f('Reply with the single word READY and nothing else.', {}).then(x => x.text) : 'NO SAMPLE').catch(e => 'ERR ' + (e.code || '') + ' ' + e.message)`);
      ok('claude: a short answer through the Claude Code login', /READY/i.test(r), r);
      const j = await js(m, `window.claude.use('sample').then(f => f.json('Return a JSON object {"n": 2}.', {})).then(x => JSON.stringify(x)).catch(e => 'ERR ' + (e.code || '') + ' ' + e.message)`);
      ok('claude: sample.json returns parsed JSON', /"n":\s*2/.test(j), j);
    }
  } catch (e) { ok('no crash', false, e.stack); }
  fs.writeFileSync(path.join(outDir, 'results.txt'), lines.join('\n') + `\n\n${fails ? fails + ' FAILED' : 'all ok'}\n`);
  app.exit(fails ? 1 : 0);
};
