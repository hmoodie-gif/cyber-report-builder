---
type: cti-source
source_kind: web-clipping
citekey: rstcloud2026aiharnesses
short_name: "RST Cloud: hunting AI harnesses (2026)"
title: "Tempo, not technique: hunting the AI harnesses behind today’s intrusions"
publisher: "RST Cloud"
authors: ["RST Labs"]
published: "2026-11-02"
report_type: "vendor research blog"
period_covered: "intrusion reporting from autumn 2026 (VAPOR PANDA from 17 October); internet scan snapshot as of 2 November 2026"
source: "https://www.rstcloud.com/hunting-ai-harnesses-cairn-artex-pentagi/"
clipped: "2026-11-06"
clipper_published: "2026-11-02"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["government (Cairn campaign relayed from VULONE)", "Microsoft cloud tenants (Storm-0940, relayed from Microsoft)", "not stated for VAPOR PANDA victims"]
regions: ["Vietnam, Taiwan, Indonesia, India (Cairn campaign victims)", "console hosting: United States, China, Hong Kong, Japan, Netherlands, Iran, Germany", "not stated for ARTEX victims"]
threat_actors: ["Storm-0940", "VAPOR PANDA", "AIA0009", "AIA0010", "unnamed China-linked, financially motivated Cairn operator (VULONE)"]
malware_tools: ["ARTEX", "ScopeWeaver (ARTEX fork)", "ARTEX PRO", "ARTEX v2 (Agent Security Workbench)", "AegisLoop", "Cairn", "VulnFlow IoT, Zero, WorkerAnt, cf作战平台 (Cairn derivatives)", "PentAGI", "BLOODALCHEMY", "Poseidon", "Cobalt Strike (comparison only)"]
vulnerabilities: []
protocols_technologies: ["Shodan", "Netlas", "Censys", "VirusTotal", "HTTP Basic auth (realm ARTEX)", "Next.js behind nginx", "Python/uvicorn", "Microsoft Graph", "Microsoft Entra sign-ins", "ConnectWise", "Spring Batch", "MySQL", "webhook.site", "CodeBuddy credits", "LLM API keys", "EDR"]
tags: ["clippings", "internet-exposure", "artex", "cairn", "pentagi", "scan-counts", "primary-research", "infrastructure", "hosting", "asn", "attribution", "storm-0940", "vapor-panda", "relayed-reporting", "cloud-identity", "autonomy", "human-in-the-loop", "tempo", "tool-architecture", "forks", "takedown", "dual-use", "tool-lineage", "detection", "hunting", "tradecraft", "behavioural-indicators", "reputation", "virustotal"]
key_findings: 7
quotes_verified: "40/40 quotes in this brief matched verbatim at the cited location (2026-11-06)"
status: draft
brief_created: 2026-11-06
---
# Agent brief: Tempo, not technique: hunting the AI harnesses behind today’s intrusions

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [rstcloud2026aiharnesses, §N] or "rstcloud2026aiharnesses.md, §N", and give the URL (https://www.rstcloud.com/hunting-ai-harnesses-cairn-artex-pentagi/) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** RST Cloud · **Author:** RST Labs · **Published:** 2026-11-02 · **Clipped:** 2026-11-06 · **Type:** vendor research blog · **URL:** https://www.rstcloud.com/hunting-ai-harnesses-cairn-artex-pentagi/

## One-line takeaway

RST Cloud counted 1,341 internet-exposed consoles for the Cairn, ARTEX and PentAGI AI pentest harnesses on 2 November 2026 (834 of them ARTEX) and argues defenders should hunt harness behaviour and forks, not titles or exploits.

## Summary

Bottom line: AI attack harnesses are easy to find on the internet, and ARTEX is by far the most exposed. On 2 November 2026 RST Cloud passively counted 1,341 unique IPs running Cairn, ARTEX or PentAGI consoles across Shodan and Netlas, including 834 ARTEX hosts. About 300 ARTEX consoles sit in one network (AS54600), 55% are hosted in the US, about 35% run only on non-default ports and 96 answer only with an HTTP Basic auth challenge. RST stresses that every count is a lower bound, that hosting country is not operator location, and that an exposed console is not proof of malicious use or attribution. The post relays other vendors' reporting on who uses the tools: Microsoft's Storm-0940 and CrowdStrike's VAPOR PANDA with ARTEX, Google's observations of ARTEX bursts and probe markers, and Cairn intrusions reported by ReliaQuest, VULONE and NorForge. It compares the harnesses to Cobalt Strike: dual-use, forked widely, and not stopped by the ARTEX author hiding the repository in October. Its hunting advice is to weight behaviour (machine cadence, self-correcting payloads, fixed-size exfiltration, webhook callbacks) over static markers, and notes VirusTotal scores track hosting rather than the tool.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. On 2 November 2026 RST Cloud counted more than 1,300 internet-exposed consoles (1,341 unique IPs) for Cairn, ARTEX and PentAGI, verified and deduplicated across Shodan and Netlas; ARTEX accounts for 834 of them.

- **Evidence status:** Supported · **Sections:** §2, §11, §13 · **Section:** Exposed consoles, 2 November 2026
- **Detail:** Verified hosts were Cairn 56, ARTEX 834 and PentAGI 459. Censys alone showed nearly 1,800 more tagged hosts that RST could not deduplicate and left out, and RST says every figure is a lower bound.
- **Source's confidence language:** not stated
- **Supporting:**
  - "On 2 November 2026 we counted more than 1,300 internet-exposed consoles for these three harnesses, verified and deduplicated across Shodan and Netlas." (§2) — headline count and the two scan sources used
  - "ARTEX 834 754 28 52 PentAGI 459 242 59 158 Total (unique IPs) 1,341" (§11) — per-harness verified counts and unique-IP total
  - "A host is counted only if a family-specific query found it, or if a title/port match also had a family marker in its stored body, favicon or certificate." (§15) — counting rule requires a family-specific marker
- **Contradicting / qualifying:**
  - "No scanner sees everything. For the same ARTEX title, Netlas found 37 hosts, Shodan 708 and Censys 1,223. Each figure here is a lower bound." (§13) — counts are minimums; scanners disagree widely
  - "For comparison, Censys alone shows 1,261 hosts tagged with ARTEX software, 506 PentAGI consoles and 30 Cairn consoles (2 Nov 2026), nearly 1,800 in all. We could not deduplicate these against our data, so they are not included in the totals." (§11) — a larger Censys population sits outside the headline total
  - "Many will belong to testers. Some don’t, and from the outside the consoles look the same." (§2) — exposed consoles are not all malicious
- **Tags:** internet-exposure, artex, cairn, pentagi, scan-counts, primary-research

### F2. ARTEX console hosting is concentrated: roughly 300 ARTEX consoles, more than a third of the total, sit in a single network (AS54600), and 55% of ARTEX consoles are hosted in the US.

- **Evidence status:** Supported · **Sections:** §12, §13 · **Section:** Where they run
- **Detail:** ARTEX top hosting countries were US 55%, CN 14%, HK 9% and JP 6%; about 35% run only on non-default ports and 96 hosts expose only an HTTP Basic auth challenge with realm ARTEX. RST reads the AS54600 concentration as pointing to a reseller or VPS provider, not Cogent itself, and warns hosting country is not operator location.
- **Source's confidence language:** "the concentration points to a reseller or VPS provider rather than Cogent itself"
- **Supporting:**
  - "Roughly 300 ARTEX consoles, more than a third of the total, sit in a single network (AS54600), and about 90 PentAGI consoles sit in another (AS398823)." (§12) — network concentration of ARTEX consoles
  - "Both blocks are registered to Cogent in WHOIS, but neither is announced by Cogent’s own network, so the concentration points to a reseller or VPS provider rather than Cogent itself." (§12) — RST's reading of who actually hosts the block
  - "96 ARTEX hosts answer only with an HTTP Basic auth challenge (realm “ARTEX”), so a title or body search never sees them." (§13) — title-less ARTEX hosts found only via auth header
- **Contradicting / qualifying:**
  - "Country is where the server is hosted, not where the operator sits. The US leads because that’s where the cloud capacity is." (§12) — hosting geography says nothing about operator location
  - "An exposed console is not proof of malicious use, and tool presence is not attribution." (§15) — exposure data cannot group or attribute operators
- **Tags:** artex, infrastructure, hosting, asn, primary-research

### F3. Relaying other vendors, the post names two actors using ARTEX: Microsoft's Storm-0940 after a ConnectWise supply-chain compromise, and CrowdStrike's VAPOR PANDA against more than 200 organisations from 17 October.

- **Evidence status:** Partially supported · **Sections:** §2, §5 · **Section:** How they are used
- **Detail:** Storm-0940 used ARTEX for sign-in attempts at more than 2,250 tenants and Microsoft Graph reconnaissance, reaching privileged cloud access within three hours in several intrusions; VAPOR PANDA sought hosts without EDR and deployed BLOODALCHEMY. Google's team separately described ARTEX bursts, probe markers and ScopeWeaver and "ARTEX PRO" variants without naming an actor in this post. The post does not link Storm-0940 and VAPOR PANDA to each other.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Microsoft links Storm-0940 to ARTEX after a ConnectWise supply-chain compromise. ARTEX drove sign-in attempts at more than 2,250 tenants and Microsoft Graph reconnaissance, and in several intrusions reached privileged cloud access within three hours of initial targeting." (§5) — Storm-0940 ARTEX use, scale and tempo (relayed from Microsoft)
  - "CrowdStrike reports VAPOR PANDA using ARTEX against more than 200 organisations, with operator instructions marked by 【人类指令】 (“human instruction”) tags." (§5) — VAPOR PANDA ARTEX use and scale (relayed from CrowdStrike)
  - "The actor looked specifically for hosts without an EDR agent, and deployed BLOODALCHEMY afterwards" (§5) — distinctive VAPOR PANDA targeting and follow-on malware
- **Contradicting / qualifying:**
  - "A separate password-spraying campaign against eight organisations produced no successful sign-ins" (§5) — not all Storm-0940-related activity succeeded
  - "Public reporting is weighted towards China-nexus actors, but they are the most visible users, not the only ones." (§4) — named actors are a visibility-biased sample of users
- **Tags:** artex, attribution, storm-0940, vapor-panda, relayed-reporting, cloud-identity

### F4. RST describes all three harnesses as planning, running tools, reading output and choosing the next step without a human in the loop, with the operator setting the target and rules.

- **Evidence status:** Partially supported · **Sections:** §2, §3, §5 · **Section:** What the harnesses are
- **Detail:** RST frames the threat as tempo rather than new exploits: none of the cited campaigns needed a new exploit. CrowdStrike's reported 【人类指令】 ("human instruction") tags show operators still inject instructions into ARTEX runs, so the source itself shows some human direction.
- **Source's confidence language:** not stated
- **Supporting:**
  - "All three plan, run tools, read the output and decide the next step without a human in the loop. The operator sets the target and the rules; the harness supplies the tempo." (§3) — RST's description of harness autonomy
  - "None of these campaigns needed a new exploit. They needed an orchestrator that could take a goal, split it into tasks, hand them to LLM agents, and keep going around the clock." (§2) — tempo, not novel capability, is the threat
  - "Machine cadence. Commands or requests arriving seconds apart, around the clock, with no human pauses. ARTEX bursts land 2 to 25 seconds apart" (§8) — observable timing consistent with automation
- **Contradicting / qualifying:**
  - "CrowdStrike reports VAPOR PANDA using ARTEX against more than 200 organisations, with operator instructions marked by 【人类指令】 (“human instruction”) tags." (§5) — human instructions are injected into ARTEX runs
- **Tags:** autonomy, human-in-the-loop, artex, tempo, tool-architecture

### F5. ARTEX's author hid the original repository in October 2026 after reports of abuse, but mirrors and forks (including ScopeWeaver, an English translation, ARTEX v2, Korean builds and AegisLoop) keep it available and harder to find by name.

- **Evidence status:** Supported · **Sections:** §3, §4, §5, §13 · **Section:** The Cobalt Strike pattern
- **Detail:** RST compares the harnesses to Cobalt Strike: built for red teams, dual-use by default, and widely forked. One English-translation fork adds a browser extension that captures the operator's authenticated sessions so agents can reuse a login after one MFA prompt. The upstream is AGPL-licensed and runs on Next.js behind nginx on default port 8787.
- **Source's confidence language:** not stated
- **Supporting:**
  - "ARTEX’s author hid the original repository in October after reports of abuse" (§4) — the takedown event and its trigger
  - "That changed who maintains ARTEX, not who can run it. Renamed mirrors don’t show up in name searches, just as rebranded consoles don’t show up in title searches." (§4) — takedown did not stop availability
  - "...fork adds a browser extension that captures the operator’s authenticated sessions, so agents can reuse a login after one MFA prompt." (§4) — forks add capability, not just translation
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** artex, forks, takedown, dual-use, tool-lineage

### F6. RST advises weighting behavioural telemetry over static markers, because behaviour survives changes of model, prompt and branding while markers like ArtexProbe are easy for a fork to remove.

- **Evidence status:** Partially supported · **Sections:** §5, §8, §16 · **Section:** Victim telemetry
- **Detail:** ARTEX-specific markers include artex-probe-* files, ArtexProbe accounts, artx/artex strings in command lines and paths, and rotating webhook.site callbacks (GTIG counted 491). Behavioural signs include 2 to 25 second bursts, self-correcting payloads, machine-formatted output, fixed-size exfiltration chunks and, in cloud, sign-ins followed within minutes by Graph enumeration.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Static markers are the easiest to hunt and the easiest for a fork to remove. Behaviour survives changes of model, prompt and branding, so weight it more heavily." (§8) — core hunting principle
  - "Google’s threat intelligence team saw ARTEX activity arrive in bursts 2 to 25 seconds apart, ArtexProbe markers, MySQL log poisoning and 491 webhook.site callback URLs." (§5) — ARTEX tradecraft observed by GTIG (relayed)
  - "Hunt the harness, not the exploit. Burst timing, probe markers, webhook callbacks and fixed-size exfiltration chunks survive changes of model and prompt." (§16) — restates the behavioural focus as a takeaway
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** detection, hunting, artex, tradecraft, behavioural-indicators

### F7. VirusTotal scores did not separate hunted (renamed, forked or multi-harness) consoles from stock ones; the detection count tracks hosting more than the tool.

- **Evidence status:** Supported · **Sections:** §14.1, §14.2 · **Section:** Reputation of what we found
- **Detail:** Scores ranged up to 8/92 for hunted hosts and up to 15/92 for stock consoles, while live confirmed consoles, including a running Cairn fork, sat at 0/92. RST says a VirusTotal zero means unreported, not safe.
- **Source's confidence language:** not stated
- **Supporting:**
  - "The detection count tracks the hosting more than the tool: the highest scores here are on abused or shared VPS ranges that would score high whatever they ran, and a console on a clean provider scores zero even when it is live and findable." (§14.2) — reputation reflects hosting, not tool
  - "A VirusTotal zero does not mean safe; it means unreported." (§14.2) — zero detections is not a clean bill
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** reputation, virustotal, infrastructure, primary-research

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Exposed ARTEX consoles (verified, unique IPs) | 834 | §11 | "ARTEX 834 754 28 52 PentAGI 459 242 59 158 Total (unique IPs) 1,341" |
| ARTEX consoles in one network | roughly 300 (AS54600) | §12 | "Roughly 300 ARTEX consoles, more than a third of the total, sit in a single network (AS54600), and about 90 PentAGI consoles sit in another (AS398823)." |
| ARTEX hosts visible only via Basic auth header | 96 | §13 | "96 ARTEX hosts answer only with an HTTP Basic auth challenge (realm “ARTEX”), so a title or body search never sees them." |
| Hosts on non-default ports only | about 35% ARTEX, 31% PentAGI | §13 | "About 35% of ARTEX and 31% of PentAGI hosts run only on non-default ports, and PentAGI has large clusters on 8666 and 8765." |
| Storm-0940 ARTEX sign-in attempts | more than 2,250 tenants | §2 | "Microsoft reported that Storm-0940 used ARTEX to attempt sign-ins to more than 2,250 tenants following the ConnectWise compromise." |
| VAPOR PANDA ARTEX targeting | more than 200 organisations from 17 October | §2 | "CrowdStrike tracked VAPOR PANDA, also running ARTEX, across more than 200 organisations from 17 October" |
| Cairn operator token use | roughly 36.7 billion tokens, 66 projects, four countries | §2 | "One Cairn operator studied by VULONE burned through roughly 36.7 billion tokens running 66 projects against government targets in four countries" |
| Censys tagged hosts (not in totals) | 1,261 ARTEX, 506 PentAGI, 30 Cairn | §11 | "For comparison, Censys alone shows 1,261 hosts tagged with ARTEX software, 506 PentAGI consoles and 30 Cairn consoles (2 Nov 2026), nearly 1,800 in all." |

## Entities and where they appear

- **Threat actors:** Storm-0940 — §2, §5; VAPOR PANDA — §2, §5; AIA0009 — §5; AIA0010 — §5; unnamed China-linked, financially motivated Cairn operator (VULONE) — §2, §5
- **Malware and tools:** ARTEX — §2, §3, §4, §5, §7.1, §7.2, §8, §11, §12, §13, §14.1; ScopeWeaver (ARTEX fork) — §3, §4, §5, §7.2, §13, §14.1; ARTEX PRO — §5; ARTEX v2 (Agent Security Workbench) — §3, §7.1, §7.2, §13, §14.1; AegisLoop — §3, §13; Cairn — §2, §3, §5, §7.1, §7.2, §9, §11, §12, §13, §14.1; VulnFlow IoT, Zero, WorkerAnt, cf作战平台 (Cairn derivatives) — §3, §7.1, §7.2, §13, §14.1; PentAGI — §2, §3, §7.1, §11, §12, §13, §14.1; BLOODALCHEMY — §5; Poseidon — §5; Cobalt Strike (comparison only) — §4
- **Protocols and technologies:** Shodan, Netlas, Censys, VirusTotal, HTTP Basic auth (realm ARTEX), Next.js behind nginx, Python/uvicorn, Microsoft Graph, Microsoft Entra sign-ins, ConnectWise, Spring Batch, MySQL, webhook.site, CodeBuddy credits, LLM API keys, EDR
- **Sectors:** government (Cairn campaign relayed from VULONE), Microsoft cloud tenants (Storm-0940, relayed from Microsoft), not stated for VAPOR PANDA victims
- **Regions:** Vietnam, Taiwan, Indonesia, India (Cairn campaign victims), console hosting: United States, China, Hong Kong, Japan, Netherlands, Iran, Germany, not stated for ARTEX victims

## Section map

| Section | Heading |
|---|---|
| 1 | Tempo, not technique: hunting the AI harnesses behind today’s intrusions |
| 2 | The speed problem |
| 3 | What the harnesses are |
| 4 | The Cobalt Strike pattern |
| 5 | How they are used |
| 6 | Hunting guide |
| 7.1-7.2 | Internet exposure |
| 8 | Victim telemetry |
| 9 | Harnesses hijacked |
| 10 | What the internet shows |
| 11 | Exposed consoles, 2 November 2026 |
| 12 | Where they run |
| 13 | What the numbers say |
| 14.1-14.2 | Reputation of what we found |
| 15 | Methodology |
| 16 | Defensive takeaways |

## Limitations stated by the source

- "An exposed console is not proof of malicious use, and tool presence is not attribution." (§15)
- "No scanner sees everything. For the same ARTEX title, Netlas found 37 hosts, Shodan 708 and Censys 1,223. Each figure here is a lower bound." (§13)
- "We did not set out to find them all, and the examples below are a sample, not a census" (§13)
- "Data was collected passively from Shodan, Netlas and Censys. No console was accessed." (§15)
- "The durable fingerprints are in the page code, and we are deliberately not publishing them." (§7.1)

## Quotes worth keeping

- "The intrusions making headlines this autumn are not clever. They are fast." (§2)
- "Public reporting is weighted towards China-nexus actors, but they are the most visible users, not the only ones." (§4)
- "GTIG also names ScopeWeaver and an “ARTEX PRO” variant" (§5)
- "NorForge documents two clusters, AIA0009 and AIA0010, hijacking exposed Cairn panels to steal API keys and SSH keys and to deploy Poseidon" (§5)
- "Plan for tempo. Hours, not weeks, from first touch to privileged access. Automate containment for password-spray and Graph-recon patterns." (§16)
- "Forks are a bigger blind spot than renaming." (§7.2)

## Analyst notes (Claude's judgement, not the source's)

My judgement: the internet-scan counts, hosting analysis, fork discovery and VirusTotal comparison (sections 7, 11-15) are RST's primary research; everything about who used ARTEX (Microsoft's Storm-0940, CrowdStrike's VAPOR PANDA, GTIG's ARTEX observations) and about Cairn intrusions (ReliaQuest, VULONE, NorForge clusters AIA0009 and AIA0010) is relayed from other vendors, and the clipping drops the reference list that identifies them. The post does not say whether Storm-0940 and VAPOR PANDA overlap, so it adds no grouping evidence of its own; exposure counts cannot separate testers from criminal or state operators, as RST itself says. RST has a commercial interest (it sells the fork-aware tracking via its threat feed and withholds the durable fingerprints), which limits independent reproduction. The post never mentions Claude Code or which LLMs ARTEX operators used.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1 | Tempo, not technique: hunting the AI harnesses behind today’s intrusions -->

