/* How to use (spec #164): the leftmost tab, its first open, the chapter list, the diagram player and Show me.
   Run by run_runtime.py (passes "how to use" and "how to use, second open"); window.__CASE__ picks the pass. Every line is "ok ..." or "FAIL ...". */
(function(){
  const out = [], $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ok = (name, cond, detail) => out.push((cond ? 'ok   ' : 'FAIL ') + name + (cond || detail === undefined ? '' : ' :: ' + String(detail).slice(0, 300)));
  const wait = ms => new Promise(r => setTimeout(r, ms)), tick = () => wait(40);
  const click = sel => { const el = $(sel); if (!el) throw new Error('nothing to click: ' + sel); el.click(); };
  const errs = []; window.addEventListener('error', e => errs.push(e.message));
  const C = window.__CASE__;
  const run = async () => {
    await wait(400);
    const tabs = $$('#tabs .tab').map(t => t.dataset.tab);
    ok('How to use is the first tab', tabs[0] === 'howto' && $('#tabs .tab').textContent === 'How to use', tabs.join(','));
    if (C === 'second'){
      ok('second open: Build is shown, not How to use', ui.tab === 'build');
      return;
    }
    ok('first open: How to use is shown by itself', ui.tab === 'howto' && !!$('#hxMain'));
    ok('first open is remembered for this builder', localStorage.getItem(STORAGE + '-howto-seen-v1') === '1');
    const chs = HX_CHAPTERS;
    ok('every chapter has a section and a list entry', chs.length > 0 && chs.every(c => $('#hx-' + c.id) && $(`.hx-nav [data-act="hx-ch"][data-id="${c.id}"]`) && $('#hx-' + c.id + ' h2').textContent.trim()), chs.length);
    ok('chapter numbers are unique', new Set(chs.map(c => c.n)).size === chs.length);
    ok('every diagram named by a chapter exists', chs.every(c => !c.anim || HX_ANIM[c.anim]), chs.filter(c => c.anim && !HX_ANIM[c.anim]).map(c => c.id).join(','));
    const imgs = $$('#hxMain img');
    ok('every screenshot named by a chapter is in the page', chs.every(c => (c.shots || []).every(s => HOWTO_IMG[s.img])), chs.flatMap(c => (c.shots || []).filter(s => !HOWTO_IMG[s.img]).map(s => s.img)).join(','));
    imgs.forEach(i => { i.loading = 'eager'; });
    await wait(600);
    ok('every screenshot decodes', imgs.every(i => i.complete && i.naturalWidth > 0), imgs.filter(i => !(i.complete && i.naturalWidth)).length + ' of ' + imgs.length);
    ok('every pin has a matching legend line', $$('.hx-shot').every(f => { const n = f.querySelectorAll('.hx-pin').length, l = f.nextElementSibling; return !n || (l && l.matches('.hx-legend') && l.children.length === n); }));
    ok('no company or personal naming in the guide', !/\bTIA\b|Threat Informed|Heath|Moodie/.test($('#hxMain').textContent));
    ok('no parked features described', !/ATT&CK|Install as app|Electron|\bFlow\b/.test($('#hxMain').textContent), ($('#hxMain').textContent.match(/ATT&CK|Install as app|Electron|\bFlow\b/) || [])[0]);
    // the player: drive the first diagram by hand (headless time runs ahead, so check what the controls do)
    const st = $('.hx-stage'), id = st.id, n = Number(st.dataset.steps);
    click(`[data-act="hx-replay"][data-id="${id}"]`); await tick();
    ok('Replay starts at step 1', hx.state[id].at === 1 && hx.state[id].playing && $('#' + id + ' svg').getAttribute('data-at') === '1', JSON.stringify(hx.state[id]));
    click(`[data-act="hx-play"][data-id="${id}"]`); await tick();
    ok('Pause stops it', !hx.state[id].playing && $(`[data-act="hx-play"][data-id="${id}"]`).textContent === 'Play');
    const at = hx.state[id].at; await wait(HX_TICK * 2);
    ok('a paused diagram stays where it is', hx.state[id].at === at);
    click(`[data-act="hx-play"][data-id="${id}"]`); await wait(HX_TICK * (n + 1));
    ok('Play runs it to the last step and stops', hx.state[id].at === n && !hx.state[id].playing && /\d+ \/ \d+/.test($('#' + id + ' [data-hx-step]').textContent), JSON.stringify(hx.state[id]));
    render(); await tick();
    ok('a render keeps the diagram where it was', $('#' + id + ' svg').getAttribute('data-at') === String(n));
    // the chapter list
    const last = chs[chs.length - 1];
    click(`.hx-nav [data-act="hx-ch"][data-id="${last.id}"]`); await tick();
    ok('a chapter in the list scrolls to it and marks it', $(`.hx-nav [data-id="${last.id}"]`).getAttribute('aria-current') === 'true' && $('#hx-' + last.id).getBoundingClientRect().top < innerHeight);
    click('[data-act="hx-rail"]'); await tick();
    ok('the chapter list folds to a rail', !!$('.hx-split.p-rail .lpr') && !$('.hx-nav'));
    click('[data-act="hx-rail"]'); await tick();
    ok('and opens again', !!$('.hx-nav'));
    // Show me: each button lands on its target
    for (const c of chs.filter(c => c.show)){
      ui.tab = 'howto'; render(); await tick();
      const b = $(`[data-act="hx-show"][data-id="${c.id}"]`);
      if (!hxCanGo(c.show.go)){ ok(`Show me (${c.id}) is hidden where its tab is missing`, !b); continue; }
      if (!b){ ok(`Show me (${c.id}) has a button`, false); continue; }
      b.click(); await wait(120);
      const g = c.show.go;
      ok(`Show me (${c.id}) opens ${g.tab}${g.step ? ' / ' + g.step : ''}${g.side ? ' / ' + g.side : ''}${g.out ? ' / ' + g.out : ''}`, ui.tab === g.tab && (!g.step || ui.plStep === g.step) && (!g.side || ui.side === g.side) && (!g.out || ui.out === g.out), ui.tab + ' ' + ui.plStep + ' ' + ui.side + ' ' + ui.out);
    }
    ui.tab = 'howto'; render(); await tick();
    ok('no page errors', !errs.length, errs.join(' | '));
  };
  const done = extra => { const o = document.createElement('pre'); o.id = '__out'; o.textContent = out.join('\n') + (extra || ''); document.body.appendChild(o); };
  window.addEventListener('load', () => setTimeout(() => run().then(() => done(), e => done('\nFATAL ' + e.stack)), 100));
})();
