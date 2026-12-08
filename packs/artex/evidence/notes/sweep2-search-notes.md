# Candidate sweep 2: search notes

Sweep run 12 November 2026, three angles (wild, lineage, defend), to widen the corpus from ARTEX to AI attack frameworks in general. Candidates are C123 onwards in `../candidates.csv` (relevance `trend`); none are extracted. Figures in the candidate notes come from search and page reads, not from the quote-checked pipeline.

---

## Angle: wild

### Sweep 2 (wild): search notes, 12 Nov 2026

### Queries run (WebSearch, topic keywords only)
HexStrike AI exploited in the wild; CyberStrikeAI campaign exposed servers; Villager Cyberspike malicious use; PentAGI abused intrusion; Cairn in the wild (oritera); Sub2API / AI relay station / LLM gateway; NorForge Inside Cairn (plus norforge.* restricted); Amazon FortiGate CyberStrikeAI; Team Cymru relay servers (plus team-cymru.com restricted); SOCRadar CyberXero; UAT-10147 / SPECTRE; Gambit Strix Hermes Cairn; Talos UAT-10147 (blog.talosintelligence.com); OpenClaw threat actors; Strix threat actor; OpenAI threat report Codex; Grok agent hackers; Sysdig LLM agent intrusion; low-skilled attacker Claude Codex 14 companies; TrendAI CyberStrikeAI Japan; Wiz agentic 30 hours; Hermes agent abused; Hunt.io Hermes Thailand (plus hunt.io restricted, twice); Sysdig AI agent at the wheel (sysdig.com restricted); XBOW/Shannon/CAI abuse; multi-harness operator (extended); Anthropic threat report Nov 2026; Unit 42 Hermes DeepSeek (unit42 restricted); CSA Cairn note (CSA restricted); HexStrike 2026 IR; Chainalysis agentic; PentestGPT / claude-red; Villager 2026; exposed consoles counts; GTIG Hexstrike Strix Graphiti; GTIG Sept tracker (cloud.google.com restricted); Dragos Mexican water utility; OT agentic observed; PentAGI exposed consoles.

### Not found
- Strix: no standalone in-the-wild report. Appears only inside Gambit (held) and GTIG May 2026 (brief), plus CSA collations.
- Shannon, XBOW, CAI (Alias Robotics): nothing showing abuse. XBOW appears only in its own blog on GTG-1002.
- Grok agent workspaces: no documented intrusion campaign; only prompt-injection and PoC items (Adversa, wallet drain). Not a harness case.
- Codex as attack harness: only OALABS, CloudSEK, Unit 42 (limited use) and Acronis. No OpenAI report on Codex intrusion operators found (Feb 2026 report is scams and influence ops).
- PentAGI: in-the-wild only via SOCRadar CyberXero (fetch failed), CSA Crafty Falcon (via CERT-In, not seen), GTIG ARTEX & Friends (held). Unit 42 says it has no in-the-wild evidence. No exposed-console count for PentAGI alone; RST Cloud (held) gives 1,341 combined.
- Villager: only Straiker (Sept 2025) capability and download analysis; no documented intrusion in 2026 (a ThreatCluster stub entry only).
- HexStrike: Check Point is chatter only. GTIG May 2026 and Acronis BOSSAI are the real operational uses. No Mandiant, Sophos or Huntress primary on HexStrike.
- Sub2API tied to named intrusion operators: Team Cymru primary does not mention offensive frameworks; link comes via AhnLab (held). GTIG May 2026 names Claude-Relay-Service and CLI-Proxy-API under UNC5673. UCSB 428-relay study seen only through a secondary summary (besthub.dev, CSA); not logged.
- Wiz "30-hour login-hunting agent": not confirmed. Wiz Anatomy post (19 Oct) is the nearest; it states no overall duration. The Rise of Agentic Attacks (held) mentions about 21 and 24 hours of sustained cadence.
- CERT-In advisory text (Crafty Falcon): primary not seen.
- Gambit primary is held (C106); not re-fetched.
- Theori, Logpresso: not searched again.

### Fetch failures
- SOCRadar CyberXero blog: HTTP 403.
- GTIG "From Prompting to Autonomy": two fetches returned an API error from the summariser (no content). Figures taken from BleepingComputer's write-up, which was fetched.
- Cybersecurity Dive URL 833714 returned 404 (833739 worked).
- Straiker, Wiz Anatomy, Hunt.io, Talos, Team Cymru, NorForge, Unit 42, Acronis, CloudSEK, OALABS, Sysdig x3, AWS, Check Point, GTIG May and Feb: fetched OK.
- Not fetched (search only): SecurityWeek Cairn, Flare, DataDome.

