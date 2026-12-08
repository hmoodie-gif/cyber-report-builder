// TIA Report Builder, desktop app. One window: a top bar (Home, then one tab per open workspace) over either Home
// or a workspace. Each workspace is its built builder page in its own view, with its own browser storage
// (partition persist:ws-<id>) and its own store folder (<research item>/builder/store), so no data crosses workspaces.
'use strict';
const {app, BrowserWindow, WebContentsView, ipcMain, dialog, shell, session, protocol, Menu} = require('electron');
const fs = require('fs');
const path = require('path');
const {Store} = require('./lib/store');
const {McpHost} = require('./lib/mcp');
const claude = require('./lib/claude');
const {Dictation} = require('./lib/dictation');
const W = require('./lib/workspaces');

if (process.env.RB_TEST) app.setPath('userData', path.join(process.env.RB_TEST, 'userdata')); // tests never touch the real app's storage
protocol.registerSchemesAsPrivileged([{scheme: 'rb', privileges: {standard: true, secure: true, supportFetchAPI: true, stream: true}}]);

const BAR = 46;
let win = null, settings = null, mcp = null;
const open = new Map(); // id -> {w, view, store, unwatch}
let active = 'home';

/* ---------- settings: where the Research folder is ---------- */
function settingsFile(){ return path.join(app.getPath('userData'), 'settings.json'); }
function defaultRepo(){
  const fromSource = path.resolve(__dirname, '..', '..', '..'); // desktop/ -> report-builder -> tools -> Research
  if (W.hasRegistry(fromSource)) return fromSource;
  return path.join(app.getPath('documents'), 'Research');
}
function loadSettings(){
  let s = {}; try { s = JSON.parse(fs.readFileSync(settingsFile(), 'utf8')); } catch (e) {}
  if (!s.repo || !W.hasRegistry(s.repo)) s.repo = defaultRepo();
  if (s.fonts == null) s.fonts = ''; // no font files needed since the Console design moved to IBM Plex (2026-11-27)
  return s;
}
function saveSettings(){ fs.mkdirSync(path.dirname(settingsFile()), {recursive: true}); fs.writeFileSync(settingsFile(), JSON.stringify(settings, null, 2)); }
const workspaces = () => W.load(settings.repo);
const wsById = id => workspaces().find(w => w.id === id);

/* ---------- serving a workspace's page: rb://ws/ is the page, rb://ws/_blob/<id> its images ---------- */
const MIME = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.md': 'text/plain; charset=utf-8'};
// The handler looks the workspace up on every request: a partition's handler outlives its view, so a handler that kept
// the workspace it was made with would keep serving the old Research folder after "Choose the Research folder".
// Uploaded images are user files, not part of the page: they are served with a CSP sandbox so an SVG with script in it
// can never run with the page's desktop host.
const BLOB_HEADERS = {'content-security-policy': "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox", 'x-content-type-options': 'nosniff'};
function serve(id){
  return async req => {
    const w = wsById(id); if (!w) return new Response('not found', {status: 404});
    const u = new URL(req.url); let rel = decodeURIComponent(u.pathname).replace(/^\/+/, '');
    let headers = {};
    let file;
    if (!rel || rel === 'index.html') file = W.pageFile(settings.repo, w);
    else if (rel.startsWith('_blob/')){
      const id = rel.slice(6); if (!/^[A-Za-z0-9_-]{1,80}$/.test(id)) return new Response('bad id', {status: 400});
      const dir = W.assetDir(w); const hit = (fs.existsSync(dir) ? fs.readdirSync(dir) : []).find(n => n.startsWith(id + '.'));
      if (!hit) return new Response('not found', {status: 404}); file = path.join(dir, hit); headers = BLOB_HEADERS;
    } else if (w.kind === 'page'){ // a plain page may load files beside it, inside its own folder only
      file = path.resolve(path.dirname(W.pageFile(settings.repo, w)), rel);
      if (!file.startsWith(w.abs + path.sep)) return new Response('outside the folder', {status: 403});
    } else return new Response('not found', {status: 404});
    if (!fs.existsSync(file)) return new Response(w.kind === 'builder' ? notBuilt(w) : 'not found', {status: w.kind === 'builder' ? 200 : 404, headers: {'content-type': 'text/html; charset=utf-8'}});
    return new Response(fs.readFileSync(file), {headers: {...headers, 'content-type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream'}});
  };
}
const escHtml = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const notBuilt = w => `<!doctype html><meta charset="utf-8"><body style="background:#0b0b0e;color:#e8e8ec;font:14px system-ui;padding:40px">
  <h2>${escHtml(w.title)} is not built yet</h2><p>Use Rebuild on Home (it runs <code>build.py ${escHtml(w.pack)}</code>).</p></body>`;

