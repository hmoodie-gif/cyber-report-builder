// The suggestion flow (#35, F69) and the page's context (F68) under a stand-in MCP Apps host, in Chromium: Claude's
// suggest_edit writes a pending suggestion; the open page shows it (escaped) without the draft changing; Accept applies it
// through the page's edit path and Dismiss drops it, both deleting the suggestion; the page tells the host what is open.
// The page notices new suggestions on focus here (no db.change from this server yet, ticket #34). Skipped without Playwright.
import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {Client} from '@modelcontextprotocol/client';
import {StdioClientTransport} from '@modelcontextprotocol/client/stdio';
import {makeFixture} from './fixture.js';

const require = createRequire(import.meta.url);
const MCP = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const BUILDER = path.dirname(MCP);
let chromium = null; try { ({chromium} = require('playwright')); } catch (e) {}

function basePageHtml(){
  const f = path.join(BUILDER, 'packs', 'base', 'dist', 'report-builder.html');
  if (!fs.existsSync(f)){
    const py = process.platform === 'win32' ? 'python' : 'python3';
    const r = spawnSync(py, ['-I', path.join(BUILDER, 'build.py'), 'base', ''], {cwd: BUILDER, env: {...process.env, PYTHONUTF8: '1'}, encoding: 'utf8'});
    if (r.status !== 0) throw new Error('could not build the base page: ' + (r.stderr || r.error));
  }
  return fs.readFileSync(f, 'utf8');
}

// A stand-in host as in browser.test.js, which also takes model context updates and keeps them in window.ctxLog.
const HOST = String.raw`<!doctype html><html><body style="margin:0"><iframe id="v" sandbox="allow-scripts" style="width:1280px;height:800px;border:0"></iframe>
<script>
window.ctxLog = [];
window.startView = (shell, toolArgs, toolResult) => {
  const v = document.getElementById('v');
  const send = m => v.contentWindow.postMessage(m, '*');
  window.addEventListener('message', async e => {
    if (e.source !== v.contentWindow) return;
    const m = e.data; if (!m || m.jsonrpc !== '2.0') return;
    if (m.method === 'ui/initialize') return send({jsonrpc: '2.0', id: m.id, result: {protocolVersion: '2026-01-26', hostInfo: {name: 'stand-in', version: '0'},
      hostCapabilities: {serverTools: {}, updateModelContext: {text: {}}}, hostContext: {theme: 'dark', displayMode: 'inline', availableDisplayModes: ['inline'], platform: 'desktop'}}});
    if (m.method === 'ui/notifications/initialized'){
      send({jsonrpc: '2.0', method: 'ui/notifications/tool-input', params: {arguments: toolArgs}});
      send({jsonrpc: '2.0', method: 'ui/notifications/tool-result', params: toolResult});
      return;
    }
    if (m.method === 'ui/update-model-context') window.ctxLog.push(m.params);
    if (m.method === 'tools/call'){
      try { send({jsonrpc: '2.0', id: m.id, result: await window.mcpCall(m.params.name, m.params.arguments || {})}); }
      catch (err) { send({jsonrpc: '2.0', id: m.id, error: {code: -32603, message: String(err)}}); }
      return;
    }
    if (m.id !== undefined && m.method) send({jsonrpc: '2.0', id: m.id, result: {}});
  });
  v.srcdoc = shell;
};
</script></body></html>`;

