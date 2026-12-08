/* How to use (spec #164, tickets #165-#168): the leftmost tab, the analyst's guide to the whole tool.
   Chapters are data (HX_CHAPTERS, in chapters.js); each may have an animated diagram (HX_ANIM), annotated screenshots
   (HOWTO_IMG, WebP put in by build.py from engine/howto/shots/) and a Show me target. Everything here is fixed text
   written for the guide: no pack data reaches this HTML. Loaded before the engine script; it only defines things, and
   the engine calls howtoHTML() / howtoMount() from renderAll. */
const HX_SEEN_KEY = () => STORAGE + '-howto-seen-v1';
/* First open: How to use shows by itself the first time a builder is opened in this browser, then Build is the default.
   If the browser keeps nothing (storage refused), it never opens by itself. Tests set window.__RB_NO_HOWTO__. */
function howtoFirst(){
  if (window.__RB_NO_HOWTO__) return false;
  try { return localStorage.getItem(HX_SEEN_KEY()) !== '1'; } catch (e) { return false; }
}
function howtoSeen(){ try { localStorage.setItem(HX_SEEN_KEY(), '1'); } catch (e) {} }
const hx = {ch: null, rail: false, state: {}, timers: {}, io: null};
const HX_GROUPS = [['start', 'Start'], ['framework', 'Framework'], ['evidence', 'Evidence and writing'], ['finish', 'Finish']];
const HX_TICK = 1800; // ms between the steps of a diagram

/* one CSS block for every diagram: a part with class kN shows from step N, xN hides from step N, mN moves to its --to at step N */
(function hxStepCSS(){
  const r = [];
  for (let n = 1; n <= 9; n++) for (let k = 1; k <= n; k++) r.push(`.hx-svg[data-at="${n}"] .k${k}{opacity:1}`, `.hx-svg[data-at="${n}"] .x${k}{opacity:0!important}`, `.hx-svg[data-at="${n}"] .m${k}{transform:var(--to)}`);
  const s = document.createElement('style'); s.id = 'hxSteps'; s.textContent = r.join('\n'); document.head.appendChild(s);
})();

function hxImg(name){ // a screenshot as a data: URL (the MCP App's frame allows data: images but not blob:)
  const b64 = (typeof HOWTO_IMG === 'object' && HOWTO_IMG) ? HOWTO_IMG[name] : '';
  return b64 ? 'data:image/webp;base64,' + b64 : '';
}
const hxOrd = c => (/^\d+$/.test(c.n) ? Number(c.n) : 999); // chapters show in number order; "+" (For builders) last
const hxChapters = () => (typeof HX_CHAPTERS !== 'undefined' ? [...HX_CHAPTERS].sort((a, b) => hxOrd(a) - hxOrd(b)) : []);
/* a Show me target this builder has: its tab must exist (Claude edits only where the page saves to a database) */
function hxCanGo(go){
  if (!go) return false;
  const tabs = typeof TABS !== 'undefined' ? TABS.filter(t => t.id !== 'edits' || store.db) : [];
  return tabs.some(t => t.id === go.tab);
}
function hxGo(go){
  if (!hxCanGo(go)) return;
  ui.tab = go.tab; ui.open = null;
  if (go.tab === 'plan' && go.step) ui.plStep = go.step;
  if (go.tab === 'build'){
    if (go.out) ui.out = go.out; else if (ui.out !== 'edit' && ui.out !== 'canvas') ui.out = 'edit';
    if (go.side){ ui.side = go.side; ui.lib = true; savePanel(); }
  }
  render(); window.scrollTo(0, 0);
  if (go.sel) setTimeout(() => {
    const el = [...document.querySelectorAll(go.sel)].find(n => n.offsetParent !== null);
    if (!el) return;
    el.classList.add('hx-flash'); el.scrollIntoView({block: 'nearest'});
    setTimeout(() => el.classList.remove('hx-flash'), 2400);
  }, 60);
}

