---
title: "TIA Censys run, 16 November 2026: methods and counts"
updated: 2026-11-17
citekey: "tia2026censysartex (row in artex/sources.csv since 27 November 2026; the location §N is the query id from queries.json)"
scope: "34 Censys Platform queries for AI attack frameworks, run 16 November 2026 (05:29 to 05:41 UTC). TIA's own measurement, not a corpus source"
data: "artex/data/censys-2026-11-16/ (queries.json, facets.json, cards.json, comparison/)"
dashboard: "https://claude.ai/artifact/CHf3UFENVbV4pso9jvdUCA (private)"
---

This note records how TIA counted internet-exposed AI attack framework consoles on 16 November 2026, and what the counts were. It is the methods record behind every `[tia2026censysartex, §<query id>]` citation in draft 2. Each `##` section below is also a measurement card (`CEN-…`) in the AI attack frameworks builder; the card adds the exact query text and count for each query id from `queries.json`.

## How TIA counted

The queries were designed on 13 November (`notes/censys-queries.md`) and run once in the Censys Platform search on 16 November 2026, between 05:29 and 05:41 UTC. For each query the run kept the total, Censys's breakdown of the results (top five values per facet: threats, networks, locations, ports, labels) and the first 100 result cards. Raw capture, conversion script and outputs are in `data/censys-2026-11-16/`.

Each framework has one primary query and some variants that tighten it (a port, a service), loosen it (a looser title match), or reach the same hosts another way (a Censys threat label, a certificate, a favicon). The primary query is the one the report cites. Where Censys has its own threat label for a framework, the label count is within 4% of the title count (ARTEX exactly, CyberStrikeAI within one host, PentAGI 503 against 484).

What the counts can and can't carry:

- **They are hosts with a console that answers, not operators or victims.** A count says nothing about who runs a console or whether it was used against anyone. Some hosts will be researchers, honeypots and red teams.
- **They are one day.** The corpus shows counts moving by hundreds within a week. Cite the date with the number.
- **Host and web-property counts are separate.** Censys's own ARTEX query joins both, so its total (4,296, A1) is not a host count. The report uses the host half (A2).
- **Facet counts are rounded and count services, not hosts.** Censys shows facet values such as "2.1K", and a host with two matching services counts twice. That is why the ARTEX threat facet on A2 reads 2,100 against 1,731 hosts. Use facets for shares and rank, not as host counts.
- **Result cards are a sample.** Only the first 100 cards per query were kept, in Censys's order, so anything read from cards (verdicts, port sets) describes the sample.
- **Fingerprints miss renamed consoles.** A fork with a new page title drops out of the title queries. A7 shows the reverse problem: the looser ARTEX regex found fewer hosts (152), because Censys appears to match a regex against the whole title.

## ARTEX

**1,731 hosts** carry the ARTEX console title and Next.js body marker [tia2026censysartex, §A2]. Censys's own ARTEX threat label gives exactly the same count, so the label is built on the same fingerprint (A4).

About 730 of the 1,731 sit on the two hosting networks that Censys described as one provisioning template: PEG Tech's San Jose network (AS54600, about 495 hosts) and Yancy Limited in Hong Kong (AS138415, about 237). Tightening to the console port 8787 gives 1,399 hosts (A5). Taking those two networks out of the port-8787 count leaves **669** (A6). On 3 November Censys put about 650 of its 1,465 hosts on two templated blocks, leaving about 815 [censys2026artex F4]. The two figures are close in method but not identical: Censys excluded blocks, TIA excluded the whole networks and kept only port 8787.

Other counts of ARTEX exposure in the corpus, with how each was counted:

- Unit 42: 609 hosts, October 2026 [unit422026redteamingtools F2]
- RST Cloud: 834 consoles, 2 November, Shodan and Netlas, deduplicated [rstcloud2026aiharnesses F1]
- Censys: 1,465 hosts, 3 November, same query as A1 [censys2026artex F4]
- FBI: over 1,600 exposed consoles by early November, source not given [fbi2026artexflash F4]
- Talos: more than 2,500 ARTEX-associated C2 IP addresses, which is a different measure [talos2026artexandbeyond F5]

TIA's 1,731 is the highest console count so far. It is 18% above Censys's own count with the same query 13 days earlier.

## CyberStrikeAI