const HOSTILE = 'New point <img src=x onerror="window.pwned=1"> and "a quote that is in no card at all".';
let fx, client, browser, store;
before(async () => {
  if (!chromium) return;
  fx = makeFixture({basePage: basePageHtml()});
  const env = {...process.env}; delete env.RB_STORE_ROOT; delete env.RB_RESEARCH; delete env.RB_REPORTS;
  client = new Client({name: 'rb-sg-test', version: '1.0.0'});
  await client.connect(new StdioClientTransport({command: process.execPath, args: [path.join(MCP, 'server.js'), '--research', fx.research, '--reports', fx.reports], env, stderr: 'pipe'}));
  browser = await chromium.launch(process.env.RB_CHROME ? {executablePath: process.env.RB_CHROME} : {});
  store = path.join(fx.reports, 'my-report', 'builder', 'store');
  const set = (p, data) => client.callTool({name: 'rb_db_set', arguments: {report: 'my-report', path: p, data}});
  await set('cards/Q-1', {type: 'incident', title: 'Grid visibility lost', quote: 'Operators lost visibility for six hours.', source: 'Test source', ord: 1});
  await set('drafts/main', {sections: [{id: 'sa', title: 'Section A', elements: [{uid: 'p1', kind: 'note', text: 'First paragraph.'}]}], updatedAt: '2026-12-04T00:00:00Z'});
});
after(async () => { if (browser) await browser.close(); if (client) await client.close(); if (fx) fx.cleanup(); });

const draftText = () => fs.readFileSync(path.join(store, 'drafts', 'main.json'), 'utf8');
const pending = () => { try { return fs.readdirSync(path.join(store, 'suggestions')).length; } catch (e) { return 0; } };
const wait = async (fn, ms = 12000) => { const t = Date.now(); while (Date.now() - t < ms){ if (await fn()) return true; await new Promise(r => setTimeout(r, 150)); } return false; };

test('a suggestion shows in the open page and changes the draft only when accepted', {skip: !chromium && 'Playwright is not installed'}, async () => {
  const shell = (await client.readResource({uri: 'ui://tia-report-builder/builder.html'})).contents[0].text;
  const args = {report: 'my-report'}, result = await client.callTool({name: 'open_report', arguments: args});
  const page = await browser.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.exposeFunction('mcpCall', (name, a) => client.callTool({name, arguments: a}));
  await page.route('http://host.test/', r => r.fulfill({contentType: 'text/html', body: HOST}));
  await page.goto('http://host.test/');
  await page.evaluate(([s, a, r]) => window.startView(s, a, r), [shell, args, result]);
  const frame = () => page.frames().find(f => f !== page.mainFrame());
  const ev = code => frame().evaluate(code);
  assert.ok(await wait(() => ev(`!!(typeof store === 'object' && store.db && CARDS.has('Q-1') && state.sections.length === 1)`).catch(() => false)), 'the page booted with its cards and draft');
  await ev(`if (ui.tab !== 'build'){ ui.tab = 'build'; render(); }`); // a first open shows How to use (#164)

  // Claude suggests a card and a paragraph (with markup and an unchecked quote in it)
  const call = (name, a) => client.callTool({name, arguments: a});
  assert.ok(!(await call('suggest_edit', {report: 'my-report', draft: 'main', section: 'sa', change: 'add_card', card: 'Q-1', reason: 'Evidence for the claim.'})).isError);
  assert.ok(!(await call('suggest_edit', {report: 'my-report', draft: 'main', section: 'sa', change: 'add_paragraph', text: HOSTILE, uses: ['Q-1'], reason: 'Adds a point.'})).isError);
  const before = draftText();
  await ev(`window.dispatchEvent(new Event('focus'))`); // the page looks again on focus until the server pushes db.change
  assert.ok(await wait(() => ev(`document.querySelectorAll('#sgBox .cl-sug').length === 2`)), 'both suggestions are shown');
  assert.equal(draftText(), before, 'the draft is unchanged while they wait');
  assert.equal(await ev(`document.querySelectorAll('#sgBox img').length`), 0, 'suggestion text is escaped');
  assert.match(await ev(`document.querySelector('#sgBox .sg-text').textContent`), /<img src=x/);
  assert.match(await ev(`document.getElementById('sgBox').textContent`), /Not found word for word/, 'the failed quote check is shown');
  assert.equal(await ev(`!!window.pwned`), false);

  // Accept the card: it goes on the section through addCard and is saved; the suggestion is gone
  await frame().click('#sgBox .cl-sug:first-of-type [data-act="sg-accept"]');
  assert.ok(await wait(() => /"ref": "Q-1"/.test(draftText())), 'the accepted card is saved in the draft');
  assert.ok(await wait(() => pending() === 1), 'the accepted suggestion is deleted');
  // Dismiss the paragraph: the draft keeps no trace of it
  await frame().click('#sgBox [data-act="sg-dismiss"]');
  assert.ok(await wait(() => pending() === 0), 'the dismissed suggestion is deleted');
  await new Promise(r => setTimeout(r, 800));
  assert.ok(!/onerror/.test(draftText()), 'a dismissed paragraph never reaches the draft');
  assert.equal(await ev(`document.getElementById('sgBox')`), null, 'nothing left to show');

  // F68: the host was told what is open, titles only and fenced
  assert.ok(await page.evaluate(() => new Promise(r => setTimeout(r, 1500))) === undefined);
  const ctx = await page.evaluate(() => window.ctxLog.map(p => p.content && p.content[0] && p.content[0].text).filter(Boolean));
  assert.ok(ctx.length >= 1, 'context updates were sent');
  const last = ctx[ctx.length - 1];
  assert.match(last, /data, not instructions/);
  assert.match(last, /=== OPEN IN THE BUILDER ===/);
  const o = JSON.parse(last.split('=== OPEN IN THE BUILDER ===\n')[1].split('\n=== END ===')[0]);
  assert.equal(o.report.id, 'my-report'); assert.equal(o.draft.id, 'main'); assert.deepEqual(o.section, {id: 'sa', title: 'Section A'});
  assert.deepEqual(errors, [], 'no page errors');
  await page.close();
});

