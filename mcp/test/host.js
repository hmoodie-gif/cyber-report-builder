// The stand-in MCP Apps host the browser tests drive the real page with (F73). It plays the host's half of the MCP Apps
// postMessage protocol (stable spec 2026-01-26) from a page in Chromium: ui/initialize, the tool input and result,
// tools/call passed through to the real server over stdio, ui/open-link, ui/request-display-mode,
// ui/update-model-context, host context changes and ui/resource-teardown. The view runs in sandbox="allow-scripts"
// (an opaque origin with no browser storage) under the spec's default CSP plus font-src data: (the page's IBM Plex fonts are inlined, #76).
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {Client} from '@modelcontextprotocol/client';
import {StdioClientTransport} from '@modelcontextprotocol/client/stdio';

const require = createRequire(import.meta.url);
export const MCP = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const BUILDER = path.dirname(MCP);
export let chromium = null; try { ({chromium} = require('playwright')); } catch (e) {}
export const SKIP = !chromium && 'Playwright is not installed';

// the real base template page; built here if it is missing (dist/ is git-ignored)
export function basePageHtml(){
  const f = path.join(BUILDER, 'packs', 'base', 'dist', 'report-builder.html');
  if (!fs.existsSync(f)){
    const py = process.platform === 'win32' ? 'python' : 'python3';
    const r = spawnSync(py, ['-I', path.join(BUILDER, 'build.py'), 'base', ''], {cwd: BUILDER, env: {...process.env, PYTHONUTF8: '1'}, encoding: 'utf8'});
    if (r.status !== 0) throw new Error('could not build the base page: ' + (r.stderr || r.error));
  }
  return fs.readFileSync(f, 'utf8');
}

// the server over stdio, as Claude Desktop runs it
export async function startServer(fx, extraArgs = []){
  const env = {...process.env}; delete env.RB_STORE_ROOT; delete env.RB_RESEARCH; delete env.RB_REPORTS;
  const client = new Client({name: 'rb-stand-in-host', version: '1.0.0'});
  await client.connect(new StdioClientTransport({command: process.execPath, args: [path.join(MCP, 'server.js'), '--research', fx.research, '--reports', fx.reports, ...extraArgs], env, stderr: 'pipe'}));
  return client;
}

const HOST = String.raw`<!doctype html><html><body style="margin:0"><iframe id="v" sandbox="allow-scripts" style="width:1280px;height:800px;border:0"></iframe>
<script>
window.hostLog = [];          // every message from the view: {method, name?, params?}
window.blockTools = new Set(); // tool names the host refuses (a lost connection to the server)
window.refuse = new Set();     // view requests the host turns down (e.g. 'ui/message')
let pending = new Map(), nextId = 1;
window.startView = (shell, toolArgs, toolResult, caps, context) => {
  const v = document.getElementById('v');
  const csp = "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src data:; img-src 'self' data:; media-src 'self' data:; connect-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'self'";
  const send = m => v.contentWindow.postMessage(m, '*');
  window.hostSend = send;
  window.setContext = ctx => send({jsonrpc: '2.0', method: 'ui/notifications/host-context-changed', params: ctx});
  window.teardown = () => new Promise(res => { const id = 'h' + (nextId++); pending.set(id, res); send({jsonrpc: '2.0', id, method: 'ui/resource-teardown', params: {}}); });
  window.addEventListener('message', async e => {
    if (e.source !== v.contentWindow) return;
    const m = e.data; if (!m || m.jsonrpc !== '2.0') return;
    if (!m.method){ const r = pending.get(m.id); if (r){ pending.delete(m.id); r(m.result || m.error); } window.hostLog.push({method: 'response'}); return; }
    window.hostLog.push({method: m.method, name: m.params && m.params.name, params: m.method === 'tools/call' ? undefined : m.params});
    if (m.method === 'ui/initialize') return send({jsonrpc: '2.0', id: m.id, result: {protocolVersion: '2026-01-26', hostInfo: {name: 'stand-in', version: '0'}, hostCapabilities: caps, hostContext: context}});
    if (m.method === 'ui/notifications/initialized'){
      send({jsonrpc: '2.0', method: 'ui/notifications/tool-input', params: {arguments: toolArgs}});
      send({jsonrpc: '2.0', method: 'ui/notifications/tool-result', params: toolResult});
      return;
    }
    if (m.method === 'tools/call'){
      if (window.blockTools.has(m.params.name)) return send({jsonrpc: '2.0', id: m.id, error: {code: -32603, message: 'the host lost the server'}});
      try { send({jsonrpc: '2.0', id: m.id, result: await window.mcpCall(m.params.name, m.params.arguments || {})}); }
      catch (err) { send({jsonrpc: '2.0', id: m.id, error: {code: -32603, message: String(err)}}); }
      return;
    }
    if (window.refuse.has(m.method)) return send({jsonrpc: '2.0', id: m.id, error: {code: -32000, message: 'denied'}});
    if (m.method === 'ui/request-display-mode') return send({jsonrpc: '2.0', id: m.id, result: {mode: (context.availableDisplayModes || []).includes(m.params.mode) ? m.params.mode : context.displayMode}});
    if (m.id !== undefined) send({jsonrpc: '2.0', id: m.id, result: {}});
  });
  v.srcdoc = shell.replace('<head>', '<head><meta http-equiv="Content-Security-Policy" content="' + csp + '">');
};
</script></body></html>`;