/* ---------- the window and its views ---------- */
function layout(){
  if (!win) return;
  const [cw, ch] = win.getContentSize();
  for (const [id, o] of open){ o.view.setBounds({x: 0, y: BAR, width: cw, height: Math.max(0, ch - BAR)}); o.view.setVisible(id === active); }
}
function sendShell(){ if (win) win.webContents.send('shell:state', {active, open: [...open.keys()].map(id => ({id, title: open.get(id).w.title}))}); }
function show(id){ active = open.has(id) ? id : 'home'; layout(); sendShell(); if (active !== 'home') open.get(active).view.webContents.focus(); }

function openWorkspace(id){
  if (open.has(id)){ show(id); return; }
  const w = wsById(id); if (!w) return;
  const part = 'persist:ws-' + id, ses = session.fromPartition(part);
  if (!ses.protocol.isProtocolHandled('rb')) ses.protocol.handle('rb', serve(id));
  ses.setPermissionRequestHandler((wc, perm, cb) => cb(perm === 'clipboard-sanitized-write'));
  const view = new WebContentsView({webPreferences: {partition: part, preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: true}});
  view.webContents.setWindowOpenHandler(({url}) => { if (/^https?:/i.test(url)) shell.openExternal(url); return {action: 'deny'}; });
  view.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('rb://ws/')){ e.preventDefault(); if (/^https?:/i.test(url)) shell.openExternal(url); } });
  const store = w.kind === 'builder' ? new Store(W.storeDir(w)) : null;
  let unwatch = null;
  if (store){ store.watch(); unwatch = store.onChange(p => { if (!view.webContents.isDestroyed()) view.webContents.send('rb:db.change', {path: p}); }); }
  win.contentView.addChildView(view);
  open.set(id, {w, view, store, unwatch});
  view.webContents.loadURL('rb://ws/index.html');
  show(id);
}
function closeWorkspace(id){
  const o = open.get(id); if (!o) return;
  if (o.unwatch) o.unwatch(); if (o.store) o.store.close(); if (o.dict) o.dict.stop();
  win.contentView.removeChildView(o.view); o.view.webContents.close();
  open.delete(id); show(active === id ? 'home' : active);
}
function ownerOf(sender){ for (const o of open.values()) if (o.view.webContents === sender) return o; return null; }

