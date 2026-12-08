/* The page's side of the published contract (#51), run on the base build by run_runtime.py.
   window.__PARITY__: tests/fixtures/schema/ with the macros expanded (tests/test_schema.py, load_fixtures); window.__REASONS__: schema/reasons.json.
   Each case goes through the page's own reader (rtCard, rtTable, rtManifest, sanitize) with a problems list, and must give exactly the
   reason codes (code:field) the fixture expects, which tests/test_schema.py also holds validate_pack.py and the JSON Schema to.
   A card or table must be left out exactly when one of its codes is a 'skip' reason. Each check is "ok ..." or "FAIL ...". */
(function(){
  const out = [];
  const ok = (name, cond, detail) => out.push((cond ? 'ok   ' : 'FAIL ') + name + (cond || detail === undefined ? '' : ' :: ' + String(detail).slice(0, 400)));
  const canon = v => Array.isArray(v) ? '[' + v.map(canon).join(',') + ']' : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}' : JSON.stringify(v);
  const run = async () => {
    await new Promise(r => setTimeout(r, 600));
    const F = window.__PARITY__, REASONS = window.__REASONS__.reasons;
    ok('the page carries schema/reasons.json as built', canon(RB_REASONS) === canon(REASONS));
    const types = new Set(F.cards.types);
    const read = {cards: (d, P) => rtCard(d, types, [], P), tables: (d, P) => rtTable(d, P), manifests: (d, P) => rtManifest(d, P), drafts: (d, P) => sanitize(d, P)};
    let n = 0;
    for (const [stem, f] of Object.entries(F)){
      for (const c of f.cases){
        const P = [], got = read[stem](c.doc, P), codes = [...new Set(P.map(x => `${x.code}:${x.field}`))].sort(), want = [...new Set(c.codes)].sort();
        const left = stem === 'cards' ? typeof got === 'string' : stem === 'tables' ? got === null : false;
        const skip = want.some(x => (REASONS[x.split(':')[0]] || {}).skip);
        const same = codes.join() === want.join() && left === skip && P.every(x => typeof rbReason(x) === 'string' && !/\{\w+\}/.test(rbReason(x)));
        if (!same) ok(`${stem}: ${c.name}`, false, `page gives [${codes}] ${left ? '(left out)' : ''}, the fixture expects [${want}] ${skip ? '(left out)' : ''}`);
        else n++;
      }
    }
    const total = Object.values(F).reduce((a, f) => a + f.cases.length, 0);
    ok(`every parity case agrees (${n} of ${total})`, n === total);
  };
  const done = extra => { const o = document.createElement('pre'); o.id = '__out'; o.textContent = out.join('\n') + (extra || ''); document.body.appendChild(o); };
  window.addEventListener('load', () => setTimeout(() => run().then(() => done(), e => done('\nFATAL ' + e.stack)), 100));
})();