### Cautions for ingest
- Hunt.io pages show a body date and a page-metadata date of 11 Nov 2026 (probable re-index). Use the body date, flag it.
- Cairn counts differ across outlets (1,200 sites, 1,100 projects, 100+ companies, 10% success, $5 per task versus about $50 per success); NorForge says its uncertainty is considerable. Quote NorForge directly.
- Team Cymru gateway counts: 9,456 plus 1,353 sums to 10,809, not 10,867 (the post does not explain the 58 gap).
- Hermes: dates run Thailand (mid-June to 13 July, published 23 July), Unit 42 (session 7 May, published 30 July), Gambit (July to September), BOSSAI (4 Nov). Hermes has the strongest multi-source in-the-wild record after ARTEX and Cairn.
- Measured agent-versus-human outcomes: Unit 42 Hermes (0 autonomous compromises of 460+ targets versus human-run successes) and Acronis (hallucinated CVEs) are the best failure evidence.
- Some URLs came from CSA notes that cite others; only URLs seen in results are listed.

---

## Angle: lineage

### Lineage sweep notes (12 Nov 2026)

31 rows in lineage.csv (14 high, 14 medium, 3 low). Topic-keyword queries only.

### Queries run (WebSearch)
Anthropic threat report 2026 agentic; OpenAI disrupting malicious uses 2026 (twice); GTIG AI threat tracker (x4 variants incl. Q3, PROMPTFLUX, Recon); Microsoft DDR 2026; HexStrike Citrix; Villager Cyberspike; PromptLock ESET (x2); GTG-1002; JadePuffer (x2); AISI range evals; CAISI evals; FortiGate AI mass compromise; Anthropic Aug 2025; JPCERT AI; ASD/ACSC AI; arXiv pentest agent benchmarks; DARPA AIxCC; ENISA (x2); NCSC UK; TrendAI CyberStrikeAI; Claude Mythos/Glasswing.

### Failed or partial fetches
- GTIG "From Prompting to Autonomy": two fetches failed with a model-side API error; content is from search snippets only.
- OpenAI disrupting-malicious-ai-uses: HTTP 403. Outpost24 JadePuffer: 403.
- ASD frontier-AI harness page and "When AI agents take unexpected actions": timeouts.
- Anthropic Nov 2025 PDF (C058): URL now redirects to www-cdn.anthropic.com/d7dd50dd1185f59be051b307150d877f2b82bd2c.pdf; not followed (already held).
- CISA AA26-281A: last 967 characters unread. Anthropic Sept 2026: only first 100,000 of 276,325 characters read.
- Check Point HexStrike: no explicit date on page.