function hxAnimHTML(ch){
  const a = (typeof HX_ANIM !== 'undefined') && HX_ANIM[ch.anim]; if (!a) return '';
  const id = 'hxa-' + ch.id;
  return `<figure class="hx-stage" id="${id}" data-steps="${a.steps}" aria-label="${esc(a.label)}" style="margin:6px 0 0">
    <svg class="hx-svg" viewBox="${a.box || '0 0 1100 360'}" role="img" aria-label="${esc(a.label)}" data-at="0">${a.svg}</svg>
    <div class="hx-ctl"><button class="btn sm" type="button" data-act="hx-play" data-id="${id}">Pause</button><button class="btn sm" type="button" data-act="hx-replay" data-id="${id}">Replay</button>
    <span class="hx-bar" aria-hidden="true"><b></b></span><span data-hx-step aria-live="off">0 / ${a.steps}</span></div></figure>
    <p class="hx-cap">${a.cap}</p>`;
}
function hxShotHTML(s){
  const src = hxImg(s.img);
  if (!src) return '';
  const pins = s.pins || [];
  return `<figure class="hx-shot" style="margin:8px 0 0"><img alt="${esc(s.alt)}" src="${src}" width="1440" height="900" loading="lazy">
    ${pins.map((p, i) => `<button type="button" class="hx-pin" style="left:${p[0]}%;top:${p[1]}%" aria-label="${i + 1}: ${esc(p[2])}">${i + 1}</button><span class="hx-tip" role="tooltip" style="left:min(${p[0] + 2}%,calc(100% - 290px));top:${Math.min(p[1] + 2, 86)}%">${esc(p[2])}</span>`).join('')}</figure>
    ${pins.length ? `<ol class="hx-legend">${pins.map((p, i) => `<li><b>${i + 1}</b><span>${esc(p[2])}</span></li>`).join('')}</ol>` : ''}
    ${s.cap ? `<p class="hx-shotcap">${s.cap}</p>` : ''}`;
}
function hxChapterHTML(ch){
  const show = ch.show && hxCanGo(ch.show.go) ? `<button class="btn primary hx-show" type="button" data-act="hx-show" data-id="${esc(ch.id)}">Show me ${esc(ch.show.label)} →</button>` : '';
  return `<section class="hx-ch-sec" id="hx-${esc(ch.id)}" aria-labelledby="hxh-${esc(ch.id)}">
    <p class="hx-kick">${ch.kick}</p><h2 id="hxh-${esc(ch.id)}">${ch.h}</h2><p class="hx-lead">${ch.lead}</p>
    ${ch.say && ch.say.length ? `<ul class="hx-say" aria-label="What to say to Claude">${ch.say.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
    ${ch.before || ''}${hxAnimHTML(ch)}${(ch.shots || []).map(hxShotHTML).join('')}${ch.body || ''}
    ${ch.dos || ch.donts ? `<div class="hx-cols">${ch.dos ? `<div class="hx-box"><h4>Do</h4><ul>${ch.dos.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}${ch.donts ? `<div class="hx-box"><h4>Don't</h4><ul>${ch.donts.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}</div>` : ''}
    ${show}</section>`;
}
function howtoHTML(){
  howtoSeen();
  const chs = hxChapters();
  if (!hx.ch || !chs.some(c => c.id === hx.ch)) hx.ch = chs[0] ? chs[0].id : null;
  const nav = hx.rail
    ? `<nav class="lpr" aria-label="Chapters"><button type="button" data-act="hx-rail" aria-expanded="false" title="Show the chapters">${ICON.chevR}<span>Chapters</span></button></nav>`
    : `<aside class="lp fwp hx-nav" aria-label="How to use: chapters"><div class="lp-head fwp-head"><span class="det-label">How to use · ${chs.length} chapter${chs.length === 1 ? '' : 's'}</span><span class="sp"></span><button class="ibtn" type="button" data-act="hx-rail" aria-expanded="true" aria-label="Minimise the chapter list" title="Minimise">${ICON.minus}</button></div>
      <div class="fwp-body">${HX_GROUPS.map(([g, label]) => { const list = chs.filter(c => c.grp === g); return list.length ? `<p class="hx-grp">${esc(label)}</p>` + list.map(c => `<button type="button" class="hx-ch" data-act="hx-ch" data-id="${esc(c.id)}" aria-current="${c.id === hx.ch}"><i>${esc(c.n)}</i><span>${esc(c.nav)}</span></button>`).join('') : ''; }).join('')}</div></aside>`;
  return hxAI(`<div class="build dsplit hx-split${hx.rail ? ' p-rail' : ''}">${nav}<section class="dsplit-main"><div class="hx-main" id="hxMain">${chs.map(hxChapterHTML).join('')}</div></section></div>`);
}
/* the edits tab and its setting carry the host's assistant name (AI: Claude, or ChatGPT in the ChatGPT app), so the guide names them the same way */
const hxAI = html => AI === 'Claude' ? html : html.replace(/\bClaude edits\b/g, AI + ' edits');

/* ---------- the diagram player: plays once when it scrolls into view; Pause, Play, Replay; reduced motion shows the last step ---------- */
const hxReduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
function hxPaint(id){
  const st = document.getElementById(id), s = hx.state[id]; if (!st || !s) return;
  const n = Number(st.dataset.steps) || 1;
  st.querySelector('svg').setAttribute('data-at', String(s.at));
  st.querySelector('.hx-bar b').style.width = (s.at / n * 100) + '%';
  st.querySelector('[data-hx-step]').textContent = `${s.at} / ${n}`;
  st.querySelector('[data-act="hx-play"]').textContent = s.playing ? 'Pause' : s.at >= n ? 'Play again' : 'Play';
}
function hxTick(id){
  const st = document.getElementById(id), s = hx.state[id]; clearTimeout(hx.timers[id]);
  if (!st || !s || !s.playing) return;
  const n = Number(st.dataset.steps) || 1;
  s.at = Math.min(n, s.at + 1); if (s.at >= n) s.playing = false;
  hxPaint(id);
  if (s.playing) hx.timers[id] = setTimeout(() => hxTick(id), HX_TICK);
}
function hxPlay(id, from){
  const st = document.getElementById(id); if (!st) return;
  const n = Number(st.dataset.steps) || 1, s = hx.state[id] = hx.state[id] || {at: 0, playing: false, started: true};
  s.started = true; clearTimeout(hx.timers[id]);
  if (from !== undefined) s.at = from; else if (s.at >= n) s.at = 0;
  s.playing = true; hxTick(id);
}
function hxPause(id){ const s = hx.state[id]; if (!s) return; s.playing = false; clearTimeout(hx.timers[id]); hxPaint(id); }
function howtoMount(){
  if (hx.io){ hx.io.disconnect(); hx.io = null; }
  const stages = [...document.querySelectorAll('.hx-stage')]; if (!stages.length) return;
  const reduce = hxReduced();
  stages.forEach(st => {
    const id = st.id, n = Number(st.dataset.steps) || 1;
    const s = hx.state[id] = hx.state[id] || {at: reduce ? n : 0, playing: false, started: reduce};
    hxPaint(id);
    if (s.playing){ clearTimeout(hx.timers[id]); hx.timers[id] = setTimeout(() => hxTick(id), HX_TICK); }
  });
  if (reduce || typeof IntersectionObserver !== 'function') return;
  const hxObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const s = hx.state[e.target.id]; hxObs.unobserve(e.target);
    if (s && !s.started) hxPlay(e.target.id, 0);
  }), {threshold: .4});
  hx.io = hxObs;
  stages.forEach(st => { const s = hx.state[st.id]; if (!s.started) hxObs.observe(st); });
}
function hxScrollTo(id){
  hx.ch = id;
  document.querySelectorAll('.hx-nav button.hx-ch').forEach(b => b.setAttribute('aria-current', String(b.dataset.id === id)));
  const el = document.getElementById('hx-' + id); if (el) el.scrollIntoView({block: 'start'});
}
/* the chapter list follows the reading: the last chapter whose top has passed the header is current */
function hxSpy(){
  if (ui.tab !== 'howto') return;
  const top = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr')) || 64) + 40;
  let cur = null; document.querySelectorAll('.hx-ch-sec').forEach(s => { if (s.getBoundingClientRect().top <= top) cur = s.id.slice(3); });
  if (!cur){ const f = document.querySelector('.hx-ch-sec'); cur = f ? f.id.slice(3) : null; }
  if (cur && cur !== hx.ch){ hx.ch = cur; document.querySelectorAll('.hx-nav button.hx-ch').forEach(b => b.setAttribute('aria-current', String(b.dataset.id === cur))); }
}
window.addEventListener('scroll', () => { clearTimeout(hxSpy.t); hxSpy.t = setTimeout(hxSpy, 80); }, {passive: true});
/* clicks on How to use controls; returns true when it handled one (the engine's click handler asks first) */
function howtoClick(t){
  const a = t.dataset.act;
  if (a === 'hx-ch'){ hxScrollTo(t.dataset.id); return true; }
  if (a === 'hx-rail'){ hx.rail = !hx.rail; render(); return true; }
  if (a === 'hx-show'){ const ch = hxChapters().find(c => c.id === t.dataset.id); if (ch && ch.show) hxGo(ch.show.go); return true; }
  if (a === 'hx-play'){ const s = hx.state[t.dataset.id]; if (s && s.playing) hxPause(t.dataset.id); else hxPlay(t.dataset.id); return true; }
  if (a === 'hx-replay'){ hxPlay(t.dataset.id, 0); return true; }
  return false;
}