/* ---------- what a workspace page may ask for (preload.js lists the ops) ---------- */
ipcMain.handle('rb', async (e, op, a = {}) => {
  const o = ownerOf(e.sender); if (!o) throw new Error('not a workspace');
  const {w, store} = o;
  if (op.startsWith('db.') && !store) throw new Error('this workspace has no store'); // a plain page workspace
  switch (op){
    case 'db.get': return store.get(a.path);
    case 'db.set': return store.set(a.path, a.data);
    case 'db.update': return store.update(a.path, a.data);
    case 'db.delete': return store.delete(a.path);
    case 'db.list': return store.list(a.collection, a.limit);
    case 'sample.available': return claude.available();
    case 'sample.run': return claude.run(a, text => { if (!e.sender.isDestroyed()) e.sender.send('rb:sample.text', {id: a.id, text}); });
    case 'sample.abort': claude.abort(a.id); return true;
    case 'dictation.start': {
      if (!o.dict) o.dict = new Dictation((ev, payload) => { if (!o.view.webContents.isDestroyed()) o.view.webContents.send('rb:dictation.' + ev, payload); });
      return o.dict.start();
    }
    case 'dictation.stop': return o.dict ? o.dict.stop() : {ok: true};
    case 'links.open': { const u = String(a.url || ''); if (!/^https?:\/\//i.test(u)) throw new Error('only http(s) links open'); await shell.openExternal(u); return true; }
    case 'mcp.listTools': return mcp.listTools(a.server);
    case 'mcp.callTool': return mcp.callTool(a.server, a.name, a.args);
    case 'downloads.save': {
      const dir = path.join(w.abs, 'exports'); fs.mkdirSync(dir, {recursive: true});
      const r = await dialog.showSaveDialog(win, {defaultPath: path.join(dir, path.basename(String(a.filename || 'export.md')))});
      if (r.canceled || !r.filePath) return {declined: true};
      fs.writeFileSync(r.filePath, String(a.data), 'utf8'); return {saved: true, path: r.filePath};
    }
    case 'assets.upload': {
      const ext = {png: 'png', jpeg: 'jpg', jpg: 'jpg', gif: 'gif', webp: 'webp', svg: 'svg'}[String(a.type || '').replace('image/', '').replace('+xml', '')] || 'bin';
      const buf = Buffer.from(String(a.b64 || ''), 'base64'); if (buf.length > 15 * 1024 * 1024) throw new Error('too large');
      const id = 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), dir = W.assetDir(w);
      fs.mkdirSync(dir, {recursive: true}); fs.writeFileSync(path.join(dir, `${id}.${ext}`), buf); return {id};
    }
  }
  throw new Error('unknown op ' + op);
});

/* ---------- the shell (top bar and Home) ---------- */
ipcMain.handle('shell', async (e, op, a = {}) => {
  if (!win || win.isDestroyed() || e.sender !== win.webContents) throw new Error('not the shell'); // workspace pages never reach Home's ops; a closed window has no webContents to compare
  switch (op){
    case 'list': return {repo: settings.repo, fonts: settings.fonts, items: workspaces().map(w => W.info(settings.repo, w)), active, open: [...open.keys()]};
    case 'open': openWorkspace(a.id); return true;
    case 'close': closeWorkspace(a.id); return true;
    case 'show': show(a.id); return true;
    case 'folder': { const w = wsById(a.id); if (w) shell.openPath(w.abs); return true; }
    case 'rebuild': {
      const w = wsById(a.id); if (!w || w.kind !== 'builder') return {ok: false, log: 'not a builder'};
      const r = await W.rebuild(settings.repo, w, settings.fonts);
      if (r.ok) try { W.promote(settings.repo, w); } catch (err) { r.ok = false; r.log += '\n' + err.message; }
      const o = open.get(a.id); if (r.ok && o) o.view.webContents.reload();
      return r;
    }
    case 'pick-repo': {
      const r = await dialog.showOpenDialog(win, {properties: ['openDirectory'], defaultPath: settings.repo, title: 'The Research folder'});
      if (!r.canceled && r.filePaths[0] && W.hasRegistry(r.filePaths[0])){
        for (const id of [...open.keys()]) closeWorkspace(id);
        settings.repo = r.filePaths[0]; saveSettings(); mcp.stop(); mcp = new McpHost(settings.repo); return true;
      }
      return false;
    }
  }
});

function createWindow(){
  win = new BrowserWindow({width: 1600, height: 980, minWidth: 900, minHeight: 600, backgroundColor: '#0b0b0e', title: 'TIA Report Builder',
    webPreferences: {preload: path.join(__dirname, 'shell', 'preload-shell.js'), contextIsolation: true, sandbox: true}});
  win.loadFile(path.join(__dirname, 'shell', 'index.html'));
  win.on('resize', layout);
  win.webContents.on('did-finish-load', sendShell);
}

app.whenReady().then(() => {
  settings = loadSettings(); mcp = new McpHost(settings.repo);
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    {label: 'File', submenu: [{label: 'Home', accelerator: 'CmdOrCtrl+Shift+H', click: () => show('home')}, {label: 'Choose the Research folder…', click: () => win.webContents.send('shell:pick-repo')}, {type: 'separator'}, {role: 'quit'}]},
    {label: 'Edit', submenu: [{role: 'undo'}, {role: 'redo'}, {type: 'separator'}, {role: 'cut'}, {role: 'copy'}, {role: 'paste'}, {role: 'selectAll'}]},
    {label: 'View', submenu: [{label: 'Reload workspace', accelerator: 'CmdOrCtrl+R', click: () => { const o = open.get(active); if (o) o.view.webContents.reload(); else win.webContents.reload(); }},
      {label: 'Developer tools', accelerator: 'CmdOrCtrl+Shift+I', click: () => { const o = open.get(active); (o ? o.view.webContents : win.webContents).openDevTools({mode: 'detach'}); }},
      {type: 'separator'}, {role: 'resetZoom'}, {role: 'zoomIn'}, {role: 'zoomOut'}, {role: 'togglefullscreen'}]}
  ]));
  createWindow();
  if (process.env.RB_OPEN) for (const id of process.env.RB_OPEN.split(',')) openWorkspace(id);
  if (process.env.RB_TEST) require('./lib/selftest')(module.exports, process.env.RB_TEST);
});
app.on('window-all-closed', () => { if (mcp) mcp.stop(); app.quit(); });

module.exports = {repo: () => settings.repo, openWorkspace, closeWorkspace, show, get open(){ return open; }, get win(){ return win; }};