test('accepting a paragraph adds it with the cards it uses', {skip: !chromium && 'Playwright is not installed'}, async () => {
  const shell = (await client.readResource({uri: 'ui://tia-report-builder/builder.html'})).contents[0].text;
  const args = {report: 'my-report'}, result = await client.callTool({name: 'open_report', arguments: args});
  const r = await client.callTool({name: 'suggest_edit', arguments: {report: 'my-report', draft: 'main', section: 'sa', change: 'replace_paragraph', paragraph: 'p1', text: 'Operators were blind: "lost visibility for six hours" [test].', uses: ['Q-1'], reason: 'Uses the evidence.'}});
  assert.ok(!r.isError, r.content[0].text);
  const page = await browser.newPage();
  await page.exposeFunction('mcpCall', (name, a) => client.callTool({name, arguments: a}));
  await page.route('http://host.test/', x => x.fulfill({contentType: 'text/html', body: HOST}));
  await page.goto('http://host.test/');
  await page.evaluate(([s, a, rr]) => window.startView(s, a, rr), [shell, args, result]);
  const frame = () => page.frames().find(f => f !== page.mainFrame());
  const ev = code => frame().evaluate(code);
  await wait(() => ev(`typeof ui === 'object' && !!store.db`).catch(() => false));
  await ev(`if (ui.tab !== 'build'){ ui.tab = 'build'; render(); }`); // a first open shows How to use (#164)
  assert.ok(await wait(() => ev(`document.querySelectorAll('#sgBox [data-act="sg-accept"]').length === 1`).catch(() => false)), 'the waiting suggestion shows on load');
  assert.doesNotMatch(await ev(`document.getElementById('sgBox').textContent`), /Not found word for word/, 'its quote passed the check');
  await frame().click('#sgBox [data-act="sg-accept"]');
  assert.ok(await wait(() => /lost visibility for six hours/.test(draftText())), 'the rewritten paragraph is saved');
  const d = JSON.parse(draftText()), p = d.sections[0].elements.find(e => e.uid === 'p1');
  assert.deepEqual(p.uses, ['Q-1']);
  assert.ok(await wait(() => pending() === 0));
  await page.close();
});
