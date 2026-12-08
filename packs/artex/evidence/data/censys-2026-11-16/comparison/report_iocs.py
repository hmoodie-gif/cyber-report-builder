"""Inventory the technical indicators each corpus source shares. Run from artex/. Writes report_iocs.json.
Counts come from regexes over sources/<citekey>.md (the clipped text), so anything a report links to but does not print (a GitHub IOC list, a screenshot) is not counted; those are flagged in `external`."""
import re, json, csv, glob
D = 'data/censys-2026-11-16/comparison/'
src = list(csv.DictReader(open('sources.csv', encoding='utf-8')))
DOT = r'(?:\\?\[\\?\.\\?\]|\.)'
ipre = re.compile(r'(?<![\d.\w])(\d{1,3})' + DOT + r'(\d{1,3})' + DOT + r'(\d{1,3})' + DOT + r'(\d{1,3})(?![\d\w]|\.\d)')
cidr = re.compile(r'(?<![\d.])(\d{1,3}' + DOT + r'\d{1,3}' + DOT + r'\d{1,3}' + DOT + r'\d{1,3})/(\d{1,2})(?!\d)')
asn = re.compile(r'\bAS\s?(\d{3,6})\b')
dom = re.compile(r'\b((?:[a-z0-9-]+\\?\[\\?\.\\?\])+[a-z]{2,10})\b', re.I)
h256 = re.compile(r'(?<![0-9a-fA-F])[0-9a-fA-F]{64}(?![0-9a-fA-F])'); h1 = re.compile(r'(?<![0-9a-fA-F])[0-9a-fA-F]{40}(?![0-9a-fA-F])'); h5 = re.compile(r'(?<![0-9a-fA-F])[0-9a-fA-F]{32}(?![0-9a-fA-F])')
ja = re.compile(r'\b(JA4[A-Z]?|JA3S?|JARM)\b[^\n]{0,60}?([0-9a-f]{20,}|t1[0-9a-z_]{20,})', re.I)
fav = re.compile(r'favicon[^\n]{0,80}', re.I)
query = re.compile(r'(host\.services\.|web\.endpoints|http\.html_title|html_title|http\.favicon|ssl\.cert|ip:\s*"|product:|title:"|Shodan|Netlas|FOFA|ZoomEye|Hunter)', re.I)
gh = re.compile(r'https?://(?:www\.)?(?:github\.com|raw\.githubusercontent\.com)/[^\s)>\]]+', re.I)
NOT_IPS = {'9.2.0.4', '1.0.7.0'}  # Oracle and AsyncRAT version strings, not addresses
priv = lambda ip: ip in NOT_IPS or ip.split('.')[0] in ('10', '127', '0', '255') or ip.startswith(('192.168.', '169.254.', '172.16.', '100.64.', '224.')) or ip.endswith('.0')
out = []
for s in src:
    ck = s['citekey']; t = open(f'sources/{ck}.md', encoding='utf-8').read()
    body = t.split('<!-- BEGIN SOURCE TEXT -->', 1)[-1]
    ips = set(); defanged = 0; plain = 0
    for m in ipre.finditer(body):
        o = [int(x) for x in m.groups()]
        if all(x <= 255 for x in o):
            ip = '.'.join(map(str, o))
            if priv(ip): continue
            if ip in ips: continue
            ips.add(ip)
            if '[' in m.group(0): defanged += 1
            else: plain += 1
    masked = len(set(re.findall(r'\b\d{1,3}\.\d{1,3}\.(?:x{1,3}|\*|X{1,3})\.\w{1,3}\b|\b\d{1,3}\.\d{1,3}\.\d{1,3}\.(?:x{1,3}|\*|X{1,3})\w?\b|\b\d{1,3}\.\w*xxx\.\w+\b', body)))
    cidrs = sorted({m.group(0).replace('\\', '').replace('[', '').replace(']', '') for m in cidr.finditer(body) if int(m.group(2)) <= 24 and not re.sub(r'[\\\[\]]', '', m.group(1)).startswith(('0.', '10.', '100.64.', '127.', '169.254.', '172.16.', '192.168.', '224.', '255.'))})
    ases = sorted({'AS' + a for a in asn.findall(body)}, key=lambda x: int(x[2:]))
    doms = sorted({m.group(1).replace('\\', '').replace('[', '').replace(']', '').lower() for m in dom.finditer(body) if not re.fullmatch(r'[\d.\[\]\\]+', m.group(1))})
    hs = {h for h in h256.findall(body)}; h40 = {h for h in h1.findall(body)} - {h[:40] for h in hs}; h32 = {h for h in h5.findall(body)} - {h[:32] for h in hs}
    out.append(dict(citekey=ck, title=s['title'], publisher=s['publisher'], published=s['published'], url=s['source_url'],
        ips=len(ips), ip_defanged=defanged, ip_plain=plain, ip_masked=masked, netblocks=len(cidrs), netblock_list=', '.join(cidrs[:8]),
        asns=len(ases), asn_list=', '.join(ases[:8]), domains=len(doms), domain_list=', '.join(doms[:6]),
        sha256=len(hs), sha1=len(h40), md5=len(h32), tls_fingerprints=len(ja.findall(body)), favicon=1 if fav.search(body) else 0,
        scanner_queries=len(query.findall(body)), external=', '.join(sorted(set(gh.findall(body)))[:4])))
json.dump(out, open(D + 'report_iocs.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'sources')
print(f"{'citekey':36s} ips def pl msk nb as dom sha256 sha1 md5 tls fav q")
for r in out: print(f"{r['citekey']:36s} {r['ips']:3d} {r['ip_defanged']:3d} {r['ip_plain']:3d} {r['ip_masked']:3d} {r['netblocks']:2d} {r['asns']:2d} {r['domains']:3d} {r['sha256']:3d} {r['sha1']:3d} {r['md5']:3d} {r['tls_fingerprints']:2d} {r['favicon']} {r['scanner_queries']:3d} {r['external'][:60]}")
