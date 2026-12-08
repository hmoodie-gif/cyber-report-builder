"""Rebuild the three comparison tables from the register and a Censys capture. Run from artex/.
  python3 data/censys-2026-11-16/comparison/build_refresh.py [checks_file] [capture_date]
Reads : corpus_hosting.json (register, 146 rows), checks_<date>.txt (Censys lookups), report_iocs.json (indicator inventory), sources.csv
Writes: hosting_check.json, ip_check.json, report_alignment.json (overlap.json is NOT rebuilt: it stays the 16 Nov snapshot)."""
import json, re, csv, sys, collections
D = 'data/censys-2026-11-16/comparison/'
CHECKS = sys.argv[1] if len(sys.argv) > 1 else D + 'checks_2026-11-17.txt'
DATE = sys.argv[2] if len(sys.argv) > 2 else '2026-11-17'
raw = open(CHECKS, encoding='utf-8').read()
runs_txt, ips_txt = raw.split('=====\n')
pairs = lambda s: [tuple(x.rsplit('=', 1)) for x in s.split('; ') if x]
runs = {}
for line in runs_txt.strip().split('\n'):
    k, tot, thr, net, loc = ([p.strip() for p in line.split('|')] + ['', '', ''])[:5]
    runs[k] = dict(total=int(tot), threats=pairs(thr), nets=pairs(net), locs=pairs(loc))
R = json.load(open(D + 'corpus_hosting.json', encoding='utf-8'))
split = lambda s: [x for x in s.split(', ') if x]
clean = lambda x: re.sub(r'\\?[\[\]]', '', x).replace('\\', '').split(':')[0]
# 1. networks the reports name vs Censys now
asns = sorted({a for r in R for a in split(r['asns'])}, key=lambda s: int(s[2:]))
targets = [('K-' + a, a, 'ASN') for a in asns] + [('N-' + n, n, 'Netblock') for n in ['38.11.221.0/24', '38.11.173.0/24', '156.234.0.0/16', '156.251.11.0/24', '23.248.224.0/20']]
def cites_for(t, kind):
    out = []
    for r in R:
        ips = [x.replace('[.]', '.') for x in split(r['ips'])]
        hit = (t in split(r['asns'])) if kind == 'ASN' else any(t.split('/')[0].rsplit('.', 1)[0] in x for x in ips)
        if kind == 'Netblock' and t == '156.234.0.0/16': hit = any(x.startswith('156.234.') for x in ips)
        if kind == 'Netblock' and t == '23.248.224.0/20': hit = any(x.startswith(('23.248.22', '23.248.23')) for x in ips)
        if hit: out.append(r)
    return out
provider_by_asn = collections.defaultdict(set)
for r in R:
    if len(split(r['asns'])) == 1:
        for p in split(r['providers']): provider_by_asn[split(r['asns'])[0]].add(p)
hosting = []
for k, t, kind in targets:
    if k not in runs: print('NO CENSYS RUN FOR', k); continue
    run = runs[k]; cs = cites_for(t, kind)
    name = run['nets'][0][0] if run['nets'] else ', '.join(sorted(provider_by_asn.get(t, []))) or '(no labelled hosts today)'
    hosting.append(dict(target=t, kind=kind, network=name, reports=len({c['citekey'] for c in cs}), cited_by=', '.join(sorted({c['citekey'] for c in cs})),
        frameworks_in_reports=', '.join(sorted({c['framework'] for c in cs})), censys_hosts=run['total'],
        labels_now='; '.join(f'{a} ({b})' for a, b in run['threats']), location_now='; '.join(f'{a} ({b})' for a, b in run['locs']), quotes=len(cs)))
hosting.sort(key=lambda r: -r['censys_hosts'])
# 2. IPs named in reports vs Censys now
seen = {}
for line in ips_txt.strip().split('\n'):
    ip, net, loc, thr, svc, verdict = [p.strip() for p in line.split(' | ')]
    m = re.match(r'^(.*)\((\d+)\)$', net)
    seen[ip] = dict(network=m.group(1).strip() if m else net, asn=('AS' + m.group(2)) if m else '', location=loc, labels=thr.replace(',', ', '), services=svc.replace(',', ', '), verdict=verdict.capitalize())
cites = collections.defaultdict(list)
for r in R:
    for x in split(r['ips']):
        y = clean(x)
        if re.fullmatch(r'\d+\.\d+\.\d+\.\d+', y): cites[y].append(r)
ipcheck = []
for ip in sorted(cites, key=lambda s: tuple(map(int, s.split('.')))):
    rs = cites[ip]; s = seen.get(ip)
    ipcheck.append(dict(ip=ip, reports=len({r['citekey'] for r in rs}), cited_by=', '.join(sorted({r['citekey'] for r in rs})),
        roles=', '.join(sorted({r['role'] for r in rs})), frameworks=', '.join(sorted({r['framework'] for r in rs})),
        in_censys='Yes' if s else 'No', network=s['network'] if s else '', asn=s['asn'] if s else '', location=s['location'] if s else '',
        labels_now=s['labels'] if s else '', services=s['services'] if s else '', verdict=s['verdict'] if s else ''))