**1,072 hosts** by exact page title [tia2026censysartex, §S1]. The CyberStrikeAI threat label gives 1,073 (S4). On its default port 8080 there are 454 (S2). Unit 42 counted 1,323 in October [unit422026redteamingtools F2], so on these two counts CyberStrikeAI exposure has not grown the way ARTEX's has.

The two largest networks are AROSSCLOUD (AS400619, 258 hosts), which no source in the corpus names, and PEG Tech's Los Angeles network (AS398823, 237 hosts), where CyberStrikeAI shares hosts with PentAGI (see the co-location card).

## PentAGI

**484 hosts** by exact page title [tia2026censysartex, §P1]. The PentAGI threat label gives 503 (P5), close to the 506 RST Cloud saw in Censys on 2 November [rstcloud2026aiharnesses, §11]. The certificate issuer RST Cloud published finds 218 hosts (P2), and the favicon hash from Netlas finds 434 web properties (P3). Talos found more than 700 reachable PentAGI instances [talos2026artexandbeyond F2].

Almost half of the title hits (233) sit on PEG Tech's Los Angeles network (AS398823), where RST Cloud saw about 90 on 2 November [rstcloud2026aiharnesses, §12].

## Cairn

**28 hosts** with the Cairn title and body marker [tia2026censysartex, §C1]. 27 of them also run uvicorn on port 8000 (C3). A title-only match finds 108 (C4), which is the noise RST Cloud warned about. The 28 are spread thinly: no network holds more than four.

Cairn is the smallest of the four countable frameworks by exposure, yet an operation that used it as its exploitation engine took more than 600,000 card records from two retailers [gambit2026retailers F2, F5]. Exposure counts are not a measure of harm.

## HexStrike AI, Strix and Villager

- **HexStrike AI: 3 hosts** carry Censys's HexStrike AI label [tia2026censysartex, §H1]. The fallback (any Flask app on port 8888, 10,981 hosts, H2) is noise and is not a count.
- **Strix: 16 hosts** with a "Strix Results" title (X1). Censys rates 12 of the 16 benign, 2 suspicious and 2 malicious, so none is confirmed attack infrastructure.
- **Villager: none.** No host has both of its default ports (25989 and 37695) open (V1).
- **HalberdStrike and PentestGPT** have no fingerprint to search for.

## All four countable frameworks together

**2,998 hosts** run at least one of ARTEX, CyberStrikeAI, PentAGI or Cairn [tia2026censysartex, §Z1]. The threat-label version gives 3,026 (Z2). The four primary counts sum to 3,315, about 320 more than the combined count, because some hosts run more than one framework.

16 of the 2,998 carry Censys's BULLETPROOF host label (the per-framework facets show 5 ARTEX, 2 CyberStrikeAI and 9 PentAGI). Bulletproof hosting is a small share of this exposure.

## Where the hosts sit

Top networks across all four frameworks [tia2026censysartex, §Z1]:

| Network | ASN | Hosts | Main framework |
|---|---|---|---|
| PEG Tech, San Jose | AS54600 | 497 | ARTEX |
| AROSSCLOUD | AS400619 | 272 | CyberStrikeAI |
| Yancy Limited, Hong Kong | AS138415 | 238 | ARTEX |
| PEG Tech, Los Angeles | AS398823 | 237 | CyberStrikeAI and PentAGI |
| Tencent | AS45090 | 226 | ARTEX and CyberStrikeAI |

PEG Tech's two networks together hold 734 of the 2,998 hosts, about a quarter. Draft 2 reads the Los Angeles hosts in the result-card sample as another provisioning template, like the one Censys described for ARTEX.

Top locations: United States about 1,400, Hong Kong 618, China 460, Singapore 94, Japan 89 (Z1, rounded facets). By framework, ARTEX leans to the US and Hong Kong (778 and 479), CyberStrikeAI and PentAGI to the US (596 and 290), and Cairn is spread across China, the US, Hong Kong and Canada in single digits.

Without the two templated ARTEX networks (A6), the ARTEX picture changes: Tencent leads (92 hosts), then NetLab Global, cognetcloud and HostPapa (ColoCrossing), each in the 30s.

## Frameworks sharing hosts

Pairwise counts from Censys threat labels, 16 November 2026 [tia2026censysartex, §overlap checks]:

