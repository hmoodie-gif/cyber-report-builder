/* The references list and the pre-export check (#46, spec #43). Run by run_runtime.py on the "references" seed.
   A report with three sources: the main draft cites two of them (one through a card, one in a paragraph; the third only on a supporting card,
   which is not in the report), d-two holds an unknown citekey, a citation with no location and a "[M-03]" card-id citation, d-three cites nothing. */
(function(){
  const out = [], $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ok = (name, cond, detail) => out.push((cond ? 'ok   ' : 'FAIL ') + name + (cond || detail === undefined ? '' : ' :: ' + String(detail).slice(0, 400)));
  const wait = ms => new Promise(r => setTimeout(r, ms)), tick = () => wait(60);
  const until = async (fn, ms = 3000) => { for (let t = 0; t < ms; t += 50){ if (fn()) return true; await wait(50); } return false; };
  const refsOf = md => { const m = /\n## References\n\n([^]*)$/.exec(md); return m ? m[1].trim().split('\n').map(l => (/^- \*\*([^*]+)\*\*/.exec(l) || [])[1]) : null; };
  const run = async () => {
    await wait(500);
    ok('the register loads', await until(() => srcGet('alpha-src-2024') && srcGet('beta-src-2023') && srcGet('gamma-src-2022')), JSON.stringify(srcList()));

    // the parser
    const sc = citeScan('See [gamma-src-2022, p. 4; alpha-src-2024, §2.1] and [nobody-2024, p. 3], [alpha-src-2024], [M-03], [a link](https://x.test), [sic], ![img](a.png) and [^1].');
    ok('citeScan: a ; list in one bracket, an unknown key, no location, a card id; links, footnotes and asides skipped',
      JSON.stringify(sc.map(x => x.kind === 'cardid' ? 'id:' + x.id : `${x.key}|${x.loc}|${x.known}|${x.locOk}`))
        === JSON.stringify(['gamma-src-2022|p. 4|true|true', 'alpha-src-2024|§2.1|true|true', 'nobody-2024|p. 3|false|true', 'alpha-src-2024||true|false', 'id:M-03']), JSON.stringify(sc));

    // main: two of three sources, first-citation order
    let md = toMarkdown();
    ok('references: exactly the two sources the report cites, in first-citation order', JSON.stringify(refsOf(md)) === '["gamma-src-2022","alpha-src-2024"]', md);
    ok('references: a source cited only by a supporting card is left out', !/beta-src-2023/.test(md.split('## References')[1] || ''), md);
    ok('references: the entry is the source alone, from its record', md.includes('- **gamma-src-2022**: Gamma Labs, *Gamma report*, 2022-05-01. https://gamma.test/report (accessed 2026-12-01)')
      && md.includes('- **alpha-src-2024**: Alpha Inc, *Alpha & friends*, 2024.') && !/p\. 4|§2/.test(md.split('## References')[1]), md.split('## References')[1]);
    ok('references: the model holds it as an appendix', (exportModel().appendices.find(a => a.id === 'references') || {}).title === 'References');
    ok('references: no card id reaches the export', !/F-0\d/.test(md), md);
    ok('pre-export check: a clean draft has nothing to show', precheck().length === 0, JSON.stringify(precheck()));

    // the setting: A to Z, saved with the report
    ui.tab = 'build'; render(); await tick();
    $('#settingsBtn').hidden = false; $('#settingsBtn').click(); await tick();
    ok('Settings has the References order', !!$('[data-act="set-reforder"][data-v="alpha"]'), $('#layer') && $('#layer').textContent.slice(0, 300));
    $('[data-act="set-reforder"][data-v="alpha"]').click();
    await until(() => (__db.docs.get('meta/settings') || {}).refOrder === 'alpha');
    ok('A to Z is saved in meta/settings, keeping its other keys', (__db.docs.get('meta/settings') || {}).refOrder === 'alpha' && __db.docs.get('meta/settings').claudeEdits === 'direct', JSON.stringify(__db.docs.get('meta/settings')));
    md = toMarkdown();
    ok('references: alphabetical when the setting says so', JSON.stringify(refsOf(md)) === '["alpha-src-2024","gamma-src-2022"]', md);
    __db.set('meta/settings', {v: 1, claudeEdits: 'direct', refOrder: 'first'});
    ok('the setting is read live', await until(() => JSON.stringify(refsOf(toMarkdown())) === '["gamma-src-2022","alpha-src-2024"]'));
    document.body.click(); await tick();

    // Export draft on a clean draft goes straight to the Markdown
    $('#exportBtn').click(); await tick();
    ok('Export on a clean draft opens the Markdown, with the references', !!$('#mdOut') && /## References/.test($('#mdOut').value), $('#layer').textContent.slice(0, 200));
    $('[data-act="modal-close"]').click(); await tick();

    // Cite and Insert quote: the card's citation, one built from its source and location, never the card id
    const sec2 = state.sections.find(s => s.id === 's2'), uidOf = id => sec2.elements.find(e => e.kind === 'card' && e.ref === id).uid;
    const paras = () => JSON.stringify(state.sections.map(s => s.elements.filter(e => e.kind === 'note').map(e => e.text)));
    const before = paras();
    paraUse(uidOf('F-03'), 'cite'); await tick();
    ok('Cite on a card with no citation and no source writes nothing', paras() === before, paras());
    ok('... and says the card needs a source', /needs a source/.test(($('#toast') || {}).textContent || ''), ($('#toast') || {}).textContent);
    paraUse(uidOf('F-03'), 'quote'); await tick();
    ok('Insert quote on it writes nothing either', paras() === before, paras());
    paraUse(uidOf('F-04'), 'cite'); await tick();
    ok('Cite builds the citation from the card’s source and location', /\[beta-src-2023, p\. 9\]$/.test(sec2.elements.find(e => e.kind === 'note' && /beta-src/.test(e.text))?.text || ''), paras());
    ok('Cite never writes a card id', !/\[F-0\d\]/.test(paras()), paras());
    md = toMarkdown();
    ok('a citation added in a paragraph joins the references', JSON.stringify(refsOf(md)) === '["gamma-src-2022","alpha-src-2024","beta-src-2023"]', md);

    // d-two: every problem shows in the pre-export check
    await switchDraft('d-two'); await wait(500);
    const rows = precheck(), kinds = rows.map(r => r.kind + ' ' + r.cite);
    ok('pre-export check: an unknown citekey', kinds.includes('unknown [nobody-2024, p. 3]'), JSON.stringify(rows));
    ok('pre-export check: a citation without a location', kinds.includes('noloc [alpha-src-2024]'), JSON.stringify(rows));
    ok('pre-export check: a [M-03] card-id citation', kinds.includes('cardid [M-03]'), JSON.stringify(rows));
    ok('pre-export check: a real card cited by its id is flagged too', kinds.includes('cardid [F-04]'), JSON.stringify(rows));
    { const md2 = toMarkdown(), r2 = md2.split('## References')[1] || '';
      ok('references: a card cited by its id lists the source it rests on, never the id', JSON.stringify(refsOf(md2)) === '["alpha-src-2024","beta-src-2023"]' && !/F-04|M-03/.test(r2), md2); }
    ok('pre-export check: an unknown key on a card in the report', rows.some(r => r.kind === 'unknown' && r.cite === '[ghost-2020, p. 1]' && /card “Cites a ghost”/.test(r.where)), JSON.stringify(rows));
    ok('pre-export check: nothing is removed', /\[M-03\]/.test(toMarkdown()) && /\[nobody-2024, p\. 3\]/.test(toMarkdown()));
    ok('pre-export check: rows come in report order', rows[0].sec === 't1' && rows[rows.length - 1].sec === 't2', JSON.stringify(rows.map(r => r.sec)));
    $('#exportBtn').click(); await tick();
    ok('Export shows the check first, every row named', !!$('.pc-box') && !$('#mdOut') && $$('.pc-row').length === rows.length && /Not in the Sources register/.test($('.pc-box').textContent)
      && /No location/.test($('.pc-box').textContent) && /Card id/.test($('.pc-box').textContent), $('#layer').textContent.slice(0, 400));
    ok('the check has no sideways scroll', $('.pc-box').scrollWidth <= $('.pc-box').clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1, $('.pc-box').scrollWidth + ' / ' + $('.pc-box').clientWidth);
    ok('"Export anyway" is offered', /Export anyway/.test($('[data-act="export-anyway"]').textContent));
    $('[data-act="export-anyway"]').click(); await tick();
    ok('Export anyway opens the Markdown as it is', !!$('#mdOut') && /\[M-03\]/.test($('#mdOut').value));
    $('[data-act="modal-close"]').click(); await tick();
    // on demand, from Report output; a row jumps to its section
    ui.out = 'read'; render(); await tick();
    $('.report-out [data-act="precheck"]').click(); await tick();
    ok('Check citations on demand, from Report output', !!$('.pc-box') && $$('.pc-row').length === rows.length);
    ui.collapsed.add('t2');
    $$('.pc-row').find(r => /M-03/.test(r.textContent)).querySelector('[data-act="pc-go"]').click(); await tick();
    ok('a row jumps to its section on the Build board', !$('.pc-box') && ui.out === 'edit' && ui.lastSec === 't2' && !ui.collapsed.has('t2') && !!$('#board section.sec[data-sec="t2"]'), ui.out + ' ' + ui.lastSec);

    // d-three: no citations, no references list
    await switchDraft('d-three'); await wait(500);
    md = toMarkdown();
    ok('a draft with no citations exports no references list', md === '## Plain\n\nNo citations here.\n' && precheck().length === 0, JSON.stringify(md));
  };
  run().catch(e => out.push('FATAL ' + (e && e.stack || e))).finally(() => {
    const pre = document.createElement('pre'); pre.id = '__out'; pre.textContent = out.join('\n'); document.body.appendChild(pre);
  });
})();
