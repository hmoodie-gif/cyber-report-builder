/* Headless test of plan suggestions (#109): Claude's framework skill writes suggestions/<id> with target "plan"; the Framework tab shows them with
   Accept and Dismiss, accepting changes meta/plan through the page's own edit path, and the Claude edits tab logs each one. Run by run_runtime.py
   on the PLAN seed. Every line is "ok ..." or "FAIL ...". */
(function(){
  const out = [], $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ok = (name, cond, detail) => out.push((cond ? 'ok   ' : 'FAIL ') + name + (cond || detail === undefined ? '' : ' :: ' + String(detail).slice(0, 400)));
  const wait = ms => new Promise(r => setTimeout(r, ms)), tick = () => wait(60);
  const click = sel => { const el = typeof sel === 'string' ? $(sel) : sel; if (!el) throw new Error('nothing to click: ' + sel); el.click(); };
  const row = id => $(`#sgPlanBox [data-sgp="${id}"]`);
  const saved = path => __db.docs.get(path);
  const put = (id, d) => { __db.set('suggestions/' + id, {v: 1, target: 'plan', by: 'Claude', createdAt: new Date().toISOString(), ...d}); dispatchEvent(new Event('focus')); };
  const run = async () => {
    await wait(400);
    click('.tab[data-tab="plan"]'); await tick();
    plEdit(d => { d.why.hyp = 'Attackers reach OT through the edge.'; }, true); await tick();
    const sec0 = planNow().sections[0];
    put('sg-p000000001', {change: 'plan_hypothesis', text: 'Attackers reach OT through unpatched VPN appliances at the edge.', reason: 'Six of the eight incidents gathered start at a VPN appliance.'});
    put('sg-p000000002', {change: 'plan_question', text: 'Which VPN products were used, and were they patched?', sec: sec0.id, reason: 'Tests the narrower hypothesis.'});
    put('sg-p000000003', {change: 'plan_section', heading: 'Why VPN appliances', purpose: 'Show the pattern across incidents.', judgements: ['Most intrusions began at a VPN appliance.', '<img src=x>'], reason: 'No section covers the entry point.'});
    put('sg-p000000004', {change: 'plan_kj', text: 'Unpatched edge VPNs are the most likely way into OT networks.', conf: 'Moderate', reason: 'Evidence now supports a judgement.'});
    put('sg-p000000005', {change: 'plan_hypothesis', text: '   ', reason: 'empty, dropped'});
    put('sg-p000000006', {change: 'rename_report', text: 'x', reason: 'unknown change, dropped'});
    await wait(500);
    ok('plan suggestions show on the Framework tab', !!$('#sgPlanBox') && $$('#sgPlanBox .cl-sug').length === 4, $$('#sgPlanBox .cl-sug').length);
    ok('each is labelled by what it changes', /Narrower working hypothesis/.test(row('sg-p000000001').textContent) && /Question to answer/.test(row('sg-p000000002').textContent)
      && /New section plan/.test(row('sg-p000000003').textContent) && /Draft key judgement/.test(row('sg-p000000004').textContent));
    ok('the hypothesis suggestion shows the current wording and says it is kept', /Now: Attackers reach OT through the edge\./.test(row('sg-p000000001').textContent) && /hypothesis history/.test(row('sg-p000000001').textContent));
    ok('a pinned question names its section plan', row('sg-p000000002').textContent.includes(sec0.heading.slice(0, 20)), row('sg-p000000002').textContent);
    ok('text from the suggestion is escaped', !$('#sgPlanBox img') && /<img/.test(row('sg-p000000003').textContent));
    ok('nothing in the plan changes before Accept', planNow().why.hyp === 'Attackers reach OT through the edge.' && !planNow().sections.some(q => q.heading === 'Why VPN appliances'));
    // accept the hypothesis: the old wording goes into the history
    click(row('sg-p000000001').querySelector('[data-act="sg-accept"]')); await wait(300);
    const w = planNow().why;
    ok('accept hypothesis: the plan holds the new wording', w.hyp === 'Attackers reach OT through unpatched VPN appliances at the edge.', w.hyp);
    ok('accept hypothesis: the old wording is kept in the hypothesis history', w.hist[0] && w.hist[0].text === 'Attackers reach OT through the edge.' && /Claude/.test(w.hist[0].note), JSON.stringify(w.hist));
    ok('accept hypothesis: the suggestion is gone', !row('sg-p000000001') && !__db.docs.has('suggestions/sg-p000000001'));
    // accept the question and the section plan
    click(row('sg-p000000002').querySelector('[data-act="sg-accept"]')); await wait(200);
    ok('accept question: added and pinned to its section plan', planNow().why.questions.some(q => q.text === 'Which VPN products were used, and were they patched?' && q.sec === sec0.id), JSON.stringify(planNow().why.questions));
    click(row('sg-p000000003').querySelector('[data-act="sg-accept"]')); await wait(200);
    const sp = planNow().sections.find(q => q.heading === 'Why VPN appliances');
    ok('accept section plan: added with its purpose and judgements', !!sp && sp.purpose === 'Show the pattern across incidents.' && sp.judgements.length === 2 && sp.judgements[0].text === 'Most intrusions began at a VPN appliance.', JSON.stringify(sp));
    // dismiss the key judgement
    click(row('sg-p000000004').querySelector('[data-act="sg-dismiss"]')); await wait(300);
    ok('dismiss key judgement: the plan is unchanged', planNow().why.kj !== 'Unpatched edge VPNs are the most likely way into OT networks.');
    await wait(1200);
    ok('the plan is saved', saved('meta/plan') && saved('meta/plan').why.hyp === 'Attackers reach OT through unpatched VPN appliances at the edge.' && saved('meta/plan').sections.some(q => q.heading === 'Why VPN appliances'));
    // the edit record
    const ce = [...__db.docs.entries()].filter(([k]) => k.startsWith('claudeEdits/')).map(([, v]) => v);
    ok('each decision is in the edit record with its why', ce.length === 4 && ce.filter(e => e.state === 'accepted').length === 3 && ce.filter(e => e.state === 'dismissed').length === 1
      && ce.every(e => e.draft === '' && e.sections[0].id.startsWith('plan:') && e.why.reason), JSON.stringify(ce.map(e => [e.state, e.draft, e.sections[0] && e.sections[0].id])));
    const hy = ce.find(e => e.suggestion === 'sg-p000000001');
    ok('the hypothesis entry holds the old and the new wording', !!hy && hy.sections[0].before.paras[0] === 'Attackers reach OT through the edge.' && /VPN appliances/.test(hy.sections[0].after.paras[0]), JSON.stringify(hy));
    click('[data-tab="edits"]'); await tick();
    ok('Claude edits tab: shown as the report plan, labelled Plan', $$('.ck-entry').length === 4 && $$('.ck-entry .ck-meta').every(m => /^Report plan/.test(m.textContent)) && $$('.ck-sec-h .cl-who').some(x => x.textContent === 'Plan'), $$('.ck-entry .ck-meta').map(m => m.textContent).join('|'));
    { const s = $('[data-ckf="draft"]'); s.value = '@plan'; s.dispatchEvent(new Event('change', {bubbles: true})); } await tick();
    ok('Claude edits tab: the Draft filter picks the report plan', $$('.ck-entry').length === 4);
    // a stale suggestion: the plan already has it
    click('.tab[data-tab="plan"]'); await tick();
    put('sg-p000000007', {change: 'plan_question', text: 'Which VPN products were used, and were they patched?', reason: 'duplicate'});
    await wait(400);
    ok('a suggestion the plan already has: no Accept, says why', !!row('sg-p000000007') && !row('sg-p000000007').querySelector('[data-act="sg-accept"]') && /already has this question/.test(row('sg-p000000007').textContent));
    click('[data-tab="build"]'); await tick();
    ok('Build shows no plan suggestions under the board head', !$('#sgPlanBox') && !$('#sgBox'));
  };
  const done = extra => { const o = document.createElement('pre'); o.id = '__out'; o.textContent = out.join('\n') + (extra || ''); document.body.appendChild(o); };
  window.addEventListener('load', () => setTimeout(() => run().then(() => done(), e => done('\nFATAL ' + e.stack)), 100));
})();