| Framework | Hosts | With ARTEX | With CyberStrikeAI | With PentAGI | With Cairn | Scope Sentry | FRP | Cobalt Strike |
|---|---|---|---|---|---|---|---|---|
| ARTEX | 1,731 | | 60 | 17 | 0 | 48 | 30 | 1 |
| CyberStrikeAI | 1,073 | 60 | | 241 | 1 | 7 | 19 | 0 |
| PentAGI | 503 | 17 | 241 | | 1 | 1 | 1 | 3 |
| Cairn | 33 | 0 | 1 | 1 | | 1 | 0 | 0 |

The heaviest pairing does not involve ARTEX: 241 hosts run CyberStrikeAI and PentAGI together, 234 of them on PEG Tech's Los Angeles network. ARTEX shares hosts with CyberStrikeAI on 60 (Censys saw 70 on 3 November [censys2026artex, §8]). Cairn's row uses its threat label (33 hosts), not the title query (28). Conventional C2 is rare on these hosts: Cobalt Strike appears on one ARTEX host and three PentAGI hosts. The New API gateway sits on 24 ARTEX hosts, against 18 on 3 November (N1) [censys2026artex, §8].

Co-location shows shared hosting and shared tooling. It does not show a shared operator: a provisioning template or a reseller can put the same tools on hundreds of hosts for different customers.

## Named networks and IPs a month on

TIA looked up in Censys every network and full IP address that a corpus source ties to this activity [tia2026censysartex, §network and IP checks]:

- **104 named IP addresses**: 65 still answer, 21 still carry an AI-framework label. Censys rates 21 malicious, 8 suspicious and 36 benign.
- **The ARTEX networks are still full.** AS54600 holds 497 hosts with about 750 ARTEX service labels; both named /24s on it (38.11.221.0/24 and 38.11.173.0/24) are full, at 125 hosts each. Yancy Limited's 156.234.0.0/16 holds 203 ARTEX hosts.
- **The Cairn providers have mostly emptied.** No labelled host on Cgi Global Limited (AS56594), two Cairn hosts on Vultr, and only two ARTEX hosts on AlexHost.
- **Two named netblocks are empty**: 156.251.11.0/24 and 23.248.224.0/20 carry no labelled hosts.

Indicator lists from these reports are worth a sweep on the day they are published, not a standing blocklist. The provisioning networks are the exception: they are still useful weeks later.

## Out of scope: Hermes Agent and AI gateways

These counts were run for context and are not counts of attack frameworks.

- **Hermes Agent: 194 dashboards** (M1). Hermes Agent is a general-purpose assistant, which was ruled out of scope for the comparison table on 16 November. A looser title match finds 4,431 (M2), mostly other software.
- **Sub2API: 18,016 hosts** (U1). Legitimate relay software for model access. Context only.
- **New API: 24 hosts** that also carry the ARTEX label (N1). On those hosts a model gateway runs beside the ARTEX console.

## Re-run of the vendor-alignment tables, 17 November 2026

The two tables that compare vendor reporting with Censys (framework view and vendor view in the dashboard) were rebuilt on 17 November 2026. Not a new measurement of the 34 queries: the 135 IP addresses that reports name were looked up again (batches of up to 45, 02:15 to 02:20 UTC), the 16 network and netblock checks were repeated with the same queries as 16 November, and the host totals behind the framework table were re-run (12 queries). The overlap counts, query results and result cards stay at 16 November.

- The register (`comparison/corpus_hosting.json`) grew from 111 to 146 rows. Added: JPCERT/CC (23 addresses, none before), CrowdStrike VAPOR PANDA (3 BLOODALCHEMY C2 addresses), AhnLab ASEC (2), Censys (3), Huntress (3), Microsoft (3 VPN addresses). Named IPs went from 104 to 135, from 18 to 21 reports.
- Of the 135, 80 still answer in Censys (65 of 104 on 16 November), 22 carry a Censys threat label.
- `comparison/report_iocs.py` counts what every one of the 40 sources prints (IPs, netblocks, ASNs, defanged domains, hashes). `comparison/build_refresh.py` joins that with the register and the Censys lookups to write `report_alignment.json`, the "By report" view.
- Moves since 16 November: AS54600 (PEG San Jose) 497 to 616 hosts, ARTEX label 1,731 to 1,780 (the title query now gives 1,716, so label and title no longer match), PentAGI label 503 to 615, 144.172.64.99 and 161.8.161.140 no longer in Censys.
- Method: Censys Platform's own search and filter endpoints, called from a signed-in browser session. Scripts: `add_register_rows.py`, `report_iocs.py`, `build_refresh.py` (run from `artex/`). Raw lookups: `comparison/checks_2026-11-17.txt`.
