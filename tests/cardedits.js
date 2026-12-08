/* Headless test of card edits on a built (folder) pack (#97): "Edit this element" keeps the edit beside the baked card in meta/cardedits,
   lays it over the card on load, marks it, reverts it, flags a source that changed and keeps an edit whose card left the library.
   Run by run_cardedits.py against the in-memory database in runtime-stub.js. Every line is "ok ..." or "FAIL ...". */
(function(){
  const out = [], $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ok = (name, cond, detail) => out.push((cond ? 'ok   ' : 'FAIL ') + name + (cond || detail === undefined ? '' : ' :: ' + String(detail).slice(0, 300)));
  const wait = ms => new Promise(r => setTimeout(r, ms)), tick = () => wait(40);
  const click = sel => { const el = typeof sel === 'string' ? $(sel) : sel; if (!el) throw new Error('nothing to click: ' + sel); el.click(); };
  const type = (sel, v) => { const el = $(sel); if (!el) throw new Error('nothing to type in: ' + sel); el.value = v; el.dispatchEvent(new Event('input', {bubbles: true})); };
  const details = id => { ui.tab = 'build'; ui.open = id; ui.side = 'detail'; ui.lib = true; render(); };
  const run = async () => {
    await wait(600);
    const vul = new Set(TYPES.filter(t => t.role === 'vulnerability').map(t => t.k));
    const base = BAKED.cards.find(c => !vul.has(c.type) && c.title), id = base.id;
    if (window.__CASE__ === 'reload'){ // a saved edit is laid over the baked card on load
      ok('reload: the saved edit is applied on load', CARDS.get(id).title === 'Edited before the reload' && CARDS.get(id).edited, JSON.stringify(CARDS.get(id)).slice(0, 200));
      ok('reload: a stored hash that does not match says the source changed', CARDS.get(id).edited === 'changed');
      ok('reload: the baked data is untouched', BAKED.cards.find(c => c.id === id).title === base.title && base.title !== 'Edited before the reload');
      return;
    }
    ok('no edits: the page shows the baked cards', DATA === BAKED && !CARDS.get(id).edited);
    details(id); await tick();
    ok('Details offers Edit this element on a built pack', !!$('#fwPanel [data-act="ed-open"]'));
    click('#fwPanel [data-act="ed-open"]'); await tick();
    ok('the editor says the report files are not changed', /never changes/.test($('.ed-box').textContent) && $('[data-edf="title"]').value === base.title);
    const facts0 = (base.facts || []).length;
    type('[data-edf="title"]', 'Edited title');
    click('[data-act="ed-row-add"][data-k="facts"]'); type(`[data-edl="facts.${facts0}.0"]`, 'Checked'); type(`[data-edl="facts.${facts0}.1"]`, 'Yes');
    click('[data-act="ed-save"]'); await wait(1200);
    const doc = () => __db.docs.get('meta/cardedits'), mine = () => doc() && doc().edits && doc().edits[id];
    ok('saved to meta/cardedits with only the changed fields', mine() && Object.keys(mine().fields).sort().join() === 'facts,title' && mine().fields.title === 'Edited title' && mine().baseHash === ceHash(base), JSON.stringify(doc()));
    ok('the edited card shows at once, marked as edited here', CARDS.get(id).title === 'Edited title' && CARDS.get(id).edited === 'here' && /Edited here/.test($('#fwPanel').textContent) && JSON.stringify(CARDS.get(id).facts).includes('Checked'));
    ok('the baked data is untouched', BAKED.cards.find(c => c.id === id).title === base.title);
    ok('Report output uses the edited card', (() => { addCard(id, (state.sections[0] || addSection('Edits')).id); const it = state.sections.flatMap(s => s.elements).find(e => e.ref === id); it.details = true; return /Edited title/.test(reportMarkdown()); })(), reportMarkdown().slice(0, 300));
    ok('kept in this browser too', JSON.parse(localStorage.getItem(CE_KEY) || '{}').edits[id].fields.title === 'Edited title');
    click('[data-act="ce-src"]'); await tick();
    ok('Show the source version lists the source values', $('.ed-src') && $('.ed-src').textContent.includes(base.title));
    click('[data-act="ce-revert"]'); await tick();
    ok('Revert asks first', !!$('[data-act="ce-revert"][data-sure="1"]') && CARDS.get(id).title === 'Edited title');
    click('[data-act="ce-revert"][data-sure="1"]'); await wait(1200);
    ok('Revert takes the edit off and the baked values come back', !mine() && CARDS.get(id).title === base.title && !CARDS.get(id).edited && !$('#fwPanel .ed-tag'), JSON.stringify(doc()));
    // from elsewhere: a stale hash, an edit for a card that left the library, and hostile values
    __db.set('meta/cardedits', {updatedAt: '2026-12-07T00:00:00.000Z', edits: {[id]: {fields: {title: '<img src=x onerror="window.__pwn=1">', links: [{url: 'javascript:alert(1)', label: 'x'}]}, baseHash: 'stale', editedAt: '2026-12-07'},
      'NOPE-404': {fields: {title: 'Gone card'}, baseHash: 'x', editedAt: '2026-12-07'}}});
    await wait(300); details(id); await tick();
    ok('a changed source is flagged and the edit still applied', CARDS.get(id).edited === 'changed' && /source changed since/.test($('#fwPanel').textContent));
    ok('hostile values are shown as text and a bad link dropped', !window.__pwn && !document.querySelector('img[src="x"]') && !(CARDS.get(id).links || []).some(l => /^javascript/i.test(l.url)), JSON.stringify(CARDS.get(id).links));
    ok('an edit for a card no longer in the library is kept, not applied', !CARDS.has('NOPE-404') && ceOrphans().join() === 'NOPE-404' && !!cardEdits.edits['NOPE-404']);
    openSettings(); await tick();
    ok('Settings lists the card edits and the one for a missing card', /2 cards edited in this builder/.test($('.pop').textContent) && /no longer in the library: NOPE-404/.test($('.pop').textContent), $('.pop') && $('.pop').textContent);
    pop = null; renderLayer();
    ok('CSV of the edits names each field, both values and whether the source changed', /"card id","field","source value","edited value"/.test(ceCsv()) && ceCsv().includes(`"${id}","title"`) && ceCsv().includes('"card no longer in the library"'));
    { cardEdits.edits['zz-csv'] = {fields: {title: '=HYPERLINK("x")'}, editedAt: ''}; const csv = ceCsv(); delete cardEdits.edits['zz-csv'];
      ok('CSV of the edits starts a formula-like cell with a quote mark, so a spreadsheet shows it as text', csv.includes('"\'=HYPERLINK(""x"")"'), csv.split('\n').find(l => l.includes('zz-csv'))); }
    const m0 = store.mode; store.mode = 'readonly'; render();
    ok('read-only: no Edit this element, no Revert', !$('[data-act="ed-open"]') && !$('[data-act="ce-revert"]'));
    store.mode = m0; render();
  };
  const done = extra => { const o = document.createElement('pre'); o.id = '__out'; o.textContent = out.join('\n') + (extra || ''); document.body.appendChild(o); };
  window.addEventListener('load', () => setTimeout(() => run().then(() => done(), e => done('\nFATAL ' + e.stack)), 100));
})();
