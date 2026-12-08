/* Headless test of the Claude edits tab, the Claude edit setting, the edit record and automatic Snapshots (#115, #116), against the in-memory
   database in runtime-stub.js. Run by run_runtime.py with CK_SEED. Every line is "ok ..." or "FAIL ...". */
(function(){
  const out = [], $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ok = (name, cond, detail) => out.push((cond ? 'ok   ' : 'FAIL ') + name + (cond || detail === undefined ? '' : ' :: ' + String(detail).slice(0, 400)));
  const wait = ms => new Promise(r => setTimeout(r, ms)), tick = () => wait(60);
  const click = sel => { const el = $(sel); if (!el) throw new Error('nothing to click: ' + sel); el.click(); };
  const docs = pre => [...__db.docs.entries()].filter(([k]) => k.startsWith(pre)).map(([k, v]) => ({id: k.slice(pre.length), ...v}));
  const idx = () => (__db.docs.get('snapshotIndex/main') || {list: []}).list;
  const note = secId => { const s = state.sections.find(x => x.id === secId); return s ? s.elements.filter(e => e.kind === 'note').map(e => e.text).join(' | ') : ''; };
  const entry = id => $(`.ck-entry[data-ck="${id}"]`);
  const run = async () => {
    await wait(400);
    ok('tab: Claude edits sits beside Build and Framework', $$('.tab').map(t => t.textContent).join('|') === 'How to use|Build|Framework|Claude edits', $$('.tab').map(t => t.textContent).join('|'));
    click('[data-tab="edits"]'); await tick();
    ok('tab: opens', !!$('#ckView'));
    ok('tab: no sideways scroll', document.documentElement.scrollWidth <= innerWidth && !$$('#ckView *').some(n => n.offsetParent !== null && n.getBoundingClientRect().right > innerWidth + 1), innerWidth + ' ' + document.documentElement.scrollWidth);
    // the four kinds render: a pending suggestion, an accepted one, a direct edit with why, (the outside change comes later)
    ok('a suggestion with its own entry is shown once', !entry('sg:sg-aaaa000002') && !!entry('ce-00000000a5'));
    ok('pending suggestion shown (no entry yet) with Accept and Dismiss', !!entry('sg:sg-aaaa000001') && /Suggested/.test(entry('sg:sg-aaaa000001').textContent)
      && !!entry('sg:sg-aaaa000001').querySelector('[data-act="ck-accept"]') && !!entry('sg:sg-aaaa000001').querySelector('[data-act="ck-dismiss"]'));
    ok('pending suggestion: new paragraph marked as added, why above it', !!entry('sg:sg-aaaa000001').querySelector('ins.ck-ins') && /no paragraph that uses its evidence/.test(entry('sg:sg-aaaa000001').querySelector('.ck-why').textContent));
    ok('accepted suggestion shown with its state', !!entry('ce-00000000a2') && /Accepted/.test(entry('ce-00000000a2').querySelector('.pill').textContent) && !entry('ce-00000000a2').querySelector('[data-act^="ck-"]'));
    const d = entry('ce-00000000a3');
    ok('direct edit: reason, request and relies shown', !!d && /evidence first/.test(d.querySelector('.ck-reason').textContent) && /tighten the opening/.test(d.querySelector('.ck-req').textContent)
      && !!d.querySelector('.ck-rel .ref.t-finding[data-id="F-01"]'), d && d.innerHTML);
    ok('direct edit: words removed and added marked in place', !!d && [...d.querySelectorAll('del.ck-del')].some(x => /Old/.test(x.textContent)) && [...d.querySelectorAll('ins.ck-ins')].some(x => /Edge/.test(x.textContent)), d && d.innerHTML);
    ok('direct edit: card added drawn as a card in its type colour', !!d && !!d.querySelector('.ck-cards .ck-c-add.t-finding[data-id="F-01"]'));
    ok('direct edit: section added noted', !!d && /Section added/.test(d.textContent));
    ok('direct edit: Restore offered', !!d && !!d.querySelector('[data-act="ck-restore"]'));
    ok('unsafe entry text is escaped', !$('#ckView img') && /<img/.test($('#ckView').textContent));
    ok('newest first', $$('.ck-entry').map(e => e.dataset.ck).indexOf('ce-00000000a3') < $$('.ck-entry').map(e => e.dataset.ck).indexOf('ce-00000000a2'));
    // filters
    { const s = $('[data-ckf="state"]'); s.value = 'accepted'; s.dispatchEvent(new Event('change', {bubbles: true})); } await tick();
    ok('filter by state', $$('.ck-entry').length === 1 && !!entry('ce-00000000a2'), $$('.ck-entry').map(e => e.dataset.ck).join());
    { const s = $('[data-ckf="state"]'); s.value = ''; s.dispatchEvent(new Event('change', {bubbles: true})); } await tick();
    { const s = $('[data-ckf="draft"]'); s.value = 'd-two'; s.dispatchEvent(new Event('change', {bubbles: true})); } await tick();
    ok('filter by draft', $$('.ck-entry').length === 1 && !!entry('ce-00000000a4'), $$('.ck-entry').map(e => e.dataset.ck).join());
    { const s = $('[data-ckf="draft"]'); s.value = 'main'; s.dispatchEvent(new Event('change', {bubbles: true})); } await tick();
    { const s = $('[data-ckf="section"]'); s.value = 's2'; s.dispatchEvent(new Event('change', {bubbles: true})); } await tick();
    ok('filter by section', $$('.ck-entry').length >= 1 && $$('.ck-entry').every(e => /Pivot/.test(e.textContent)), $$('.ck-entry').map(e => e.dataset.ck).join());
    ck.f = {draft: '', section: '', state: ''}; render(); await tick();
    // the Claude edit setting
    ok('setting: Suggest only by default', $('[data-act="ck-set"][data-v="suggest"]').getAttribute('aria-pressed') === 'true' && !__db.docs.has('meta/settings'));
    click('[data-act="ck-set"][data-v="direct"]'); await wait(300);
    ok('setting: Edit directly writes meta/settings', (__db.docs.get('meta/settings') || {}).claudeEdits === 'direct' && __db.docs.get('meta/settings').v === 1, JSON.stringify(__db.docs.get('meta/settings')));
    __db.set('meta/settings', {v: 1, claudeEdits: 'nonsense'}); await wait(200);
    ok('setting: anything else reads as Suggest only', ck.setting === 'suggest' && $('[data-act="ck-set"][data-v="suggest"]').getAttribute('aria-pressed') === 'true');
    // Accept from the tab: the suggestion is applied, its document goes, and the record keeps it as accepted
    click('[data-act="ck-accept"][data-sg="sg-aaaa000002"]'); await wait(1200);
    const acc = docs('claudeEdits/').find(e => e.suggestion === 'sg-aaaa000002');
    ok('accept: the card is on the section', state.sections.find(s => s.id === 's2').elements.some(e => e.kind === 'card' && e.ref === 'F-02'));
    ok('accept: suggestion document deleted, entry kept as accepted', !__db.docs.has('suggestions/sg-aaaa000002') && !!acc && acc.state === 'accepted' && acc.kind === 'suggestion' && /^ce-[0-9a-f]{10}$/.test(acc.id), JSON.stringify(acc));
    ok('accept: the entry was written before the suggestion was deleted', __db.writes.indexOf('claudeEdits/' + (acc && acc.id)) > -1 && __db.writes.indexOf('claudeEdits/' + (acc && acc.id)) < __db.writes.indexOf('-suggestions/sg-aaaa000002'), __db.writes.join());
    ok('accept: the tab shows it as accepted', !!(acc && entry(acc.id)) && /Accepted/.test(entry(acc.id).querySelector('.pill').textContent));
    // Dismiss under the board head: a suggestion Claude wrote no entry for gets one, kept as dismissed
    click('[data-tab="build"]'); await tick();
    click('#sgBox [data-act="sg-dismiss"][data-sg="sg-aaaa000001"]'); await wait(600);
    const dis = docs('claudeEdits/').filter(e => e.suggestion === 'sg-aaaa000001');
    ok('dismiss: entry kept as dismissed, suggestion deleted', dis.length === 1 && dis[0].state === 'dismissed' && !__db.docs.has('suggestions/sg-aaaa000001') && note('s1') === 'Edge devices were the way in.', JSON.stringify(dis));
    // Restore a direct edit: back to its Snapshot, after a Snapshot of what the draft held
    click('[data-tab="edits"]'); await tick();
    click('.ck-entry[data-ck="ce-00000000a3"] [data-act="ck-restore"]'); await wait(1500);
    ok('restore: the text comes back', note('s1') === 'Old text.' && (__db.docs.get('drafts/main').sections[0].elements.find(e => e.kind === 'note') || {}).text === 'Old text.', note('s1'));
    ok('restore: entry marked restored', (__db.docs.get('claudeEdits/ce-00000000a3') || {}).state === 'restored' && /Restored/.test(entry('ce-00000000a3').textContent) && !entry('ce-00000000a3').querySelector('[data-act="ck-restore"]'));
    const br = idx().find(x => x.name === 'Before restore');
    ok('restore: a "Before restore" automatic Snapshot holds the replaced text', !!br && br.auto === true && /Edge devices were the way in/.test(JSON.stringify(__db.docs.get('snapshots/main~' + br.n))), JSON.stringify(idx()));
    // A change from outside this page with no entry: automatic Snapshot of the copy the page held, and an "outside" entry with no why
    click('[data-tab="build"]'); await wait(1200);
    const before = docs('claudeEdits/').length;
    __db.set('drafts/main', {name: 'Draft 1', sections: [{id: 's1', title: 'Edge', elements: [{uid: 'n1', kind: 'note', text: 'Claude rewrote this opening.'}]}, {id: 's2', title: 'Pivot', elements: [{uid: 'n2', kind: 'note', text: 'The pivot.'}]}]});
    await wait(300);
    ok('outside: the page shows the new text', note('s1') === 'Claude rewrote this opening.');
    await wait(5000);
    const ch = idx().find(x => x.name === 'Changed outside this page');
    ok('outside: automatic Snapshot of the copy the page held', !!ch && ch.auto && /Old text\./.test(JSON.stringify(__db.docs.get('snapshots/main~' + ch.n))), JSON.stringify(idx()));
    const o = docs('claudeEdits/').find(e => e.kind === 'outside');
    ok('outside: entry with empty why and the Snapshot id', docs('claudeEdits/').length === before + 1 && !!o && o.why.reason === '' && o.state === 'applied' && o.snapshot === 'main~' + (ch && ch.n)
      && o.sections.length === 1 && o.sections[0].before.paras[0] === 'Old text.' && o.sections[0].after.paras[0] === 'Claude rewrote this opening.', JSON.stringify(o));
    ok('outside: bar under the board head with View changes and Restore', !!$('.ck-bar [data-act="ck-view"]') && !!$('.ck-bar [data-act="ck-restore"]'));
    click('.ck-bar [data-act="ck-view"]'); await tick();
    const oe = o && entry(o.id);
    ok('outside: shown in the tab as changed outside, no reason given', ui.tab === 'edits' && !!oe && /no reason given/.test(oe.textContent) && /Changed outside this page/.test(oe.textContent) && !!oe.querySelector('del.ck-del'));
    click(`.ck-entry[data-ck="${o.id}"] [data-act="ck-restore"]`); await wait(1500);
    ok('outside: Restore from the tab brings the text back', note('s1') === 'Old text.' && (__db.docs.get('claudeEdits/' + o.id) || {}).state === 'restored', note('s1'));
    // a change that comes with Claude's own entry is not logged again
    click('[data-tab="build"]'); await wait(1200);
    const n0 = docs('claudeEdits/').length;
    __db.set('claudeEdits/ce-00000000b1', {v: 1, draft: 'main', kind: 'direct', state: 'applied', at: new Date().toISOString(), by: 'Claude', why: {reason: 'Asked to shorten.', request: 'shorten', relies: []}, snapshot: null, suggestion: null, sections: []});
    __db.set('drafts/main', {name: 'Draft 1', sections: [{id: 's1', title: 'Edge', elements: [{uid: 'n1', kind: 'note', text: 'Short.'}]}]});
    await wait(5500);
    ok('direct edit with its own entry: no outside entry added', docs('claudeEdits/').length === n0 + 1 && !docs('claudeEdits/').some(e => e.kind === 'outside' && e.state === 'applied'), JSON.stringify(docs('claudeEdits/').map(e => e.kind + ':' + e.state)));
    // a save from the same builder open in another tab or window is not an outside change
    { const n1 = docs('claudeEdits/').length, i1 = idx().length, secs = [{id: 's1', title: 'Edge', elements: [{uid: 'n1', kind: 'note', text: 'Typed in the other tab.'}]}];
      __db.set('drafts/main', {name: 'Draft 1', sections: secs, updatedAt: new Date().toISOString(), page: {tab: 'othertab01', sig: pageSig(secs)}});
      await wait(5500);
      ok('another tab of the builder: its save shows here', note('s1') === 'Typed in the other tab.', note('s1'));
      ok('another tab of the builder: no outside entry and no Snapshot', docs('claudeEdits/').length === n1 && idx().length === i1, JSON.stringify(docs('claudeEdits/').map(e => e.kind + ':' + e.state)) + ' ' + idx().length + '/' + i1); }
    // the cap: 20 automatic Snapshots per draft, oldest automatic dropped, named ones kept
    const autos = idx().filter(x => x.auto);
    ok('cap: 20 automatic Snapshots kept per draft', autos.length === 20, JSON.stringify(idx().map(x => x.n + (x.auto ? 'a' : 'n'))));
    ok('cap: oldest automatic ones deleted, named one kept', !__db.docs.has('snapshots/main~1') && !__db.docs.has('snapshots/main~2') && idx().some(x => x.n === 30 && !x.auto) && __db.docs.has('snapshots/main~30'), JSON.stringify(idx().map(x => x.n)));
    ok('our own saves are never logged as outside changes', docs('claudeEdits/').filter(e => e.kind === 'outside').length === 1, JSON.stringify(docs('claudeEdits/').filter(e => e.kind === 'outside')));
  };
  const done = extra => { const o = document.createElement('pre'); o.id = '__out'; o.textContent = out.join('\n') + (extra || ''); document.body.appendChild(o); };
  window.addEventListener('load', () => setTimeout(() => run().then(() => done(), e => done('\nFATAL ' + e.stack)), 100));
})();
