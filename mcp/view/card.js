// The inline card and section view (F70, ticket #37): what show_card and show_section draw in the chat. A second, small
// UI resource (ui://tia-report-builder/card.html, lib/card-view.js), not the builder page. build.js bundles this file with
// the MCP Apps SDK into dist/card-view.html.
//
// Everything it draws comes from report files and is untrusted: all text is escaped, a colour or glyph is used only if it
// passes a strict pattern, and only http(s) links are offered, opened through the host (ui/open-link), never by the frame.
// "Open in the builder" asks the host to put a request in the chat (ui/message), so Claude calls open_report and the full
// builder opens; where the host does not take it, a line says what to ask Claude instead.
import {App, PostMessageTransport} from '@modelcontextprotocol/ext-apps';

(() => {
  const VIEW_META = 'tia-report-builder/view'; // lib/card-view.js
  const GLYPHS = new Set(['square', 'diamond', 'triangle', 'disc', 'quote', 'hexagon', 'target', 'ring', 'half', 'bracket', 'shield']);
  const app = new App({name: 'Report Builder card view', version: '0.1.0'}, {availableDisplayModes: ['inline']}, {autoResize: true});
  const root = () => document.getElementById('rb-card');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const safeUrl = u => { const s = String(u == null ? '' : u).trim(); return s.length <= 2000 && /^https?:\/\/[^\s"'<>`]+$/i.test(s) ? s : ''; };
  const arr = v => Array.isArray(v) ? v : [];
  const caps = () => app.getHostCapabilities() || {};
  let args = null, data = null, shown = false;

  // a type's colour and glyph as CSS custom properties, only from values that pass a strict pattern
  const typeStyle = t => {
    const out = [];
    if (t && /^#[0-9a-fA-F]{6}$/.test(String(t.colour || ''))) out.push(`--tc:${t.colour}`);
    if (t && GLYPHS.has(t.glyph)) out.push(`--tg:var(--g-${t.glyph})`);
    return out.length ? ` style="${out.join(';')}"` : '';
  };
  const link = (url, label) => { const u = safeUrl(url); return u ? `<a href="${esc(u)}" data-link title="${esc(u)}">${esc(label || u)}</a>` : esc(label); };
  const head = (chip, id, report) => `<div class="chips">${chip}${id ? `<span class="cid">${esc(id)}</span>` : ''}<span class="rep">${esc(report && report.title)}</span></div>`;
  const actions = () => `<div class="actions"><button type="button" class="btn" data-act="open-builder">Open the report</button><p class="note" id="rb-status" role="status"></p></div>`;

  function cardHtml(v){
    const c = v.card || {}, t = c.type || {};
    const quotes = arr(c.quotes).map(q => `<blockquote>${q.label ? `<span class="ql">${esc(q.label)}</span>` : ''}“${esc(q.text)}”${q.cite ? `<footer>${esc(q.cite)}</footer>` : ''}</blockquote>`).join('');
    const facts = arr(c.facts).length ? `<dl>${arr(c.facts).map(f => `<dt>${esc(f[0])}</dt><dd>${f[2] ? link(f[2], f[1]) : esc(f[1])}</dd>`).join('')}</dl>` : '';
    const links = arr(c.links).filter(l => l && safeUrl(l.url)).length ? `<h2>Source</h2><ul class="links">${arr(c.links).filter(l => l && safeUrl(l.url)).map(l => `<li>${link(l.url, l.label)}</li>`).join('')}</ul>` : '';
    return `<article class="card"${typeStyle(t)}>${head(`<span class="chip">${esc(t.label || 'Card')}</span>`, c.id, v.report)}
      <h1>${esc(c.title)}</h1>${c.sub ? `<p class="sub">${esc(c.sub)}</p>` : ''}${quotes}${c.snip ? `<p class="snip">${esc(c.snip)}</p>` : ''}${facts}${links}${actions()}</article>`;
  }

  function sectionHtml(v){
    const s = v.section || {};
    const paras = arr(s.paragraphs).map(p => `<p class="para">${esc(p.text)}${arr(p.uses).length ? `<span class="uses">Uses ${arr(p.uses).map(esc).join(', ')}</span>` : p.card ? `<span class="uses">On card ${esc(p.card)}</span>` : ''}</p>`).join('');
    const more = s.more > 0 ? `<p class="note">${Number(s.more) | 0} more in the builder.</p>` : '';
    const cards = arr(v.cards).length ? `<h2>Cards it cites</h2><div class="refs">${arr(v.cards).map(c => c.missing
      ? `<div class="refrow"><span class="ref missing">${esc(c.id)}</span><span class="note">Not in the library</span></div>`
      : `<div class="refrow"${typeStyle(c.type)}><span class="ref" title="${esc(c.type && c.type.label)}">${esc(c.id)}</span><span>${esc(c.title)}</span></div>`).join('')}</div>` : '';
    return `<article class="section">${head(`<span class="chip plain">Section</span>`, v.draft && v.draft.name, v.report)}
      <h1>${esc(s.title || 'Untitled section')}</h1>${s.claim ? `<p class="claim"><b>Claim:</b> ${esc(s.claim)}</p>` : ''}
      ${paras || '<p class="note">No paragraphs yet.</p>'}${more}${cards}${actions()}</article>`;
  }

  const status = text => { const el = document.getElementById('rb-status'); if (el) el.textContent = text; };
  const message = text => { root().innerHTML = `<p class="note err">${esc(text)}</p>`; };
  function render(v){
    if (!v || (v.kind !== 'card' && v.kind !== 'section')) return message('Nothing to show.');
    data = v; shown = true;
    root().innerHTML = v.kind === 'card' ? cardHtml(v) : sectionHtml(v);
  }

  // what to ask for: the report's id, and the card or section, only when they are plain ids
  const ok = (s, re) => typeof s === 'string' && re.test(s) ? s : '';
  function request(){
    const id = ok(data && data.report && data.report.id, /^[a-z0-9-]{1,40}$/);
    if (!id) return '';
    if (data.kind === 'card'){ const c = ok(data.card && data.card.id, /^[A-Za-z0-9][A-Za-z0-9._:-]{0,79}$/); return `Open report ${id} in the report builder${c ? ` (card ${c})` : ''}.`; }
    const s = ok(data.section && data.section.id, /^[A-Za-z0-9][A-Za-z0-9._:-]{0,63}$/), d = ok(data.draft && data.draft.id, /^[A-Za-z0-9_-]{1,64}$/);
    return `Open report ${id} in the report builder${s ? ` (draft ${d || 'main'}, section ${s})` : ''}.`;
  }
  async function openBuilder(btn){
    const art = data && data.report && safeUrl(data.report.artifact);
    if (art && /^https:\/\/claude\.ai\//.test(art)) return openLink(art); // the report's master copy is its Claude artifact (#136)
    const text = request();
    if (!text) return status('Ask in the chat to open this report in the builder.');
    btn.disabled = true;
    try {
      const r = await app.sendMessage({role: 'user', content: [{type: 'text', text}]});
      if (r && r.isError) throw new Error('declined');
      status('Asked in the chat to open the builder.');
    } catch (e) {
      btn.disabled = false;
      status(`This chat did not take the request. Ask in the chat: “${text}”`);
    }
  }
  async function openLink(url){
    const u = safeUrl(url); if (!u) return;
    if (!caps().openLinks) return status(`This host does not open links. The link: ${u}`);
    try { const r = await app.openLink({url: u}); if (r && r.isError) status('The link was not opened.'); }
    catch (e) { status('The link was not opened.'); }
  }
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[data-link]');
    if (a){ e.preventDefault(); openLink(a.getAttribute('href')); return; }
    const b = e.target.closest && e.target.closest('button[data-act="open-builder"]');
    if (b) openBuilder(b);
  });

  const theme = t => { if (t === 'light') document.documentElement.setAttribute('data-rb-theme', 'light'); else if (t) document.documentElement.removeAttribute('data-rb-theme'); };
  app.onhostcontextchanged = c => { if (c && c.theme) theme(c.theme); };
  app.ontoolinput = p => { args = p && p.arguments || null; };
  app.ontoolresult = async res => {
    if (res && res.isError) return message(`Could not show it: ${String((arr(res.content)[0] || {}).text || 'unknown error').slice(0, 300)}`);
    const v = res && res._meta && res._meta[VIEW_META];
    if (v) return render(v);
    // a host that dropped _meta: read the same data through the app-only op view.item
    if (!args || typeof args.report !== 'string' || !caps().serverTools) return message(args && (args.card_data || args.section_data) ? 'This host did not pass the item to the view. Ask in the chat to show it again.' : 'Nothing to show. Ask in the chat to open the report in the builder.');
    try {
      const {report, card, draft, section} = args;
      const r = await app.callServerTool({name: 'rb_view_item', arguments: {report, ...(card ? {card} : {}), ...(draft ? {draft} : {}), ...(section ? {section} : {})}});
      if (r && r.isError) return message(`Could not show it: ${String(r.structuredContent && r.structuredContent.error && r.structuredContent.error.message || 'unknown error').slice(0, 300)}`);
      if (!shown) render(r && r.structuredContent && r.structuredContent.value);
    } catch (e) { message('Could not show it: the host did not answer.'); }
  };
  app.onteardown = async () => ({});

  app.connect(new PostMessageTransport(window.parent, window.parent)).then(() => theme((app.getHostContext() || {}).theme)).catch(e => {
    console.error('Report Builder card view: could not connect to the host', e);
    message('This view runs inside an app that shows MCP Apps, such as Claude or the ChatGPT desktop app. It could not reach the app.');
  });
})();
