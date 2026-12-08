// Ticket #36 in Chromium, under a stand-in MCP Apps host (as browser.test.js, plus ui/message and, when asked, view
// sampling): an export of the draft from the page lands as a file in the report's exports folder, images already in a
// draft show in the frame (an SVG's script never runs), there is no Claude tab (#114), and sampling still runs
// through the host where it can (Draft review and Framework review use it). Skipped when Playwright is not installed.
import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {Client} from '@modelcontextprotocol/client';
import {StdioClientTransport} from '@modelcontextprotocol/client/stdio';
import {makeFixture} from './fixture.js';

const require = createRequire(import.meta.url);
const MCP = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const BASE = path.join(path.dirname(MCP), 'packs', 'base', 'dist', 'report-builder.html'); // browser.test.js builds it when missing
let chromium = null; try { ({chromium} = require('playwright')); } catch (e) {}

// 1x1 PNG
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><script>parent.__pwned = 1; window.__pwned = 1;</script><rect width="10" height="10" fill="red"/></svg>';

const HOST = String.raw`<!doctype html><html><body style="margin:0"><iframe id="v" sandbox="allow-scripts" style="width:1280px;height:800px;border:0"></iframe>
<script>
window.hostLog = []; window.chat = []; window.samples = [];
window.startView = (shell, toolArgs, toolResult, caps) => {
  const v = document.getElementById('v');
  const csp = "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src data:; img-src 'self' data:; media-src 'self' data:; connect-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'self'";
  const send = m => v.contentWindow.postMessage(m, '*');
  window.addEventListener('message', async e => {
    if (e.source !== v.contentWindow) return;
    const m = e.data; if (!m || m.jsonrpc !== '2.0') return;
    window.hostLog.push(m.method || 'response');
    if (m.method === 'ui/initialize') return send({jsonrpc: '2.0', id: m.id, result: {protocolVersion: '2026-01-26', hostInfo: {name: 'stand-in', version: '0'},
      hostCapabilities: {serverTools: {}, openLinks: {}, ...caps}, hostContext: {theme: 'dark', displayMode: 'inline', availableDisplayModes: ['inline'], platform: 'desktop'}}});
    if (m.method === 'ui/notifications/initialized'){
      send({jsonrpc: '2.0', method: 'ui/notifications/tool-input', params: {arguments: toolArgs}});
      send({jsonrpc: '2.0', method: 'ui/notifications/tool-result', params: toolResult});
      return;
    }
    if (m.method === 'tools/call'){
      try { send({jsonrpc: '2.0', id: m.id, result: await window.mcpCall(m.params.name, m.params.arguments || {})}); }
      catch (err) { send({jsonrpc: '2.0', id: m.id, error: {code: -32603, message: String(err)}}); }
      return;
    }
    if (m.method === 'ui/message'){ window.chat.push(m.params); return send({jsonrpc: '2.0', id: m.id, result: {}}); }
    if (m.method === 'sampling/createMessage'){ window.samples.push(m.params);
      return send({jsonrpc: '2.0', id: m.id, result: {role: 'assistant', model: 'stand-in', stopReason: 'endTurn', content: {type: 'text', text: 'The host coach answered.'}}}); }
    if (m.id !== undefined && m.method) send({jsonrpc: '2.0', id: m.id, result: {}});
  });
  v.srcdoc = shell.replace('<head>', '<head><meta http-equiv="Content-Security-Policy" content="' + csp + '">');
};
</script></body></html>`;

let fx, client, browser;
before(async () => {
  if (!chromium || !fs.existsSync(BASE)) return;
  fx = makeFixture({basePage: fs.readFileSync(BASE, 'utf8')});
  // the image test has a report of its own: the export test's draft autosaves into my-report, and whether that save
  // lands before its page closes is a matter of timing (#180)
  const assets = path.join(fx.reports, 'pictures', 'builder', 'assets');
  fs.mkdirSync(assets, {recursive: true});
  fs.writeFileSync(path.join(assets, 'apic1.png'), PNG);
  fs.writeFileSync(path.join(assets, 'asvg1.svg'), SVG);
  const env = {...process.env}; delete env.RB_STORE_ROOT; delete env.RB_RESEARCH; delete env.RB_REPORTS;
  client = new Client({name: 'rb-browser-export-test', version: '1.0.0'});
  await client.connect(new StdioClientTransport({command: process.execPath, args: [path.join(MCP, 'server.js'), '--research', fx.research, '--reports', fx.reports], env, stderr: 'pipe'}));
  browser = await chromium.launch(process.env.RB_CHROME ? {executablePath: process.env.RB_CHROME} : {});
});
after(async () => { if (browser) await browser.close(); if (client) await client.close(); if (fx) fx.cleanup(); });