export const FULL_CAPS = {serverTools: {}, openLinks: {}, updateModelContext: {text: {}}};
export const CONTEXT = {theme: 'dark', displayMode: 'inline', availableDisplayModes: ['inline', 'fullscreen'], platform: 'desktop'};

// Opens the view for a tool call. Returns {page, frame(), until(code, ms), errors, log()}.
// `tool` and `resource` pick another tool and its view (the inline card view: show_card, ui://tia-report-builder/card.html);
// `mapResult` changes the tool result before the view gets it (a host that drops _meta).
export async function openView({client, browser}, args, {context, sameOrigin = false, caps = FULL_CAPS, hostContext = CONTEXT, tool = 'open_report', resource = 'ui://tia-report-builder/builder.html', mapResult = r => r} = {}){
  const shell = (await client.readResource({uri: resource})).contents[0].text;
  const result = mapResult(await client.callTool({name: tool, arguments: args}));
  const page = await (context || browser).newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.exposeFunction('mcpCall', (name, a) => client.callTool({name, arguments: a}));
  // a real origin for the host page, so a same-origin frame (as Claude gives) has browser storage
  await page.route('http://host.test/', r => r.fulfill({contentType: 'text/html', body: HOST.replace('sandbox="allow-scripts"', sameOrigin ? 'sandbox="allow-scripts allow-same-origin"' : 'sandbox="allow-scripts"')}));
  await page.goto('http://host.test/');
  await page.evaluate(([s, a, r, c, x]) => window.startView(s, a, r, c, x), [shell, args, result, caps, hostContext]);
  const frame = () => page.frames().find(f => f !== page.mainFrame());
  const until = async (code, ms = 15000) => { const t = Date.now(); let last; while (Date.now() - t < ms){ try { last = await frame().evaluate(code); if (last) return last; } catch (e) { last = e.message; } await sleep(150); } return last; };
  const log = () => page.evaluate('window.hostLog');
  return {page, frame, until, errors, log};
}

export const sleep = ms => new Promise(r => setTimeout(r, ms));
// waits for a file to match a pattern (true) or gives up (false)
export async function fileMatches(file, re, ms = 12000){
  for (const t = Date.now(); Date.now() - t < ms; await sleep(150)){ try { if (re.test(fs.readFileSync(file, 'utf8'))) return true; } catch (e) {} }
  return false;
}
