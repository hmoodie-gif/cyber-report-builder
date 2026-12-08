"""Add the (report, IP) pairs the 16 Nov register missed. Run from artex/. Appends rows C112+ to corpus_hosting.json.
Each row: source line copied verbatim from sources/<citekey>.md, section from the nearest <!-- section: N | ... --> marker."""
import re, json, csv, sys
D = 'data/censys-2026-11-16/comparison/'
R = [r for r in json.load(open(D + 'corpus_hosting.json', encoding='utf-8')) if int(r['cid'][1:]) <= 111]  # rerunnable: drops earlier additions
src = {r['citekey']: r for r in csv.DictReader(open('sources.csv', encoding='utf-8'))}
IP = r'\\?\[?\\?\.\\?\]?\.?'
def pat(ip): return re.compile(r'(?<![\d.])' + r'(?:\\?\[\\?\.\\?\]|\.)'.join(ip.split('.')) + r'(?![\d])')
def find(ck, ip, which=0):  # which=-1 picks the last mention (the IOC table, not the summary block)
    t = open(f'sources/{ck}.md', encoding='utf-8').read()
    hits = [m for m in pat(ip).finditer(t)]
    if ck == 'huntress2026connectwiseai': hits = [h for h in hits if t[t.rfind('\n', 0, h.start()) + 1:].startswith('| `')]  # IOC table rows only
    m = hits[which]
    a = t.rfind('\n', 0, m.start()) + 1; b = t.find('\n', m.end()); line = t[a:b].strip()
    secs = list(re.finditer(r'<!-- section: ([\w.]+) \|', t[:m.start()]))
    return line, ('§' + secs[-1].group(1)) if secs else '§?'
# (citekey, [ips], framework, role, note, line-from-ip-index)
SPEC = [
 ('crowdstrike2026vaporpanda', ['45.153.126.223'], 'ARTEX', 'C2', 'BLOODALCHEMY C2 domain nginxmysql[.]com resolves here; malware C2, not ARTEX console infrastructure'),
 ('crowdstrike2026vaporpanda', ['89.46.234.50'], 'ARTEX', 'C2', 'BLOODALCHEMY C2 domain sqlserver-sqlite[.]com resolves here; malware C2, not ARTEX console infrastructure'),
 ('crowdstrike2026vaporpanda', ['192.121.47.20'], 'ARTEX', 'C2', 'BLOODALCHEMY C2 domain www[.]ddduuuppp[.]com resolves here; malware C2, not ARTEX console infrastructure'),
 ('asec2026artexautonomouspentest', ['134.122.137.132'], 'ARTEX', 'other', 'IoC table, attack traces found on ARTEX-exposed hosts; ASEC does not say what the address did'),
 ('asec2026artexautonomouspentest', ['204.194.51.54'], 'ARTEX', 'other', 'IoC table, attack traces found on ARTEX-exposed hosts; ASEC does not say what the address did'),
 ('censys2026artex', ['104.250.149.211'], 'ARTEX', 'console', 'Listed in the IOC list after 104.250.149.210 ("ARTEX MX" on four adjacent hosts, AS138415 Yancy)'),
 ('censys2026artex', ['104.250.149.212'], 'ARTEX', 'console', 'Listed in the IOC list after 104.250.149.210 ("ARTEX MX" on four adjacent hosts, AS138415 Yancy)'),
 ('censys2026artex', ['104.250.149.213'], 'ARTEX', 'console', 'Listed in the IOC list after 104.250.149.210 ("ARTEX MX" on four adjacent hosts, AS138415 Yancy)'),
 ('huntress2026connectwiseai', ['144.172.64.128'], 'ARTEX', 'other', 'IOC table: source of application sign-ins and Graph activity'),
 ('huntress2026connectwiseai', ['144.172.64.99'], 'ARTEX', 'other', 'IOC table: cross-tenant password spray, 10 to 14 October'),
 ('huntress2026connectwiseai', ['144.172.64.60'], 'ARTEX', 'other', 'IOC table: listed in the ConnectWise advisory and by Microsoft'),
 ('microsoft2026storm0940artex', ['187.15.88.186', '187.15.90.217', '187.15.89.186'], 'ARTEX', 'proxy', 'VPN addresses that accessed the Graph API through the compromised apps; Microsoft calls them transient'),
]
JP = ['3.112.252.14','31.76.91.2','54.95.112.6','136.85.58.5','136.117.40.140','141.11.187.186','172.86.91.7','69.10.51.162','207.241.172.54','210.149.87.120','210.149.87.33','46.8.227.73','31.56.206.187','31.59.92.155','94.183.184.254','94.183.184.98','95.182.99.112','64.44.24.195','124.133.237.18','213.163.202.171','221.216.140.49','221.216.140.129','20.210.128.125']
for ip in JP:
    SPEC.append(('jpcert2026at260030', [ip], 'multiple', 'other', 'Suspicious source IP in JPCERT/CC\'s attack-pattern lists. JPCERT names Cairn, CyberStrikeAI and ARTEX among the tools seen but does not tie this address to one. The date in the quote is JST'))
have = {(r['citekey'], re.sub(r'\\?[\[\]]', '', x)) for r in R for x in r['ips'].split(', ') if x}
n = max(int(r['cid'][1:]) for r in R)
added = []
for ck, ips, fw, role, note in SPEC:
    if all((ck, ip) in have for ip in ips): continue
    line, loc = find(ck, ips[0], -1 if ck == 'huntress2026connectwiseai' else 0)
    n += 1; s = src[ck]
    added.append(dict(cid=f'C{n:03d}', citekey=ck, publisher=s['publisher'], published=s['published'], url=s['source_url'], loc=loc, framework=fw, role=role,
        ips=', '.join(i.rsplit('.', 1)[0] + '[.]' + i.rsplit('.', 1)[1] for i in ips), asns='', providers='', countries='', quote=line, note=note, targets=''))
R += added
json.dump(R, open(D + 'corpus_hosting.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(added), 'rows added, register now', len(R))
for a in added: print(a['cid'], a['citekey'][:14], a['loc'], a['ips'][:40], '|', a['quote'][:90])
