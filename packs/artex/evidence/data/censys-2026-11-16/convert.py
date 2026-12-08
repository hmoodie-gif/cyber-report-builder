import json, re, sys
src, qfile, out = sys.argv[1:4]
raw = json.load(open(src)); Q = {q['qid']: q for q in json.load(open(qfile))}
if 'A4-artex-label' in raw: raw['A4'] = raw.pop('A4-artex-label'); raw['A4']['qid'] = 'A4'
def num(s):
    if s is None: return None
    s = s.replace(',', '')
    m = re.match(r'^([\d.]+)([KMB]?)$', s)
    if not m: return None
    return round(float(m.group(1)) * {'': 1, 'K': 1e3, 'M': 1e6, 'B': 1e9}[m.group(2)])
PRIMARY = {'A1','C1','S1','P1','H1','X1','V1','M1','U1','N1','Z1'}
NOTES = {
 'A1': 'Censys-published query, verbatim. Total mixes hosts and web properties, so it is not a host count.',
 'A4': 'Exactly matches the A2 title query (1,731). The ARTEX threat label exists and seems to be built on the same fingerprint.',
 'A6': 'Censys reported about 815 after excluding the two provisioning netblocks (3 Nov). This port-8787-only version gives 669.',
 'A7': 'Fewer than the strict query. Censys regex appears to match the whole title, so (?i)artex catches only a title that is exactly "artex". Needs a rewrite such as (?i).*artex.* before use.',
 'A8': 'Not a co-location test: the ARTEX label is itself a threat, so every ARTEX host matches. Read the THREATS facet instead.',
 'C2': 'Rejected by Censys as an invalid query (regex on the body field).',
 'C3': 'Port 8000 plus uvicorn keeps 27 of the 28 C1 hosts.',
 'C4': 'Title-only regex. Noisier, as RST Cloud warned.',
 'S4': 'A CyberStrikeAI threat label exists; its count is within one of the title query.',
 'P2': 'Certificate issuer route works with the host.services.cert prefix.',
 'P3': 'The Netlas SHA-256 matches as a Censys favicon hash.',
 'P5': 'A PentAGI threat label exists. 503 is close to RST Cloud’s Censys figure of 506 (2 Nov).',
 'H1': 'A HexStrike AI threat label exists, with only 3 hosts.',
 'H2': 'Any Flask app on 8888. Noise, not a HexStrike count.',
 'X1': 'More than the near-zero expected; check the cards before treating these as attacker use.',
 'V1': 'No host has both ports open.',
 'M2': 'Tokenised title match pulls in much more than the dashboard title. General-purpose assistant, not an attack framework.',
 'U1': 'Legitimate relay base. Context only, not an attack-tool count.',
 'N1': 'Censys reported New API on 18 ARTEX hosts (3 Nov); 24 now.',
 'Z1': 'Hosts only. Sum of families exceeds this because of co-location.',
 'Z2': 'Label-based alternative; within 1% of Z1.',
}
queries, facets, hosts = [], [], []
order = list(Q.keys())
for qid in order:
    q = Q[qid]; r = raw.get(qid)
    if r is None: continue
    at = dict((k, v) for k, v in r['facets'].get('ASSET TYPES', []))
    err = r.get('error') or ''
    status = 'ok' if r['total'] else ('invalid' if 'Invalid Query' in err else ('no results' if 'no results' in err else 'error'))
    queries.append(dict(qid=qid, family=q['family'], variant=q['variant'], primary='yes' if qid in PRIMARY else 'no',
        query=q['query'], status=status, total=num(r['total']) if r['total'] else 0,
        hosts_facet=num(at.get('Hosts')), web_facet=num(at.get('Web Properties')),
        cards_captured=len(r['hosts']), duration=r.get('duration'), captured_utc=r['captured'], note=NOTES.get(qid, '')))
    for sec, items in r['facets'].items():
        if sec == 'ASSET TYPES': continue
        for rank, (val, cnt) in enumerate(items, 1):
            facets.append(dict(qid=qid, family=q['family'], facet=sec.title().replace('(As)', '(AS)'), value=val, rank=rank, count=num(cnt), count_text=cnt))
    for i, h in enumerate(r['hosts'], 1):
        asn = as_name = cc = ''
        m = re.match(r'^(.*)\((\d+)\)$', h.get('net', ''))
        if m: as_name, asn = m.group(1).strip(), m.group(2)
        m = re.search(r'\(([A-Z]{2})\)$', h.get('loc', ''))
        if m: cc = m.group(1)
        ip, port = (h['id'].rsplit(':', 1) + [''])[:2] if h['type'] == 'WEB PROPERTY' else (h['id'], '')
        hosts.append(dict(qid=qid, family=q['family'], pos=i, id=h['id'], type=h['type'].title(), ip=ip, port=port,
            asn=asn, as_name=as_name, location=h.get('loc', ''), country=cc, os=h.get('os', ''), hostname=h.get('name', ''),
            rep=int(h['rep']) if h.get('rep', '').isdigit() else None, verdict=h.get('verdict', ''),
            threats='; '.join(h['threats']), software='; '.join(h['sw']), services=', '.join(h['svc']),
            labels=', '.join(h['labels']), title=h.get('title', ''), asof=h.get('asof', '')))
for name, rows in (('queries', queries), ('facets', facets), ('cards', hosts)):
    json.dump(rows, open(f'{out}/{name}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    print(name, len(rows))
