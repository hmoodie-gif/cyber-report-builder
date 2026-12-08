// A small MCP client over stdio (JSON-RPC, newline-delimited): enough to list and call the tools of a server named in
// the Research folder's .mcp.json, such as the ATT&CK server (attack/mcp_server/server.py). One process per server, started on first use.
'use strict';
const {spawn} = require('child_process');
const fs = require('fs');
const path = require('path');

class McpServer {
  constructor(name, cfg, cwd){ this.name = name; this.cfg = cfg; this.cwd = cwd; this.proc = null; this.seq = 0; this.wait = new Map(); this.ready = null; this.buf = ''; }
  start(){
    if (this.ready) return this.ready;
    this.ready = new Promise((resolve, reject) => {
      const p = spawn(this.cfg.command, this.cfg.args || [], {cwd: this.cwd, env: {...process.env, ...(this.cfg.env || {})}, stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true});
      this.proc = p;
      p.on('error', e => { this.ready = null; reject(Object.assign(new Error(e.message), {code: 'server_not_connected'})); });
      p.on('exit', () => { this.proc = null; this.ready = null; for (const w of this.wait.values()) w.reject(Object.assign(new Error('server exited'), {code: 'server_not_connected'})); this.wait.clear(); });
      p.stderr.on('data', () => {});
      p.stdout.on('data', d => {
        this.buf += d.toString('utf8'); let i;
        while ((i = this.buf.indexOf('\n')) >= 0){
          const line = this.buf.slice(0, i).trim(); this.buf = this.buf.slice(i + 1);
          if (!line) continue;
          let msg; try { msg = JSON.parse(line); } catch (e) { continue; }
          const w = msg.id != null && this.wait.get(msg.id);
          if (w){ this.wait.delete(msg.id); msg.error ? w.reject(Object.assign(new Error(msg.error.message || 'error'), {code: 'tool_error'})) : w.resolve(msg.result); }
        }
      });
      this.request('initialize', {protocolVersion: '2025-06-18', capabilities: {}, clientInfo: {name: 'tia-report-builder', version: '0.1.0'}})
        .then(() => { this.notify('notifications/initialized', {}); resolve(); }, reject);
    });
    return this.ready;
  }
  request(method, params, ms = 120000){
    const id = ++this.seq;
    return new Promise((resolve, reject) => {
      if (!this.proc) return reject(Object.assign(new Error('not running'), {code: 'server_not_connected'}));
      const t = setTimeout(() => { this.wait.delete(id); reject(Object.assign(new Error('timed out'), {code: 'timeout'})); }, ms);
      this.wait.set(id, {resolve: v => { clearTimeout(t); resolve(v); }, reject: e => { clearTimeout(t); reject(e); }});
      this.proc.stdin.write(JSON.stringify({jsonrpc: '2.0', id, method, params}) + '\n');
    });
  }
  notify(method, params){ if (this.proc) this.proc.stdin.write(JSON.stringify({jsonrpc: '2.0', method, params}) + '\n'); }
  async listTools(){ await this.start(); return (await this.request('tools/list', {})).tools || []; }
  async callTool(name, args){ await this.start(); return this.request('tools/call', {name, arguments: args || {}}); }
  stop(){ if (this.proc) this.proc.kill(); }
}

class McpHost {
  constructor(repo){ this.repo = repo; this.servers = new Map(); }
  config(){ try { return JSON.parse(fs.readFileSync(path.join(this.repo, '.mcp.json'), 'utf8')).mcpServers || {}; } catch (e) { return {}; } }
  server(id){ // pages name a server "host:<name>"
    const name = String(id || '').replace(/^host:/, '');
    if (!this.servers.has(name)){ const cfg = this.config()[name]; if (!cfg || cfg.type && cfg.type !== 'stdio') return null; this.servers.set(name, new McpServer(name, cfg, this.repo)); }
    return this.servers.get(name);
  }
  async listTools(id){
    const s = this.server(id); if (!s) return {servers: []};
    try { return {servers: [{id, tools: await s.listTools()}]}; } catch (e) { return {servers: []}; }
  }
  async callTool(id, name, args){
    const s = this.server(id); if (!s) return {error: {code: 'server_not_found', message: `${id} is not in .mcp.json`}};
    try { return await s.callTool(name, args); } catch (e) { return {error: {code: e.code || 'tool_error', message: e.message}}; }
  }
  stop(){ for (const s of this.servers.values()) s.stop(); }
}

module.exports = {McpHost, McpServer};