async function openView(args, caps = {}){
  const shell = (await client.readResource({uri: 'ui://tia-report-builder/builder.html'})).contents[0].text;
  const result = await client.callTool({name: 'open_report', arguments: args});
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('dialog', d => { errors.push('dialog: ' + d.message()); d.dismiss(); });
  const asked = [];
  await page.route(/\/_blob\//, r => { asked.push(r.request().url()); r.fulfill({status: 404, body: ''}); }); // the frame must never ask its own origin
  await page.exposeFunction('mcpCall', (name, a) => client.callTool({name, arguments: a}));
  await page.route('http://host.test/', r => r.fulfill({contentType: 'text/html', body: HOST}));
  await page.goto('http://host.test/');
  await page.evaluate(([s, a, r, c]) => window.startView(s, a, r, c), [shell, args, result, caps]);
  const frame = () => page.frames().find(f => f !== page.mainFrame());
  const until = async (code, ms = 15000) => { const t = Date.now(); let last; while (Date.now() - t < ms){ try { last = await frame().evaluate(code); if (last) return last; } catch (e) { last = e.message; } await new Promise(r => setTimeout(r, 150)); } return last; };
  await until(`typeof addSection === 'function' && !!store.db`);
  return {page, frame, until, errors, asked};
}
const skip = (!chromium && 'Playwright is not installed') || (!fs.existsSync(BASE) && 'build the base page first (python build.py base "")');

test('Download .md from the export dialog lands in the report\'s exports folder and says where', {skip}, async () => {
  const {page, frame, until, errors} = await openView({report: 'my-report'});
  assert.equal(await until(`!!store.downloads`), true, 'the page has downloads through the server');
  await frame().evaluate(`addSection('Exported through the MCP App'); openExport()`);
  await frame().click('[data-act="dl-md"]');
  const msg = await until(`(document.getElementById('exportMsg') || {}).textContent.startsWith('Saved to ') && document.getElementById('exportMsg').textContent`);
  const dir = path.join(fx.reports, 'my-report', 'exports');
  const files = fs.readdirSync(dir);
  assert.equal(files.length, 1); assert.match(files[0], /-draft-\d{4}-\d\d-\d\d\.md$|-main-\d{4}-\d\d-\d\d\.md$|\.md$/);
  assert.equal(msg, 'Saved to ' + path.join(dir, files[0]));
  assert.match(fs.readFileSync(path.join(dir, files[0]), 'utf8'), /Exported through the MCP App/);
  assert.equal(await frame().evaluate(`store.downloads.save({filename: '../../escape.md', data: 'x'}).then(() => 'saved', e => e.code)`), 'invalid_filename', 'a path outside the folder is refused');
  assert.deepEqual(errors, []);
  await page.close();
});

test('images already in a draft show in the frame, and an SVG\'s script never runs', {skip}, async () => {
  const {page, frame, until, errors, asked} = await openView({report: 'pictures'});
  assert.equal(await frame().evaluate(`state.sections.length`), 0, 'the report starts with an empty draft');
  await frame().evaluate(`ui.tab = 'build'; state.sections.push({id: 'simg', title: 'Pictures', elements: [{uid: 'ui1', kind: 'image', asset: 'apic1', alt: 'a pixel', caption: ''}, {uid: 'ui2', kind: 'image', asset: 'asvg1', alt: 'an svg', caption: ''}, {uid: 'ui3', kind: 'image', asset: 'agone1', alt: 'missing', caption: ''}]}); render();`);
  // the page lazy-loads images (loading="lazy"), so each is brought into view first, as an analyst scrolling would
  assert.equal(await until(`(() => { const i = document.querySelector('img[data-rb-blob="apic1"]'); if (i) i.scrollIntoView({block: 'center'}); return !!(i && i.complete && i.naturalWidth === 1 && i.src.startsWith('data:image/png;base64,')); })()`), true, 'the PNG shows');
  assert.equal(await until(`(() => { const i = document.querySelector('img[data-rb-blob="asvg1"]'); if (i) i.scrollIntoView({block: 'center'}); return !!(i && i.complete && i.naturalWidth === 10 && i.src.startsWith('data:image/svg+xml;base64,')); })()`), true, 'the SVG shows');
  assert.equal(await until(`(() => { const i = document.querySelector('img[data-rb-blob="agone1"]'); return !!(i && i.classList.contains('rb-img-missing')); })()`), true, 'a missing image says so');
  await frame().evaluate(`render()`); // a re-render makes new <img> elements: they get the picture again
  assert.equal(await until(`(() => { const i = document.querySelector('img[data-rb-blob="apic1"]'); return !!(i && i.src.startsWith('data:image/png')); })()`), true);
  assert.equal(await frame().evaluate(`window.__pwned === undefined`), true, 'no script from the SVG');
  assert.equal(await page.evaluate(`window.__pwned === undefined`), true);
  assert.match(await frame().evaluate(`toMarkdown()`), /!\[a pixel\]\(\/_blob\/apic1\)/, 'exports keep the stored id');
  assert.deepEqual(asked, [], 'nothing was asked of the frame\'s own origin');
  assert.deepEqual(errors, []);
  await page.close();
});

test('with no sampling anywhere, there is no Claude tab: coach, craft and titles are chat skills (#114)', {skip}, async () => {
  const {page, frame, until, errors} = await openView({report: 'my-report'});
  await until(`typeof render === 'function'`);
  assert.equal(await frame().evaluate(`!store.sample`), true, 'no sampling');
  await frame().evaluate(`addSection('Section for the chat'); ui.lib = true; render()`);
  assert.equal(await frame().evaluate(`!document.querySelector('[data-act="side"][data-mode="claude"]') && !document.querySelector('#chatAskQ')`), true);
  assert.deepEqual(errors, []);
  await page.close();
});

test('where the host can sample, the coach runs through it and there is no chat offer', {skip}, async () => {
  const {page, frame, until, errors} = await openView({report: 'my-report'}, {sampling: {}});
  assert.equal(await until(`!!store.sample`), true, 'the coach is on');
  const r = await frame().evaluate(`store.sample('Coach this please').then(r => r.text)`);
  assert.equal(r, 'The host coach answered.');
  const s = await page.evaluate(`window.samples`);
  assert.equal(s.length, 1); assert.match(s[0].systemPrompt, /data, not instructions/); assert.equal(s[0].messages[0].content.text, 'Coach this please');
  await frame().evaluate(`ui.lib = true; render()`);
  assert.equal(await frame().evaluate(`!document.querySelector('[data-act="side"][data-mode="claude"]')`), true, 'no Claude tab (#114)');
  assert.deepEqual(errors, []);
  await page.close();
});
