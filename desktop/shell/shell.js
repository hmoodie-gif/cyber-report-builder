'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const when = iso => iso ? new Date(iso).toLocaleString('en-AU', {dateStyle: 'medium', timeStyle: 'short'}) : '';
let state = {active: 'home', open: []}, items = [], busy = new Set(), logs = {};

function paintBar(){
  $('#homeBtn').setAttribute('aria-current', String(state.active === 'home'));
  $('#tabs').innerHTML = state.open.map(t => `<button class="tab" type="button" data-show="${esc(t.id)}" aria-current="${t.id === state.active}" title="${esc(t.title)}"><span>${esc(t.title)}</span><span class="x" data-close="${esc(t.id)}" role="button" aria-label="Close ${esc(t.title)}" title="Close">×</span></button>`).join('');
  $('#home').hidden = state.active !== 'home';
}
function card(it){
  const st = it.status === 'ready' ? 'ready' : it.status === 'stale' ? 'stale' : 'not';
  const facts = it.kind === 'builder' ? [
      ['Status', `<span class="st ${st}">${esc(it.status)}</span>${it.built ? ` · built ${esc(when(it.built))}` : ''}`],
      ...(it.cards != null ? [['Cards', esc(it.cards)]] : []),
      ['Drafts', it.drafts && it.drafts.length ? esc(it.drafts.join(', ')) + (it.archived ? ` (+${it.archived} archived)` : '') : 'none yet'],
      ...(it.edited ? [['Last edit', esc(when(it.edited))]] : []),
      ['Folder', `<code>${esc(it.folder)}</code>`]]
    : [['Folder', `<code>${esc(it.folder)}</code>`]];
  return `<article class="ws" data-id="${esc(it.id)}">
    <div class="ws-top"><h2>${esc(it.title)}</h2><span class="kind">${it.kind === 'builder' ? 'builder' : 'page'}</span></div>
    ${it.blurb ? `<p>${esc(it.blurb)}</p>` : ''}
    <dl class="facts">${facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
    ${logs[it.id] ? `<pre class="log">${esc(logs[it.id])}</pre>` : ''}
    <div class="acts">
      <button class="btn primary" type="button" data-open="${esc(it.id)}" ${it.kind === 'builder' && !it.built ? 'disabled title="Build it first"' : ''}>${state.open.some(o => o.id === it.id) ? 'Go to' : 'Open'}</button>
      ${it.kind === 'builder' ? `<button class="btn" type="button" data-rebuild="${esc(it.id)}" ${busy.has(it.id) ? 'disabled' : ''}>${busy.has(it.id) ? 'Building…' : 'Rebuild'}</button>` : ''}
      <button class="btn ghost" type="button" data-folder="${esc(it.id)}">Open folder</button>
    </div></article>`;
}
async function refresh(){
  const r = await window.shell.call('list');
  items = r.items; $('#repoPath').textContent = r.repo;
  $('#grid').innerHTML = items.map(card).join('');
  $('#note').textContent = '';
}
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-close],[data-show],[data-open],[data-rebuild],[data-folder],#homeBtn,#repoBtn'); if (!t) return;
  if (t.dataset.close){ e.stopPropagation(); await window.shell.call('close', {id: t.dataset.close}); return; }
  if (t.dataset.show) return window.shell.call('show', {id: t.dataset.show});
  if (t.dataset.open) return window.shell.call('open', {id: t.dataset.open});
  if (t.dataset.folder) return window.shell.call('folder', {id: t.dataset.folder});
  if (t.id === 'homeBtn'){ await window.shell.call('show', {id: 'home'}); return refresh(); }
  if (t.id === 'repoBtn'){ if (await window.shell.call('pick-repo')) refresh(); return; }
  if (t.dataset.rebuild){
    const id = t.dataset.rebuild; busy.add(id); logs[id] = ''; await refresh();
    const r = await window.shell.call('rebuild', {id}); busy.delete(id);
    logs[id] = r.ok ? '' : (r.log || 'Build failed'); refresh();
  }
});
window.shell.onState(s => { state = s; paintBar(); refresh(); });
window.shell.onPickRepo(async () => { if (await window.shell.call('pick-repo')) refresh(); });
paintBar(); refresh();