# Tempo, not technique: hunting the AI harnesses behind today’s intrusions

Nov 2, 2026

*RST Labs · data as of 2 November 2026*

<!-- section: 2 | The speed problem -->

## The speed problem

The intrusions making headlines this autumn are not clever. They are fast.

Microsoft reported that Storm-0940 used ARTEX to attempt sign-ins to more than 2,250 tenants following the ConnectWise compromise. In multiple ARTEX-driven attacks, the actor gained privileged cloud access within three hours of initial targeting. Separately, Microsoft observed a password-spraying campaign targeting 327 accounts across eight organizations, but found no successful sign-ins <sup>[\[1\]](#ref-1)</sup>. CrowdStrike tracked VAPOR PANDA, also running ARTEX, across more than 200 organisations from 17 October <sup>[\[2\]](#ref-2)</sup>. One Cairn operator studied by VULONE burned through roughly 36.7 billion tokens running 66 projects against government targets in four countries <sup>[\[3\]](#ref-3)</sup>.

None of these campaigns needed a new exploit. They needed an orchestrator that could take a goal, split it into tasks, hand them to LLM agents, and keep going around the clock. Three open-source projects now do exactly that: **Cairn**, **ARTEX** and **PentAGI**.

They are also easy to find. On 2 November 2026 we counted **more than 1,300 internet-exposed consoles** for these three harnesses, verified and deduplicated across Shodan and Netlas. Many will belong to testers. Some don’t, and from the outside the consoles look the same.

<!-- section: 3 | What the harnesses are -->

## What the harnesses are

|  | Cairn | ARTEX | PentAGI | 
|---|---|---|---|
| Upstream | oritera/Cairn <sup>[\[8\]](#ref-8)</sup> | Autumn-27/ARTEX (hidden Oct 2026) | VXControl | 
| Stack | Python, uvicorn, Alpine.js | Next.js behind nginx | React SPA, self-signed TLS | 
| Default port | 8000 | 8787 | 8443 | 
| Auth by default | None | HTTP Basic (realm “ARTEX”) on some hosts | Login page, default credentials | 
| Licence / model | Open source | AGPL, forks | Open source + commercial | 
| Notable derivatives | VulnFlow IoT, “Zero”, WorkerAnt | ScopeWeaver, BaaRai ARTEX, ARTEX v2, Korean build, AegisLoop | Renamed builds (“AI Pentest”, “Specter”) | 

All three plan, run tools, read the output and decide the next step without a human in the loop. The operator sets the target and the rules; the harness supplies the tempo.

A login page is not the same as being safe to expose. Many ARTEX hosts answer with an HTTP Basic auth challenge (realm “ARTEX”), and PentAGI presents a sign-in screen with default credentials to change on first use; Cairn ships with none. But our scans read every console’s title, body, certificate and favicon without authenticating, so the consoles counted here are reachable on the public internet regardless, and an unprotected or default-credentialed panel is exactly what NorForge saw hijacked <sup>[\[6\]](#ref-6)</sup>.

<!-- section: 4 | The Cobalt Strike pattern -->

## The Cobalt Strike pattern

We have seen this before. Cobalt Strike was built for red teams, and it became the most common post-exploitation framework in criminal and state intrusions. The AI harnesses are following the same path, faster.

- **Dual use is the default.** Red teams, CTF players, researchers, criminal crews and state actors all run the same code. Public reporting is weighted towards China-nexus actors, but they are the most visible users, not the only ones.
- **Forks multiply.** ARTEX has a backup mirror (mhtsec), a mirror of the mirror under a generic name (kutukam/autonomous-pentest-agent), an English/Korean fork (cskwork/scopeweaver, around 770 stars and 660 forks) <sup>[\[9\]](#ref-9)</sup> and an English translation (BaaRai/ARTEX, around 320 stars and 170 forks) <sup>[\[10\]](#ref-10)</sup>. The BaaRai fork adds a browser extension that captures the operator’s authenticated sessions, so agents can reuse a login after one MFA prompt.
- **Takedowns don’t stick.** ARTEX’s author hid the original repository in October after reports of abuse <sup>[\[4\]](#ref-4)</sup>. That changed who maintains ARTEX, not who can run it. Renamed mirrors don’t show up in name searches, just as rebranded consoles don’t show up in title searches.

<!-- section: 5 | How they are used -->

## How they are used

**Cairn: one endpoint to full takeover.** ReliaQuest followed a Cairn-driven intrusion from a single exposed Spring Batch endpoint to server takeover, with data leaving in 1,800-byte chunks. The attacker’s own Cairn panel was live on the attack-origin IP <sup>[\[5\]](#ref-5)</sup>.

**Cairn: a credit-farmed government campaign.** VULONE describes a China-linked, financially motivated operator running 66 Cairn projects against government networks in Vietnam, Taiwan, Indonesia and India. A rule in the operator’s prompts forced ASCII-only payloads, and the LLM bill was paid by farming CodeBuddy credits <sup>[\[3\]](#ref-3)</sup>.

**ARTEX: bursts, probes and poisoned logs.** Google’s threat intelligence team saw ARTEX activity arrive in bursts 2 to 25 seconds apart, `ArtexProbe` markers, MySQL log poisoning and 491 webhook.site callback URLs. GTIG also names ScopeWeaver and an “ARTEX PRO” variant <sup>[\[4\]](#ref-4)</sup>.

**ARTEX: VAPOR PANDA.** CrowdStrike reports VAPOR PANDA using ARTEX against more than 200 organisations, with operator instructions marked by 【人类指令】 (“human instruction”) tags. The actor looked specifically for hosts without an EDR agent, and deployed BLOODALCHEMY afterwards <sup>[\[2\]](#ref-2)</sup>.

**ARTEX: Storm-0940.** Microsoft links Storm-0940 to ARTEX after a ConnectWise supply-chain compromise. ARTEX drove sign-in attempts at more than 2,250 tenants and Microsoft Graph reconnaissance, and in several intrusions reached privileged cloud access within three hours of initial targeting. A separate password-spraying campaign against eight organisations produced no successful sign-ins [\[1\]](#ref-1)<sup>[\[7\]](#ref-7)</sup>.

**The hunters get hunted.** NorForge documents two clusters, AIA0009 and AIA0010, hijacking exposed Cairn panels to steal API keys and SSH keys and to deploy Poseidon <sup>[\[6\]](#ref-6)</sup>. An open harness console is a target in its own right.

<!-- section: 6 | Hunting guide -->

## Hunting guide

<!-- section: 7.1 | Internet exposure -->

### Internet exposure

Every harness can be found by more than one feature. The strength of each, weakest to strongest:

**title → port → favicon → certificate → body/template code**

The default fingerprints below are easy to change, so publishing them costs nothing; operators who care about being found have already changed them. They are a starting point for defenders who have not begun looking.

| Harness | Starting-point fingerprint | Notes | 
|---|---|---|
| Cairn | Shodan `product:"Cairn"`; title `Cairn` with `server: uvicorn` | Title alone is noisy, see below | 
| ARTEX | Title `ARTEX — 自主渗透测试控制台` | The em dash (U+2014) matters | 
| ARTEX | HTTP Basic auth realm `ARTEX` (`WWW-Authenticate` header) | Title-independent; present where the console is behind Basic auth | 
| ARTEX | Titles `ARTEX: Autonomous Penetration Testing Console`, `Agent Security Workbench` | English build, v2 | 
| PentAGI | Cert issuer CN `PentAGI CA` | Default self-signed cert | 
| PentAGI | Favicon: Shodan `http.favicon.hash:-1596753120`, Netlas SHA-256 `2a620e3c5f7b49dfc6f5278352607f7931f8c38ef9d4689908af65538dd95366` | Shodan uses MurmurHash3, Netlas SHA-256 | 
| All | Default ports: Cairn 8000, ARTEX 8787, PentAGI 8443 | Roughly a third of consoles run elsewhere | 

The durable fingerprints are in the page code, and we are deliberately not publishing them. They are functions from each harness’s data model and distinctive UI elements that forks inherit even after renaming the app, and they are what found VulnFlow IoT, Zero and ScopeWeaver. Printing the exact strings would tell fork authors precisely what to change. **RST Cloud tracks exposed Cairn, ARTEX and PentAGI consoles, including renamed builds and forks, and delivers them to customers as part of the [RST Threat Feed](https://www.rstcloud.com/rst-threat-feed/).**

Three lessons from building these:

1. **Titles alone are noise.** `title:"Cairn"` returned 407 hosts; only 56 were Cairn. The rest were holiday cottages, a trekking firm, a fit-out company and an unrelated app on Amazon S3.
2. **OR independent features for recall, then AND a family-specific marker for precision, then deduplicate by IP.**
3. **Generic framework strings are filters, not fingerprints.** Class names and internals from Next.js, Vite or Tailwind appear in thousands of unrelated apps. Use them only to narrow results that a harness-specific feature has already found.

<!-- section: 7.2 | Internet exposure (part 2) -->

How each kind of variation is caught:

| Variation | What catches it | 
|---|---|
| Default install | Title or product search | 
| Renamed title | Body or template strings | 
| Rebranded fork (VulnFlow, ScopeWeaver, ARTEX v2) | Framework code shared by derivatives | 
| Non-standard port | Full-port targeted scans | 
| Own certificate | Title/favicon union | 

Forks are a bigger blind spot than renaming. Searching on Cairn’s template code surfaced consoles titled VulnFlow IoT, WorkerAnt, Zero and cf作战平台, none of which a title search for “Cairn” would return. Some, like VulnFlow IoT, are separate products built on Cairn rather than disguised copies of it.

<!-- section: 8 | Victim telemetry -->

### Victim telemetry

Static markers are the easiest to hunt and the easiest for a fork to remove. Behaviour survives changes of model, prompt and branding, so weight it more heavily.

- Files named `artex-probe-*`, and accounts named `ArtexProbe`.
- `artx` or `artex` in command lines, cloud role names and working directories (for example `C:\ProgramData\artx5v\`).
- Callbacks to rotating webhook.site URLs; GTIG counted 491.

**Behavioural patterns**

- **Machine cadence.** Commands or requests arriving seconds apart, around the clock, with no human pauses. ARTEX bursts land 2 to 25 seconds apart <sup>[\[4\]](#ref-4)</sup>.
- **Self-correcting payloads.** A sequence of near-identical commands where each one fixes the previous error. Humans rarely retry this fast or this tidily.
- **Machine-formatted output.** Scripts that print pipe-delimited results, explicit exit codes or banners, and throwaway code with comments explaining its own reasoning.
- **Fixed-size exfiltration.** Output leaving in uniform chunks (about 1,800 bytes in the ReliaQuest case), often through sequentially named jobs or files with offsets <sup>[\[5\]](#ref-5)</sup>.
- **ASCII-only payloads** with no language artefacts <sup>[\[3\]](#ref-3)</sup>.

**Cloud and identity** [\[1\]](#ref-1)

- A new sign-in followed within minutes by Microsoft Graph enumeration, and bursts of failed sign-ins across many accounts (spraying), even when none succeed.
- `python-requests` or `Python-urllib` user agents in Graph and sign-in logs.
- A service principal signing in, then assigning itself a role.
- Bursts of permission dry-runs and deployment validation calls with no deployment following.

**Targeting**

- Hosts without an EDR agent picked first <sup>[\[2\]](#ref-2)</sup>.

<!-- section: 9 | Harnesses hijacked -->

### Harnesses hijacked

Cairn ships with no authentication. NorForge shows what happens next: other actors take over the panel, steal the operator’s LLM API keys and SSH keys, and turn the infrastructure against its owner <sup>[\[6\]](#ref-6)</sup>. If you run these tools for legitimate testing, put them behind a VPN or authenticating proxy, and never expose the console port.

<!-- section: 10 | What the internet shows -->

## What the internet shows

<!-- section: 11 | Exposed consoles, 2 November 2026 -->

### Exposed consoles, 2 November 2026

| Harness | Verified hosts | Shodan only | Netlas only | Both | 
|---|---|---|---|---|
| Cairn | **56** | 25 | 16 | 15 | 
| ARTEX | **834** | 754 | 28 | 52 | 
| PentAGI | **459** | 242 | 59 | 158 | 
| **Total (unique IPs)** | **1,341** |  |  |  | 

For comparison, Censys alone shows 1,261 hosts tagged with ARTEX software, 506 PentAGI consoles and 30 Cairn consoles (2 Nov 2026), nearly 1,800 in all. We could not deduplicate these against our data, so they are not included in the totals.

<!-- section: 12 | Where they run -->

### Where they run

|  | Top hosting countries | Default port share | 
|---|---|---|
| Cairn | US 21%, CN 14%, NL 12%, IR 7% | 95% on 8000 | 
| ARTEX | US 55%, CN 14%, HK 9%, JP 6% | 65% on 8787 | 
| PentAGI | US 43%, HK 11%, CN 11%, DE 7% | 69% on 8443 | 

Hosting is concentrated. Roughly 300 ARTEX consoles, more than a third of the total, sit in a single network (AS54600), and about 90 PentAGI consoles sit in another (AS398823). Both blocks are registered to Cogent in WHOIS, but neither is announced by Cogent’s own network, so the concentration points to a reseller or VPS provider rather than Cogent itself.

Country is where the server is hosted, not where the operator sits. The US leads because that’s where the cloud capacity is.

<!-- section: 13 | What the numbers say -->

### What the numbers say

- **No scanner sees everything.** For the same ARTEX title, Netlas found 37 hosts, Shodan 708 and Censys 1,223. Each figure here is a lower bound.
- **Some consoles show no title at all.** 96 ARTEX hosts answer only with an HTTP Basic auth challenge (realm “ARTEX”), so a title or body search never sees them. The authentication header was the only evidence, and it added more than a tenth to the ARTEX count.
- **Combining sources matters most for small populations.** Shodan found 40 Cairn hosts and Netlas 31, but only 15 were seen by both: merged, the count is 56.
- **Non-default ports are common.** About 35% of ARTEX and 31% of PentAGI hosts run only on non-default ports, and PentAGI has large clusters on 8666 and 8765.
- **Titles are not enough.** For every harness we found consoles that a default-title search misses. We did not set out to find them all, and the examples below are a sample, not a census:

| Harness | Examples found under other titles | 
|---|---|
| Cairn | VulnFlow IoT, WorkerAnt, Zero, cf作战平台, “Cairn · 事实图谱协同探索”, “Cairn（中文界面）” | 
| ARTEX | Korean builds (“ARTEX: 자율 침투 테스트 콘솔”), “AegisLoop — 攻防安全运营”, “ARTEX v2 · Agent Security Workbench”, “ScopeWeaver — Autonomous Penetration Testing Console”, a lower-case “artex — 自主渗透测试控制台” | 
| PentAGI | “AI Pentest”, “Specter”, “xhackai”, “PentestAI”, “天融信 AI渗透测试系统” | 

Each was found through a stronger feature: template code, certificate, favicon or a family-specific body string. Anyone hunting these tools by title alone will miss them.

<!-- section: 14.1 | Reputation of what we found -->

### Reputation of what we found

An exposed console is not malware, so we did not expect antivirus engines to flag these hosts. We checked a sample on VirusTotal anyway, to see whether reputation data tells defenders anything the exposure data does not. Two groups: hosts that only surface when you hunt past the default title (renamed builds, forks, and servers running two harnesses at once), and a baseline of stock default-title consoles.

**Hunted hosts** (renamed, forked, or multi-harness)

| Host | What it is | Port | Country | VT | 
|---|---|---|---|---|
| 23.226.135.117 | PentAGI as “xhackai” | 8443 | US | 8/92 | 
| 1.14.104.208 | ARTEX + PentAGI on one server | 8443/8787 | CN | 7/92 | 
| 43.139.50.42 | ARTEX v2 · Agent Security Workbench | 3000 | CN | 6/92 | 
| 51.158.154.152 | ARTEX + PentAGI on one server | 8443/8787 | NL | 3/92 | 
| 156.240.236.6 | Cairn as “cf作战平台” | 8001 | HK | 2/92 | 
| 8.216.41.60 | Cairn as “Zero” | 8000 | JP | 1/92 | 
| 84.247.152.233 | ARTEX + PentAGI on one server | 8443/8787 | NO | 0/92 | 
| 5.255.124.144 | ARTEX as “ScopeWeaver” | 8080 | NL | 0/92 | 
| 119.45.26.102 | PentAGI as “天融信 AI渗透测试系统” | 18089 | CN | 0/92 | 
| 123.57.3.71 | Cairn as “VulnFlow IoT” (live, confirmed 2 Nov) | 8000 | CN | 0/92 | 

**Baseline** (stock default-title consoles)

| Host | Harness | Port | Country | VT | 
|---|---|---|---|---|
| 176.65.144.71 | Cairn | 8000 | DE | 15/92 | 
| 43.250.53.42 | Cairn | 8000 | AU | 12/92 | 
| 117.72.220.70 | ARTEX | 8787 | CN | 12/92 | 
| 31.57.47.29 | Cairn | 8000 | NL | 6/92 | 
| 38.11.221.26 | ARTEX | 8787 | US | 0/92 | 
| 111.228.36.150 | ARTEX | 8787 | CN | 0/92 | 
| 82.25.190.221 | PentAGI | 8443 | NL | 0/92 | 
| 124.223.104.170 | PentAGI (live, confirmed 2 Nov) | 8443 | CN | 0/92 | 
| 23.95.170.215 | PentAGI | 8443 | US | 0/92 | 

<!-- section: 14.2 | Reputation of what we found (part 2) -->

**Exposure is not reputation.** The scores do not separate the hunted hosts from the stock ones. Several renamed and multi-harness panels carry detections (up to 8/92), but so do plain default consoles (up to 15/92), while other live, confirmed-exposed consoles, including a running Cairn fork, sit at 0/92. The detection count tracks the *hosting* more than the tool: the highest scores here are on abused or shared VPS ranges that would score high whatever they ran, and a console on a clean provider scores zero even when it is live and findable. A VirusTotal zero does not mean safe; it means unreported. For infrastructure like this, a raw reputation count is a weak signal on its own, and needs weighting by hosting context, exposure and the dual-use nature of the tool before it can drive any action.

<!-- section: 15 | Methodology -->

### Methodology

- Data was collected passively from Shodan, Netlas and Censys. No console was accessed.
- The unit is a unique IP; services (IP plus port) are reported separately.
- A host is counted only if a family-specific query found it, or if a title/port match also had a family marker in its stored body, favicon or certificate. Lookalike pages (for example a PentAGI prompt-explainer page that copies the stock favicon) are excluded by hand.
- A targeted Netlas scan of selected ranges, covering non-standard ports, added hosts that the public crawls missed.
- An exposed console is not proof of malicious use, and tool presence is not attribution.

<!-- section: 16 | Defensive takeaways -->

## Defensive takeaways

1. **Plan for tempo.** Hours, not weeks, from first touch to privileged access. Automate containment for password-spray and Graph-recon patterns.
2. **Close the EDR gaps.** At least one actor goes looking for unmanaged hosts first.
3. **Hunt the harness, not the exploit.** Burst timing, probe markers, webhook callbacks and fixed-size exfiltration chunks survive changes of model and prompt.
4. **Watch your own exposure.** Red teams running these tools should never expose the console. A hijacked harness hands your keys and access to someone else.
5. **Track forks, not names.** Fingerprint body and template code, and expect the next rebrand.
