/* An in-memory stand-in for the artifact `db` capability, loaded before the page so a runtime (base template) build boots against it.
   window.__SEED__ = {"cards/F-01": {...}, ...} pre-loads documents. window.__DELAY__ = {"meta/drafts": 6000} delays a path's first snapshot.
   __db.failOn = 'drafts/' makes writes under that path fail with __db.failCode (default 'unavailable'). window.__db exposes the documents and lets a test write "from elsewhere". */
(function(){
  const docs = new Map(Object.entries(window.__SEED__ || {})), subs = [], writes = [];
  const copy = v => JSON.parse(JSON.stringify(v)), meta = {fromCache: false, hasPendingWrites: false};
  const snapDoc = path => { const d = docs.get(path); return {id: path.split('/').pop(), exists: d !== undefined, data: () => d === undefined ? undefined : copy(d), metadata: meta}; };
  const snapCol = (path, n) => { const pre = path + '/', ds = [...docs.keys()].filter(k => k.startsWith(pre) && !k.slice(pre.length).includes('/')).sort().slice(0, n).map(snapDoc); return {docs: ds, size: ds.length, empty: !ds.length, docChanges: () => [], metadata: meta}; };
  const fire = path => setTimeout(() => subs.slice().forEach(s => { if (s.kind === 'doc' && s.path === path) s.fn(snapDoc(path)); if (s.kind === 'col' && path.startsWith(s.path + '/') && !path.slice(s.path.length + 1).includes('/')) s.fn(snapCol(s.path, s.n)); }), 0);
  const sub = s => { subs.push(s); setTimeout(() => s.fn(s.kind === 'doc' ? snapDoc(s.path) : snapCol(s.path, s.n)), (window.__DELAY__ || {})[s.path] || 0); return () => { const i = subs.indexOf(s); if (i > -1) subs.splice(i, 1); }; };
  const put = (path, data) => { if (window.__db.failOn && path.startsWith(window.__db.failOn)) throw {code: window.__db.failCode || 'unavailable', message: 'stub'}; if (JSON.stringify(data).length > 262144) throw {code: 'invalid_argument', message: 'too large'}; docs.set(path, copy(data)); writes.push(path); fire(path); };
  const doc = path => ({id: path.split('/').pop(), path, get: async () => snapDoc(path), set: async data => put(path, data), update: async data => put(path, {...(docs.get(path) || {}), ...data}),
    delete: async () => { docs.delete(path); writes.push('-' + path); fire(path); }, onSnapshot: fn => sub({kind: 'doc', path, fn}), collection: p => col(path + '/' + p)});
  const col = (path, n = 1000) => ({path, limit: k => col(path, k), get: async () => snapCol(path, n), onSnapshot: fn => sub({kind: 'col', path, n, fn}), doc: id => doc(path + '/' + id)});
  window.__db = {docs, writes, failOn: null, failCode: null, set(path, data){ docs.set(path, copy(data)); fire(path); }, del(path){ docs.delete(path); fire(path); }};
  const caps = {db: {doc, collection: col}, user: {can: async () => true, isOwner: () => true, canEdit: () => true}};
  if (window.__DESKTOP__){ // a fake `desktop` namespace (#117): {install: 'available'|'installed'|..., fs: true for the installed app's window, perm: 'granted'|'prompt'|'denied'|'unavailable'}
    const D = window.__DESKTOP__, files = new Map(), dirs = new Set(['/home/me/report']), calls = [], W = window.__desktop = {files, dirs, calls, icon: null, failWrite: false};
    const err = c => new Error(c + ': stub'), need = () => { if (D.perm !== 'granted') throw err('EPERM'); };
    const desk = {install: {state: async () => D.install || 'unavailable', request: async () => { calls.push('install.request'); D.install = 'installed'; return 'installed'; }, open: async () => { calls.push('install.open'); return 'opened'; }}};
    if (D.fs) Object.assign(desk, {
      permissions: {state: async () => D.perm, request: async () => { calls.push('perm.request'); if (D.perm === 'prompt') D.perm = 'granted'; return {'full-access': D.perm}; }, manage: async () => { calls.push('perm.manage'); }},
      app: {dock: {setIcon: async url => { calls.push('setIcon'); W.icon = url; return {written: true}; }}},
      fs: {stat: async p => { need(); if (dirs.has(p)) return {isDirectory: true, isFile: false}; if (files.has(p)) return {isDirectory: false, isFile: true}; throw err('ENOENT'); },
        mkdir: async p => { need(); dirs.add(p); },
        writeFile: async (p, data) => { need(); if (W.failWrite) throw err('EACCES'); files.set(p, String(data)); }}});
    caps.desktop = Object.freeze(desk);
  }
  if (window.__SAMPLE__){ // a recording `sample` host (#69): every prompt is kept in __prompts; sample.json answers __SAMPLE__.json
    const prompts = window.__prompts = [], f = async prompt => { prompts.push(String(prompt)); return 'ok'; };
    f.json = async prompt => { prompts.push(String(prompt)); return JSON.parse(JSON.stringify(window.__SAMPLE__.json || {})); };
    caps.sample = f;
  }
  window.claude = {use: async name => caps[name] ?? null};
})();