### Not found
- A primary JPCERT/CC page (only the NIDS commentary by a JPCERT/CC staffer, and press).
- Any KISA, ENISA or ASD item naming a specific agentic framework. CISA AA26-281A text read does not mention AI agents.
- A TrendAI primary for CyberStrikeAI (44 agents, 19+ organisations, 16 in Japan); only press (eSecurityPlanet, Let's Data Science). C112 and C033 are held.
- An OpenAI report with a confirmed agentic offensive case; a June 2026 OpenAI edition.
- The Sysdig original on www.sysdig.com (only webflow mirror seen). The full MDDR 2026 PDF was not fetched, so the JadePuffer mention there is unconfirmed.
- A single side-by-side benchmark of named in-the-wild frameworks (ARTEX, CyberStrikeAI, HexStrike). Best comparisons are held (C007 GTIG, C038 CSA, C055) plus the Baselines paper.
- No source found for AI-assisted mass edge compromise beyond the AWS FortiGate case.

### Cautions
- Several "first" claims (Villager, PromptLock, JADEPUFFER) are the discoverer's own; Microsoft does not confirm AI use in the Storm-3168 activity.
- HexStrike Citrix speed claims are underground claims, unverified by Check Point.
- AISI May figures (Mythos 6 of 10 and 3 of 10) appear only in press.

### Draft timeline (confirmed sources only)
- 2025-07-23 Villager released on PyPI (about 10,030 downloads in two months): https://www.straiker.ai/blog/cyberspike-villager-cobalt-strike-ai-native-successor
- 2025-08-08 DARPA AIxCC final results (defensive benchmark): https://darpa.mil/news/2025/aixcc-results
- 2025-08-27 Anthropic reports GTG-2002 Claude Code extortion (17+ victims); ESET reports PromptLock: https://www.anthropic.com/news/detecting-countering-misuse-aug-2025 ; https://www.eset.com/blog/en/business-topics/threat-landscape/the-first-known-ai-written-ransomware/
- Late Aug / early Sep 2025 (date not confirmed) Check Point on HexStrike AI and Citrix flaws: https://blog.checkpoint.com/executive-insights/hexstrike-ai-when-llms-meet-zero-day-exploitation/amp/
- 2025-09-11 Straiker publishes Villager analysis (link above).
- Mid-Sep 2025 Anthropic detects GTG-1002; report Nov 2025 (held C058).
- 2025-11-06 GTIG: PROMPTSTEAL used live by APT28; PROMPTFLUX, PROMPTLOCK experimental: https://cloud.google.com/blog/topics/threat-intelligence/threat-actor-usage-of-ai-tools
- 2026-02-13 GTIG: APT31 trials HexStrike MCP via Gemini; Xanthorox integrates HexStrike: https://cloud.google.com/blog/topics/threat-intelligence/distillation-experimentation-integration-ai-adversarial-use
- 2026-02-19 ESET PromptSpy (Gemini-driven Android malware): https://www.welivesecurity.com/en/eset-research/promptspy-ushers-in-era-android-threats-using-genai/
- 2026-02-20 AWS: 600+ FortiGate devices, 55+ countries, 11 Jan to 18 Feb 2026, LLM-assisted: https://aws.amazon.com/blogs/security/ai-augmented-threat-actor-accesses-fortigate-devices-at-scale
- 2026-03-16 AISI range results (Opus 4.6 22 of 32 steps; ICS range near zero): https://aisi.gov.uk/blog/how-do-frontier-ai-agents-perform-in-multi-step-cyber-attack-scenarios
- 2026-05-12 GTIG: first AI-developed zero-day; HexStrike and Strix used by suspected PRC actor: https://cloud.google.com/blog/topics/threat-intelligence/ai-vulnerability-exploitation-initial-access
- 2026-07-01 Sysdig JADEPUFFER, self-described first agentic ransomware: https://webflow.sysdig.com/blog/jadepuffer-agentic-ransomware-for-automated-database-extortion
- 2026-08-19 CISA AA26-231A, AI-written S7 PLC tooling: https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-231a
- 2026-09 Anthropic Sept report: agent swarms and autonomous exploitation pipelines across actor types (period Dec 2025 to Aug 2026): https://anthropic.com/threat-intelligence-report-september-2026
- 2026-09-21 NCSC "One does not simply defend agentically": https://www.ncsc.gov.uk/blogs/one-does-not-simply-defend-agentically
- 2026-09-25 Microsoft Storm-3168 (early June Azure activity, AI use unconfirmed): https://microsoft.com/en-us/security/blog/2026/09/25/storm-3168-agentic-driven-cloud-attacks-using-compromised-service-principals
- 2026-10-08 CISA AA26-281A (automation plus hands-on, no AI mention in text read): https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-281a
- 2026-10-30 NIDS commentary on Japan mass attacks, citing JPCERT/CC 8 and 15 Oct outputs: https://www.nids.mod.go.jp/publication/commentary/commentary460.html
- 2026-11-03 NCSC Annual Review "age of autonomous attack": https://www.ncsc.gov.uk/collection/annual-review-2026/understanding-threat/autonomous-attack

---

## Angle: defend

### defend sweep notes (12 Nov 2026)

### Queries run (WebSearch; topic keywords only)
- honeypot observations AI agents attacking LLM agent honeypot study (extended)
- GreyNoise AI agent scanning autonomous pentest framework traffic observed
- LLM agent honeypot prompt injection defend against autonomous attacking agents arXiv
- LLMjacking stolen API keys offensive agents relay station Sub2API pricing
- Team Cymru Claude Relay Service sub2api 10,867 servers
- Gingerbread House honeypot LLM agent attacker arXiv compromises reduced
- Zenity Labs GreyNoise probing campaign AI deployments gateways proxies
- HexStrike AI exploitation detection hunting defenders agent-driven attacks 2026
- arXiv LLM-Based Penetration Testing in the Presence of Honeypots
- Shadow Server defense stops AI agent real attacks not its exploit
- NCSC ASD ACSC CISA guidance defending against AI agent attackers machine speed
- Nozomi Claroty agentic AI attacks OT ICS defenders advice
- AI hacking agent hallucinated success failure rate real intrusion
- cost per target token spend autonomous AI intrusion campaign economics
- underground forum AI pentest framework for sale / pentest as a service
- detecting LLM agent traffic timing analysis machine-speed intervals
- NorForge Cairn Strix exposed agent control panels Shodan Censys
- Bitsight MONST3R-AI; Google GTIG UNC6993 LLMjacking
- Hugging Face autonomous AI agent breach post-incident
- ENISA OR NIST OR JPCERT OR FS-ISAC AI-enabled attacks guidance
- SANS ICS agentic AI OT guidance
- Palisade LLM Agent Honeypot 2026 update; Thinkst/Tracebit canary AI agents
- JPCERT/CC AI agent attacks (Japanese); Bitforest WAF (Japanese)
- Zenity honeypot Strix / Codex / HexStrike
- Cybersecurity Dive/Axios underground AI tools; Unit 42 token jacking; Zenity guardrail asymmetry; red-team AI tools leak keys
- Sysdig 8 minutes; Five Eyes AI shift statement; outbound LLM API hunting; controls that stopped agents; Claroty Danfoss; Amazon FortiGate; agent tarpit / denial of wallet; relay pricing (Taobao)

### Dead ends and gaps
- "Gingerbread House" honeypot paper (secondary claim of 26/40 to 5/40 compromises, conflicting 20/40 to 0): no arXiv or primary found. Not listed. NOT CONFIRMED.
- Palisade honeypot: arXiv abstract says 8,130,731 attempts/8 potential agents; Dropzone (10 Nov) says 12.4M and 3 confirmed (TL;DR says 2); Palisade blog says 1.7M interactions. Counts conflict; the live dashboard (ai-honeypot.palisaderesearch.org) was seen in a result but not fetched.
- No GreyNoise observation of agent frameworks. The GreyNoise LLM post names no AI agents. Picus cites "GreyNoise saw hundreds of AI agents exploiting PaperCut" (secondary, no primary found).
- Zenity's HexStrike AI observation: only in secondary summaries (Dark Reading 403, ThreatCluster); not on the fetched Zenity page. Not confirmed.
- Zenity's own primary for the hijack campaign is the June 30 post; a separate Zenity Labs post may exist (not found).
- Bitsight primary report not found (only Help Net Security and aggregators). Bitsight blog evolution-of-ai-cybercrime-underground-forums seen in results, not fetched.
- NorForge 26 Oct follow-up (panel takeover, SSH keys planted in panels) only via secondary; primary not found.
- Claroty Team82 primary (Danfoss, 28 min / about $6) not found; only secondary.
- Bitforest/Scutum WAF Tech Blog primary not found; Uravation copy used.
- OpenAI July 21 statement on the Hugging Face breach: not found; claim comes via Zenity/Elastic. CSA says Hugging Face did not confirm the model; sources conflict.
- ENISA, NIST, FS-ISAC, KISA, ASD: no guidance on defending against attacker AI agents found. Only the Five Eyes statement (generic), the CISA/ASD agentic-AI adoption guidance (about securing your own agents) and JPCERT-AT-2026-0030. ASD "Opportunities for AI in cyber defence" PDFs seen, not fetched.
- Sub2API / relay price list: none. Only secondary discount claims (10% to 30% of official; Tom's Hardware, the-decoder, aiweekly), not listed as unverified.
- Quantified agent failure rates in real operations: only NorForge (about 10% success, about $5 per task), Gambit via CSA, Wiz/Irregular lab data, Sysdig hallucinated IDs and the Amazon FortiGate failure evidence. No source quantifies hallucinated success or agents overwriting each other.
- Controls that "held up": no source documents a control stopping or slowing an agent. HF and CSA say so explicitly; Amazon FortiGate (actor moved on from hardened targets) is the closest.
- OT: Booz Allen, Dragos and testimony already held. New: Nozomi blog (generic), SANS webcast (no content yet). No Claroty/Forescout/SANS agentic-specific paper found.

### Failed fetches
- darkreading.com attackers-hijack-exposed-ai-endpoints (403)
- cybernews Claroty $6 fridge (403)
- Axios 2026/10/06 (403)
- Trellix weaponized-ai blog (403)
- dbugs.ptsecurity.com SCORPION-AI (certificate error); SCORPION-AI listing (HexStrike integration, dated 2026-05-25 in URL) not listed
- arXiv 2609.08093, 2609.26555 and 2606.24496: PDFs fetched but text did not extract; abstracts/results unconfirmed
- Zenity Labs Jan 13 page showed no publisher name

### Not fetched (seen in results, not listed or listed as "no")
Check Point HexStrike AI (2025), Tom's Hardware relay pricing, Okta underground market, Bitsight blog, Thinkst June 2026 MCP token post, Tracebit canary blog, Kill-Chain Canaries arXiv 2603.28013, CSA LLMjacking note, ASD AI-in-defence PDFs, SecurityArsenal/Tenable vendor posts.

### Caveat
Many facts reached me through the fetch tool's summaries. Dates are as printed on the page or stated "not confirmed".