byip = {r['ip']: r for r in ipcheck}
# 3. per report: what it shares, and how much of it still lines up with Censys
inv = {r['citekey']: r for r in json.load(open(D + 'report_iocs.json', encoding='utf-8'))}
APPROACH = {  # how each report goes about sharing technical data (from reading the clipped text; see report_iocs.py for the counts)
 'talos2026artexandbeyond': ('Counts only', 'Says it found more than 2,500 ARTEX-associated C2 IP addresses but prints none; the IOC list is a link to GitHub, not in the clipping'),
 'ahnlab2026artexevolution': ('Withheld', 'Gives host counts only; says detailed IOCs are available through the AhnLab TIP platform'),
 'recordedfuture2026tag217': ('Withheld', 'Says IoCs are in a note on the Recorded Future Intelligence Platform'),
 'trendai2026japanattackbases': ('Withheld', 'Says it will not publish attacker IPs or domains, to avoid harming investigations; shares them with law enforcement only'),
 'wiz2026artexstorm0940': ('Withheld', 'Says it pivoted on TTPs and IOCs but gives no indicators in the clipping'),
 'elastic2026agenticframeworks': ('Detection rules', 'Argues IOC-based detection goes stale; offers behavioural detections and source-code reading instead'),
 'nextron2026beyondsignatures': ('Detection rules', 'Publishes 8 detection rules for ARTEX; no addresses'),
 'jiwoochris2026artexdetections': ('Detection rules', 'Sigma, Suricata and MISP/CSV rule pack built from the tool\'s source code; no addresses'),
 'acronis2026bossai': ('Indicators lost in capture', 'The post has an IOC list; the clipping lost it (README capture notes). One address survives'),
}
def approach(k, i):
    if k in APPROACH: return APPROACH[k]
    n = i['ips'] + i['sha256'] + i['sha1'] + i['md5'] + i['domains']
    if i['ips'] >= 10: return ('Address list', 'Lists %d IP addresses' % i['ips'])
    if i['ips'] or i['sha256'] or i['md5'] or i['sha1']: return ('Few indicators', 'Prints a handful of indicators inline')
    return ('No indicators', 'No addresses, hashes or domains in the clipped text (analysis, tool documentation or research)')
rep = []
others = collections.Counter()
for ip, r in byip.items():
    for ck in r['cited_by'].split(', '): others[(ck, ip)] = r['reports'] - 1
for k, i in inv.items():
    mine = [ip for ip, r in byip.items() if k in r['cited_by'].split(', ')]
    a, note = approach(k, i)
    fmt = []
    if i['ip_defanged']: fmt.append('defanged')
    if i['ip_plain']: fmt.append('plain')
    if i['ip_masked']: fmt.append('masked')
    rep.append(dict(citekey=k, publisher=i['publisher'], published=i['published'], title=i['title'], url=i['url'], approach=a, how=note,
        ips_named=len(mine), ip_format=' + '.join(fmt), netblocks=i['netblocks'], asns=i['asns'], domains=i['domains'], hashes=i['sha256'] + i['sha1'] + i['md5'],
        tls_fingerprints=i['tls_fingerprints'], scanner_queries=i['scanner_queries'],
        seen_now=sum(byip[ip]['in_censys'] == 'Yes' for ip in mine), labelled_now=sum(bool(byip[ip]['labels_now']) for ip in mine),
        malicious_now=sum(byip[ip]['verdict'] == 'Malicious' for ip in mine), shared_with_other_reports=sum(others[(k, ip)] > 0 for ip in mine)))
rep.sort(key=lambda r: (-r['ips_named'], r['citekey']))
for name, rows in (('hosting_check', hosting), ('ip_check', ipcheck), ('report_alignment', rep)):
    json.dump(rows, open(f'{D}{name}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(name, len(rows))
print('IPs named', len(ipcheck), '| answering in Censys', sum(r['in_censys'] == 'Yes' for r in ipcheck), '| labelled now', sum(bool(r['labels_now']) for r in ipcheck), '| malicious verdict', sum(r['verdict'] == 'Malicious' for r in ipcheck), '| named by 2+ reports', sum(r['reports'] >= 2 for r in ipcheck))
for h in hosting: print(f"{h['target']:18s} reports={h['reports']} hosts={h['censys_hosts']:4d} {h['labels_now'][:70]}")
for r in rep:
    if r['ips_named']: print(f"{r['citekey'][:34]:34s} {r['approach']:14s} ips={r['ips_named']:2d} seen={r['seen_now']:2d} lab={r['labelled_now']:2d} mal={r['malicious_now']:2d} shared={r['shared_with_other_reports']:2d} fmt={r['ip_format']}")
print(collections.Counter(r['approach'] for r in rep))
