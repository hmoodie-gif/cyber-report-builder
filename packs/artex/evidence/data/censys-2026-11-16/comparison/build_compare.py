import json, re, csv, sys, collections
D = sys.argv[1]; OUT = sys.argv[2]
raw = open(f'{D}/checks_raw.txt', encoding='utf-8').read()
runs_txt, ips_txt = raw.split('=====\n')
def num(s):
    m = re.match(r'^([\d.]+)([KMB]?)$', s.replace(',', ''))
    return round(float(m.group(1)) * {'': 1, 'K': 1e3, 'M': 1e6}[m.group(2)]) if m else None
runs = {}
for line in runs_txt.strip().split('\n'):
    k, tot, thr, net, loc = ([p.strip() for p in line.split('|')] + ['', '', ''])[:5]
    pairs = lambda s: [tuple(x.rsplit('=', 1)) for x in s.split('; ') if x]
    runs[k] = dict(total=int(tot), threats=pairs(thr), nets=pairs(net), locs=pairs(loc))
# 1. overlap matrix
F = [('ARTEX', 'artex', 1731), ('CyberStrikeAI', 'cyberstrikeai', 1073), ('PentAGI', 'pentagi', 503), ('Cairn', 'cairn', 33), ('HexStrike AI', 'hexstrike', 3)]
O = [('Scope Sentry', 'scope_sentry'), ('FRP', 'frp'), ('Cobalt Strike', 'cobalt_strike')]
def pair(a, b):
    for k in (f'O-{a}-{b}', f'O-{b}-{a}'):
        if k in runs: return runs[k]['total']
    return None
matrix = []
for name, key, tot in F:
    row = dict(framework=name, total=tot)
    for n2, k2, _ in F: row[k2] = tot if n2 == name else pair(name, n2)
    for n2, k2 in O: row[k2] = pair(name, n2)
    matrix.append(row)
# 2. corpus register with publisher
src = {r['citekey']: r for r in csv.DictReader(open('/home/heathm/Research/artex/sources.csv', encoding='utf-8'))}
R = json.load(open(f'{D}/corpus_hosting.json', encoding='utf-8'))
corpus = []
for i, r in enumerate(R, 1):
    s = src.get(r['citekey'], {})
    corpus.append(dict(cid=f"C{i:03d}", citekey=r['citekey'], publisher=s.get('publisher', ''), published=s.get('published', ''), url=s.get('source_url', ''),
        loc=r['loc'], framework=r['framework'], role=r['role'], ips=', '.join(r['ips']), asns=', '.join(r['asns']),
        providers=', '.join(r['providers']), countries=', '.join(r['countries']), quote=r['quote'], note=r.get('note', '')))
# 3. corpus-named networks vs Censys now
targets = [('K-AS' + a[2:], a, 'ASN') for a in sorted({a for r in R for a in r['asns']}, key=lambda s: int(s[2:]))]
targets += [('N-' + n, n, 'Netblock') for n in ['38.11.221.0/24', '38.11.173.0/24', '156.234.0.0/16', '156.251.11.0/24', '23.248.224.0/20']]
def cites_for(t, kind):
    out = []
    for r in R:
        hit = (t in r['asns']) if kind == 'ASN' else any(t.split('/')[0].rsplit('.', 1)[0] in x.replace('[.]', '.') for x in r['ips'])
        if kind == 'Netblock' and t == '156.234.0.0/16': hit = any(x.replace('[.]', '.').startswith('156.234.') for x in r['ips'])
        if kind == 'Netblock' and t == '23.248.224.0/20': hit = any(x.replace('[.]', '.').startswith(('23.248.22', '23.248.23')) for x in r['ips'])
        if hit: out.append(r)
    return out
provider_by_asn = collections.defaultdict(set)
for r in R:
    if len(r['asns']) == 1:
        for p in r['providers']: provider_by_asn[r['asns'][0]].add(p)
hosting = []
for k, t, kind in targets:
    run = runs.get(k, dict(total=0, threats=[], nets=[], locs=[]))
    cs = cites_for(t, kind)
    name = run['nets'][0][0] if run['nets'] else ', '.join(sorted(provider_by_asn.get(t, []))) or '(no labelled hosts today)'
    hosting.append(dict(target=t, kind=kind, network=name, reports=len({c['citekey'] for c in cs}), cited_by=', '.join(sorted({c['citekey'] for c in cs})),
        frameworks_in_reports=', '.join(sorted({c['framework'] for c in cs})), censys_hosts=run['total'],
        labels_now='; '.join(f'{a} ({b})' for a, b in run['threats']), location_now='; '.join(f'{a} ({b})' for a, b in run['locs'])))
hosting.sort(key=lambda r: -r['censys_hosts'])
# 4. IPs named in reports vs Censys now
seen = {}
for line in ips_txt.strip().split('\n'):
    ip, net, loc, thr, svc, verdict = [p.strip() for p in line.split(' | ')]
    m = re.match(r'^(.*)\((\d+)\)$', net)
    seen[ip] = dict(network=m.group(1).strip() if m else net, asn=('AS' + m.group(2)) if m else '', location=loc, labels=thr.replace(',', ', '), services=svc.replace(',', ', '), verdict=verdict)
cites = collections.defaultdict(list)
for r in R:
    for x in r['ips']:
        y = x.replace('[.]', '.').replace('[', '').replace(']', '').split(':')[0]
        if re.fullmatch(r'\d+\.\d+\.\d+\.\d+', y): cites[y].append(r)
ipcheck = []
for ip in sorted(cites, key=lambda s: tuple(map(int, s.split('.')))):
    rs = cites[ip]; s = seen.get(ip)
    ipcheck.append(dict(ip=ip, reports=len({r['citekey'] for r in rs}), cited_by=', '.join(sorted({r['citekey'] for r in rs})),
        roles=', '.join(sorted({r['role'] for r in rs})), frameworks=', '.join(sorted({r['framework'] for r in rs})),
        in_censys='Yes' if s else 'No', network=s['network'] if s else '', asn=s['asn'] if s else '', location=s['location'] if s else '',
        labels_now=s['labels'] if s else '', services=s['services'] if s else '', verdict=s['verdict'] if s else ''))
for name, rows in (('overlap', matrix), ('corpus_hosting', corpus), ('hosting_check', hosting), ('ip_check', ipcheck)):
    json.dump(rows, open(f'{OUT}/{name}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(name, len(rows))
print(json.dumps(matrix, indent=0)[:900])
for h in hosting: print(h['target'], h['network'][:40], h['reports'], h['censys_hosts'], h['labels_now'][:60])
print('ips in censys', sum(1 for r in ipcheck if r['in_censys'] == 'Yes'), 'of', len(ipcheck), '; labelled now', sum(1 for r in ipcheck if r['labels_now']))
for r in ipcheck:
    if r['reports'] >= 3: print(r['ip'], r['reports'], r['in_censys'], r['roles'])
