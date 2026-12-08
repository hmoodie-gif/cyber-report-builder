/* Headless test of the save paths (engine code, so it holds for every pack), run on the base build against runtime-stub.js by run_runtime.py.
   Each check is "ok ..." or "FAIL ...". Covers: an oversize draft, a write that fails for good, a reload with unsaved edits,
   a slow draft list, long text leaving the draft for the canvas, and a move between draft and canvas when one write fails. */
(function(){
  const out = [], $ = s => document.querySelector(s);
  const ok = (name, cond, detail) => out.push((cond ? 'ok   ' : 'FAIL ') + name + (cond || detail === undefined ? '' : ' :: ' + String(detail).slice(0, 300)));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const remote = () => __db.docs.get('drafts/' + drafts.active), note0 = () => state.sections[0].elements[0];
  const type = t => { note0().text = t; scheduleSave(); };
  const run = async () => {
    await wait(400);
    if (window.__CASE__ === 'slowmeta'){
      // the draft list is slow to arrive: the page opens on what it has, but must not write a list it has not read
      await wait(4300);
      ok('slow list: the page is usable before the list arrives', store.metaReady === true && store.metaKnown !== true && !!$('#board'));
      ok('slow list: draft-list changes are held back', canEditDrafts() === false);
      await createDraft(false); await commitRename('Renamed too early'); await wait(100);
      ok('slow list: New draft and Rename write nothing', !__db.writes.includes('meta/drafts') && __db.docs.get('meta/drafts').drafts.length === 3, __db.writes.join());
      await wait(2500);
      ok('slow list: the real list arrives whole', drafts.list.map(d => d.id).join() === 'main,d-two,d-three' && canEditDrafts() === true, drafts.list.map(d => d.id).join());
      await createDraft(false); await wait(300);
      ok('slow list: New draft then adds to the list', __db.docs.get('meta/drafts').drafts.length === 4 && __db.docs.get('meta/drafts').drafts.slice(0, 3).map(d => d.id).join() === 'main,d-two,d-three');
      return;
    }
    addSection('One'); addPoint(state.sections[0].id, 0, 'first'); await wait(1100);
    ok('setup: draft saved', store.mode === 'saved' && remote().sections[0].elements[0].text === 'first' && !localStorage.getItem(DIRTY_KEY('draft', 'main')), store.mode);

    // 1. a draft too large for one document
    type('x'.repeat(300000)); await wait(1100);
    ok('oversize: never sent', remote().sections[0].elements[0].text === 'first');
    ok('oversize: says too large, and the page stays editable', store.mode === 'toobig' && store.canWrite === true && !document.body.classList.contains('ro'), store.mode);
    ok('oversize: the note under the board head explains', !$('#saveNote').hidden && /too large to save/.test($('#saveNote').textContent));
    ok('oversize: kept in this browser', JSON.parse(localStorage.getItem(LOCAL_KEY)).sections[0].elements[0].text.length === 300000);
    __db.set('drafts/main', {sections: [], updatedAt: 'elsewhere-1'}); await wait(200);
    ok('oversize: a snapshot does not replace the unsaved draft', state.sections.length === 1 && note0().text.length === 300000);
    type('short again'); await wait(1100);
    ok('oversize: saved once it fits', store.mode === 'saved' && remote().sections[0].elements[0].text === 'short again' && $('#saveNote').hidden, store.mode);

    // 2. a write that fails for good: the edit stays, a snapshot does not replace it, the next edit retries
    __db.failOn = 'drafts/'; __db.failCode = 'quota_exceeded'; type('edit that fails'); await wait(1100);
    ok('failed write: error shown, page stays editable', store.mode === 'error' && store.canWrite === true && /could not be saved/.test($('#saveNote').textContent), store.mode);
    ok('failed write: no retry loop', __db.writes.length < 40 && !store.timer);
    __db.failOn = null; __db.set('drafts/main', {sections: [{id: 'r', title: 'Remote', elements: []}], updatedAt: 'elsewhere-2'}); await wait(200);
    ok('failed write: a later snapshot does not replace the unsaved edit', note0().text === 'edit that fails');
    __db.failOn = 'drafts/'; __db.failCode = 'invalid_argument'; type('still failing'); await wait(1100);
    ok('failed write: invalid_argument after an earlier success is not "view only"', store.mode === 'error' && store.canWrite === true, store.mode);
    __db.failOn = null; type('edit that lands'); await wait(1100);
    ok('failed write: the next edit saves it', store.mode === 'saved' && remote().sections[0].elements[0].text === 'edit that lands' && !localStorage.getItem(DIRTY_KEY('draft', 'main')), store.mode);

    // 3. reload with unsaved edits (setActive does what a reload does: this browser's copy, then the store's snapshot)
    __db.failOn = 'drafts/'; __db.failCode = 'quota_exceeded'; type('unsaved before reload'); await wait(1100); __db.failOn = null;
    setActive('main', false); await wait(1300);
    ok('reload: unsaved edits are saved when the saved draft has not changed', note0().text === 'unsaved before reload' && remote().sections[0].elements[0].text === 'unsaved before reload' && store.mode === 'saved', store.mode + ' / ' + JSON.stringify(remote()).slice(0, 120));
    __db.failOn = 'drafts/'; type('local only edit'); await wait(1100); __db.failOn = null;
    __db.set('drafts/main', {sections: [{id: 'r', title: 'Changed elsewhere', elements: []}], updatedAt: '2031-01-01T00:00:00.000Z'}); await wait(100);
    setActive('main', false); await wait(700);
    ok('reload conflict: the saved draft is shown and not overwritten', state.sections[0].title === 'Changed elsewhere' && remote().sections[0].title === 'Changed elsewhere');
    ok('reload conflict: the unsaved edits are offered back', !!store.recover && /never saved/.test($('#saveNote').textContent) && readRecover('main').sections[0].elements[0].text === 'local only edit');
    $('[data-act="recover-new"]').click(); await wait(900);
    ok('reload conflict: opened as a new draft', drafts.active !== 'main' && /^Recovered/.test(activeName()) && note0().text === 'local only edit' && !!remote() && !readRecover('main') && drafts.list.length === 2, activeName());

    // 4. long text leaving the draft for the canvas is refused, not cut
    addPoint(state.sections[0].id, 0, 'p'.repeat(5000)); await wait(100);
    const long = note0().uid;
    ok('long point: stays in the draft, whole', cvOutOfFrame(long, {x: 5, y: 5}) === null && note0().text.length === 5000 && /longer than a loose item/.test(ui.cvMsg), ui.cvMsg);
    note0().text = 'q'.repeat(3000);
    const it = cvOutOfFrame(long, {x: 5, y: 5});
    ok('long point: a point that fits moves whole', !!it && it.text.length === 3000 && !findElement(long));
    await wait(1500);

    // 5. a move out of the draft when the canvas write fails: the element is never in neither
    addPoint(state.sections[0].id, 0, 'moving out'); await wait(1100);
    const mv = note0().uid, id = drafts.active, inDraft = () => (__db.docs.get('drafts/' + id).sections[0].elements || []).some(e => e.uid === mv), onCanvas = () => ((__db.docs.get('canvases/' + id) || {}).items || []).some(i => i.uid === mv);
    __db.failOn = 'canvases/'; __db.failCode = 'quota_exceeded';
    cvOutOfFrame(mv, {x: 9, y: 9}); await wait(1500);
    ok('move out, canvas write fails: the saved draft still has it', inDraft() && !onCanvas());
    addPoint(state.sections[0].id, 0, 'another edit'); await wait(1500);
    ok('move out, then another draft edit: still not written without it', inDraft() && !onCanvas());
    __db.failOn = null; addPoint(state.sections[0].id, 0, 'and one more'); await wait(2000);
    ok('move out, canvas write works again: canvas first, then the draft', onCanvas() && !inDraft() && store.mode === 'saved', store.mode);
  };
  const done = extra => { const o = document.createElement('pre'); o.id = '__out'; o.textContent = out.join('\n') + (extra || ''); document.body.appendChild(o); };
  window.addEventListener('load', () => setTimeout(() => run().then(() => done(), e => done('\nFATAL ' + e.stack)), 100));
})();
