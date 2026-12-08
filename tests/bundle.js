/* Bundled evidence (contract 5): a runtime build served over HTTP with pack-data.json and seed-store.json beside it. Run by run_runtime.py.
   window.__CASE__: "bundle" (files present, database has its own cards and a draft), "seeded" (meta/seeded already there), "broken" (the files are not JSON). */
(function(){
  const out = [], $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ok = (name, cond, detail) => out.push((cond ? 'ok   ' : 'FAIL ') + name + (cond || detail === undefined ? '' : ' :: ' + String(detail).slice(0, 300)));
  const wait = ms => new Promise(r => setTimeout(r, ms)), tick = () => wait(40);
  const run = async () => {
    await wait(600);
    const C = window.__CASE__;
    if (C === 'broken'){
      ok('broken files: the page still boots on its database', DATA.runtime === true && rt.file === null && CARDS.has('D-01') && DATA.cards.length === 1, DATA.cards.map(c => c.id).join());
      ok('broken files: nothing seeded, not marked', !__db.docs.has('meta/seeded'));
      return;
    }
    if (C === 'seeded'){
      ok('already seeded: no seed document is written again', !__db.writes.some(p => p === 'drafts/d-seed' || p === 'meta/seeded' || p === 'meta/drafts'), __db.writes.join());
      ok('already seeded: the bundled cards are still read', CARDS.has('B-01') && CARDS.has('ackermann F1'));
      return;
    }
    // bundle
    ok('file cards are the base library', CARDS.has('B-01') && CARDS.has('B-03'), DATA.cards.map(c => c.id).join());
    ok('an id with a space inside is accepted from the file', CARDS.has('ackermann F1'));
    ok('a database card with a bundled id replaces it', CARDS.get('B-02').title === 'Changed in the database', CARDS.get('B-02').title);
    ok('a database-only card is added', CARDS.has('D-01'));
    { const ids = DATA.cards.map(c => c.id); ok('file order is library order, database ord after it', ids.slice(0, 5).join() === 'B-01,B-02,B-03,ackermann F1,M-01' && ids[ids.length - 1] === 'D-01', ids.slice(0, 6).join() + ' … ' + ids.slice(-2).join()); }
    ok('types and tabs come from the file pack', TYPES.map(t => t.k).join() === 'finding,incident,many' && TABS.map(t => t.id).join() === 'howto,build,plan,edits,refs', TYPES.map(t => t.k).join() + ' / ' + TABS.map(t => t.id).join());
    ok('pack/manifest in the database wins: title', $('h1').textContent === 'Database title' && document.title === 'Database title', $('h1').textContent + ' / ' + document.title);
    ok('the file subtitle stays where the database sets none', /From the file/.test($('#subtitle').textContent), $('#subtitle').textContent);
    ok('file data is cleaned: markup in a title is text', !$$('#main img, .lib-list img').length && CARDS.get('B-03').title.includes('<img'));
    ok('file data is cleaned: a javascript: link is dropped', !(CARDS.get('B-01').links || []).length && JSON.stringify(TABLES.refs).indexOf('javascript:') < 0);
    ok('an old pack attack block is ignored: no ATT&CK button', !$('[data-act="atk"]'));
    // seed-store.json: written once, before the drafts were read
    ok('seed: meta/seeded written', !!__db.docs.get('meta/seeded') && __db.docs.get('meta/seeded').v === 1);
    ok('seed: a new draft written', !!__db.docs.get('drafts/d-seed') && __db.docs.get('drafts/d-seed').sections[0].title === 'Seeded section');
    ok('seed: an existing draft is never overwritten', __db.docs.get('drafts/main').sections[0].title === 'Already here', JSON.stringify(__db.docs.get('drafts/main')).slice(0, 200));
    ok('seed: a path outside the seedable documents is skipped', !__db.docs.has('data/users/x') && !__db.docs.has('other/thing'));
    ok('seed: the seeded draft list shows', $$('.dsw [data-act="draft"], .dsw button').some(b => /Seeded draft/.test(b.textContent)), $('.dsw') && $('.dsw').textContent);
    ok('seed: each seed document written once', __db.writes.filter(p => p === 'drafts/d-seed').length === 1 && __db.writes.filter(p => p === 'meta/seeded').length === 1, __db.writes.join());
    // big data: drawn in pages, search reaches every card and row
    ui.side = 'library'; ui.lib = true; render(); await tick();
    ok('library: a large type shows its first 50 and a Show all button', $$('.lib-list .card.t-many').length === 50 && !!$('[data-act="lib-more"][data-grp="many"]'), $$('.lib-list .card.t-many').length);
    $('[data-act="lib-more"][data-grp="many"]').click(); await tick();
    ok('library: Show all draws the rest', $$('.lib-list .card.t-many').length === 80);
    $('[data-tab="refs"]').click(); await tick();
    ok('table: first 200 of 1000 rows drawn', $$('#main tbody tr').length === 200 && /Showing 200 of 1000/.test($('.tbl-more').textContent), $$('#main tbody tr').length);
    $('[data-act="t-more"]:not([data-all])').click(); await tick();
    ok('table: Show more adds 200', $$('#main tbody tr').length === 400);
    { const i = $('[data-tq="refs"]'); i.value = 'row 987'; i.dispatchEvent(new Event('input', {bubbles: true})); } await wait(400);
    ok('table: search covers every row', $$('#main tbody tr').length === 1 && /row 987/.test($('#main tbody').textContent), $$('#main tbody tr').length);
    $('[data-tab="build"]').click(); await tick();
    // a bundled card can be edited: the copy goes to the database and wins; going back deletes only the database copy
    ok('edit: a bundled card is editable', edCanEdit(CARDS.get('B-03')));
    edOpen('B-03'); await tick(); { const el = $('[data-edf="title"]'); el.value = 'Edited bundled card'; el.dispatchEvent(new Event('input', {bubbles: true})); } await tick();
    await edSave(); await wait(500); const edMsg = ed && ed.msg;
    ok('edit: saved to cards/B-03 and shown', __db.docs.get('cards/B-03') && __db.docs.get('cards/B-03').title === 'Edited bundled card' && CARDS.get('B-03').title === 'Edited bundled card' && CARDS.get('B-03').ord === 3, edMsg + ' ' + JSON.stringify(__db.docs.get('cards/B-03') || {}).slice(0, 200));
    rtOpen('card', 'B-03'); await tick();
    ok('edit: the dialog offers going back to the bundled card, not deleting it', /Back to the bundled card/.test($('.rt-box footer').textContent), $('.rt-box footer').textContent);
    rtOpen('card', 'ackermann F1'); await tick();
    ok('a bundled card with no database copy has no Delete', !$('.rt-box [data-act="rt-del"]'));
    rtOpen('home'); await tick();
    ok('Evidence names the bundled cards', /came bundled with the page/.test($('.rt-box').textContent));
    $('[data-act="modal-close"]')?.click(); await tick();
  };
  const done = extra => { const o = document.createElement('pre'); o.id = '__out'; o.textContent = out.join('\n') + (extra || ''); document.body.appendChild(o); };
  window.addEventListener('load', () => setTimeout(() => run().then(() => done(), e => done('\nFATAL ' + e.stack)), 100));
})();
