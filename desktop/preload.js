// Preload for a workspace page. The page gets window.__rbHost and nothing else from Node: invoke(op, args) for its
// store, Claude, ATT&CK lookups, downloads and images, and on(event, cb) for changes and streamed text. The engine
// (engine/template.html, rbHostClaude) turns this into the window.claude.use(name) API it already uses on claude.ai.
'use strict';
const {contextBridge, ipcRenderer} = require('electron');

const OPS = new Set(['db.get', 'db.set', 'db.update', 'db.delete', 'db.list', 'sample.available', 'sample.run', 'sample.abort',
  'mcp.listTools', 'mcp.callTool', 'downloads.save', 'assets.upload', 'dictation.start', 'dictation.stop', 'links.open']);
const EVENTS = new Set(['db.change', 'sample.text', 'dictation.state', 'dictation.partial', 'dictation.final']);

contextBridge.exposeInMainWorld('__rbHost', {
  invoke: (op, args) => OPS.has(op) ? ipcRenderer.invoke('rb', op, args) : Promise.reject(new Error('unknown op ' + op)),
  on: (event, cb) => { if (!EVENTS.has(event) || typeof cb !== 'function') return; ipcRenderer.on('rb:' + event, (_e, payload) => cb(payload)); }
});
