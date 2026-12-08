/* The Builder artifact shell (spec #98): the first-run screen (#111), no Claude tab and the focus document (#114), Install as app and the
   folder backup (#117) against the fake `desktop` namespace in runtime-stub.js (window.__DESKTOP__). Run by run_runtime.py; window.__CASE__ picks the pass.
   Every line is "ok ..." or "FAIL ...". */
(function(){
  const out = [], $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ok = (name, cond, detail) => out.push((cond ? 'ok   ' : 'FAIL ') + name + (cond || detail === undefined ? '' : ' :: ' + String(detail).slice(0, 300)));
  const wait = ms => new Promise(r => setTimeout(r, ms)), tick = () => wait(40);
  const type = (sel, v) => { const el = $(sel); el.value = v; el.dispatchEvent(new Event('input', {bubbles: true})); };
  const click = sel => { const el = $(sel); if (!el) throw new Error('nothing to click: ' + sel); el.click(); };
  const C = window.__CASE__, D = window.__DESKTOP__, W = window.__desktop;
  const settings = async () => { if (pop && popKind === 'settings'){ pop = null; renderLayer(); } click('[data-act="settings"]'); await tick(); };
  const popText = () => ($('.pop') || {textContent: ''}).textContent.replace(/\s+/g, ' ');
  const run = async () => {
    await wait(400);
    ok('no Claude tab in the left panel', !$('[data-act="side"][data-mode="claude"]') && PANEL_TABS().every(([k]) => k !== 'claude'));
    ok('the page lists full access in its desktop manifest', JSON.stringify(JSON.parse(document.getElementById('claude-artifacts-manifest').textContent)) === '{"permissions":["full-access"]}');
    if (C === 'firstrun'){
      ok('first run: shown in an empty builder', !!$('#board #firstRun'));
      ok('first run: three steps', $$('#firstRun .fr-steps > li').length === 3 && /Name your report/.test($('#firstRun').textContent) && /Plan it/.test($('#firstRun').textContent) && /Load evidence/.test($('#firstRun').textContent));
      ok('first run: the plan step opens the Framework, the evidence step the Evidence dialog', !!$('#firstRun [data-act="fr-plan"]') && !!$('#firstRun [data-act="rt-open"]') && !!$('#firstRun [data-act="fr-prompt"]'));
      type('#frTitle', 'Grid gaps');
      const pr = frPrompt();
      ok('first run: the prompt names the builder', /report builder “Grid gaps”/.test(pr), pr);
      ok('first run: the prompt asks for a word-for-word check and a reason per card', /word for word/.test(pr) && /why it belongs/.test(pr));
      click('[data-act="fr-prompt"]'); await wait(300); // headless Chrome may leave the clipboard call pending: the prompt text is checked above
      ok('first run: copying leaves the screen in place', !!$('#firstRun'));
      click('[data-act="fr-plan"]'); await tick();
      ok('first run: Plan it opens the Framework tab', ui.tab === 'plan');
      click('[data-tab="build"]'); await tick();
      type('#frTitle', '  '); click('[data-act="fr-title"]'); await tick();
      ok('first run: an empty title is refused', /Type a working title/.test($('#frMsg').textContent) && !__db.docs.has('pack/manifest'));
      type('#frTitle', 'Grid gaps'); click('[data-act="fr-title"]'); await wait(600);
      ok('first run: the title is written to pack/manifest', (__db.docs.get('pack/manifest') || {}).title === 'Grid gaps', JSON.stringify(__db.docs.get('pack/manifest')));
      ok('first run: gone once the report has a title', !$('#firstRun'));
      ok('first run: the header shows the title', $('h1').textContent === 'Grid gaps', $('h1').textContent);
      // the focus document follows the section and the element the analyst is on
      const s = addSection('Edge devices'); await tick();
      $(`.sec[data-sec="${s.id}"]`).dispatchEvent(new MouseEvent('click', {bubbles: true})); await wait(1400);
      const f1 = __db.docs.get('focus/local') || {};
      ok('focus: written for the section clicked into', f1.v === 1 && f1.draft === drafts.active && f1.section === s.id && f1.sectionTitle === 'Edge devices' && Array.isArray(f1.elements) && !!f1.at, JSON.stringify(f1));
      const n1 = __db.writes.filter(w => w === 'focus/local').length;
      $(`.sec[data-sec="${s.id}"]`).dispatchEvent(new MouseEvent('click', {bubbles: true})); await wait(1400);
      ok('focus: not written again when nothing changed', __db.writes.filter(w => w === 'focus/local').length === n1, __db.writes.filter(w => w === 'focus/local').length);
      addPoint(s.id, null, 'A point'); await tick();
      const el = s.elements[0]; $(`[data-element="${el.uid}"] textarea, [data-note="${el.uid}"]`).focus(); await wait(1400);
      const f2 = __db.docs.get('focus/local') || {};
      ok('focus: the element in use is named', JSON.stringify(f2.elements) === JSON.stringify([el.uid]) && f2.section === s.id, JSON.stringify(f2));
    }
    if (C === 'firstrun-hide'){
      ok('hide: shown first', !!$('#firstRun'));
      click('[data-act="fr-hide"]'); await tick();
      ok('hide: gone, and remembered for this report', !$('#firstRun') && localStorage.getItem(FR_KEY) === '1');
      render(); await tick();
      ok('hide: stays gone after a redraw', !$('#firstRun'));
    }
    if (C === 'titled') ok('first run: not shown when the manifest has a title', !$('#firstRun') && $('h1').textContent === 'Titled builder');
    if (C === 'carded') ok('first run: not shown when the builder has a card', !$('#firstRun') && DATA.cards.length === 1);
    if (C === 'drafted') ok('first run: not shown when a draft has content', !$('#firstRun') && state.sections.length === 1, JSON.stringify(state.sections));
    if (C === 'install'){
      await settings();
      ok('install: Settings offers Install as app', !!$('.pop [data-act="inst-req"]') && /Install as app/.test(popText()), popText());
      ok('install: no folder backup outside the app', !/Folder backup/.test(popText()));
      click('.pop [data-act="inst-req"]'); await wait(200);
      ok('install: asked from the click', W.calls.includes('install.request'), W.calls.join());
      ok('install: then offers Open app', !!$('.pop [data-act="inst-open"]'), popText());
      click('.pop [data-act="inst-open"]'); await tick();
      ok('install: Open app opens it', W.calls.includes('install.open'));
    }
    if (C === 'backup'){
      ok('app: draws its own icon', W.calls.includes('setIcon') && /^data:image\/png;base64,/.test(W.icon || ''));
      await settings();
      ok('backup: Settings shows the folder backup', /Folder backup/.test(popText()) && !!$('#bkFolder') && /off until you choose a folder/.test(popText()), popText());
      ok('backup: no Install button inside the app', !$('.pop [data-act="inst-req"]'));
      type('#bkFolder', 'relative/path'); click('[data-act="bk-set"]'); await wait(200);
      ok('backup: a relative path is refused', /full path/.test(popText()) && !localStorage.getItem(BK_KEY), popText());
      type('#bkFolder', '/home/me/nope'); click('[data-act="bk-set"]'); await wait(200);
      ok('backup: a missing folder is refused', /could not be found/.test(popText()), popText());
      type('#bkFolder', '/home/me/report'); click('[data-act="bk-set"]'); await wait(200);
      ok('backup: the folder is remembered for this report', localStorage.getItem(BK_KEY) === '/home/me/report' && BK_KEY.startsWith(STORAGE), localStorage.getItem(BK_KEY));
      ok('backup: Settings says where the copies go', /\/home\/me\/report\/builder\/store/.test(popText()), popText());
      pop = null; renderLayer();
      addSection('Backed up'); await wait(3000);
      const f = W.files.get('/home/me/report/builder/store/drafts/main.json');
      ok('backup: a save writes the same document to the folder', !!f && /Backed up/.test(f) && JSON.stringify(JSON.parse(f)) === JSON.stringify(__db.docs.get('drafts/main')), f && f.slice(0, 200));
      ok('backup: the folder is made first', W.dirs.has('/home/me/report/builder/store/drafts'));
      ok('backup: the focus document is not copied', ![...W.files.keys()].some(k => /focus/.test(k)));
      __db.set('cards/Z-1', {type: 'finding', title: 'Written elsewhere'}); await wait(300);
      ok('backup: a document written from elsewhere waits for Back up now', !W.files.has('/home/me/report/builder/store/cards/Z-1.json'));
      await settings(); click('[data-act="bk-now"]'); await wait(800);
      const want = [...__db.docs.keys()].filter(k => BK_PATH.test(k)).map(k => '/home/me/report/builder/store/' + k + '.json');
      ok('backup: Back up now writes every report document', want.length >= 2 && want.every(k => W.files.has(k)) && W.files.has('/home/me/report/builder/store/cards/Z-1.json'), want.join() + ' / ' + [...W.files.keys()].join());
      ok('backup: Back up now reports what it did', /Backed up \d+ of \d+ documents/.test(popText()), popText());
      pop = null; renderLayer();
      W.failWrite = true; addSection('Still saves'); await wait(3000);
      ok('backup: a failed copy never stops the save', /Still saves/.test(JSON.stringify(__db.docs.get('drafts/main'))) && store.mode !== 'error', store.mode);
      await settings();
      ok('backup: a failed copy is shown in Settings', /last copy to the folder failed/.test(popText()), popText());
      W.failWrite = false; pop = null; renderLayer();
    }
    if (C === 'denied'){
      await settings();
      ok('denied: says plainly that backup is off and why', /Folder backup is off/.test(popText()) && /turned full access off/.test(popText()) && /still saves/.test(popText()), popText());
      ok('denied: no folder box', !$('#bkFolder'));
      click('[data-act="bk-manage"]'); await wait(200);
      ok('denied: Manage permissions opens the app\'s dialog', W.calls.includes('perm.manage'));
      addSection('Not copied'); await wait(3000);
      ok('denied: saves still work, nothing is written to disk', /Not copied/.test(JSON.stringify(__db.docs.get('drafts/main'))) && W.files.size === 0);
    }
    if (C === 'prompt'){
      ok('prompt: permission not asked on load', !W.calls.includes('perm.request'));
      await settings();
      ok('prompt: offers Allow file access', !!$('[data-act="bk-allow"]') && /not been given full access/.test(popText()), popText());
      click('[data-act="bk-allow"]'); await wait(200);
      ok('prompt: asked from the click, then the folder box', W.calls.includes('perm.request') && !!$('#bkFolder'), popText());
    }
  };
  const done = extra => { const o = document.createElement('pre'); o.id = '__out'; o.textContent = out.join('\n') + (extra || ''); document.body.appendChild(o); };
  window.addEventListener('load', () => setTimeout(() => run().then(() => done(), e => done('\nFATAL ' + e.stack)), 100));
})();
