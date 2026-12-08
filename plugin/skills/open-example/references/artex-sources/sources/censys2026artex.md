---
type: cti-source
source_kind: web-clipping
citekey: censys2026artex
short_name: "Censys ARC: ARTEX Agentic Asbestos (2026)"
title: "ARTEX: Agentic Asbestos"
publisher: "Censys (Censys ARC)"
authors: ["Silas Cutler"]
published: "2026-11-05"
report_type: "malware analysis"
period_covered: "July to early November 2026 (ARTEX release on 26 July 2026 to Censys scan data of 3 to 5 November 2026)"
source: "https://censys.com/blog/artex-agentic-asbestos/"
clipped: "2026-11-06"
clipper_published: "2026-11-05"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["financial services", "managed service providers / IT supply chain", "payment services", "gaming services"]
regions: ["South Korea", "global (exposed hosts mainly United States, Hong Kong, China, Japan, Singapore, South Korea)"]
threat_actors: ["Storm-0940", "unattributed actor (CrowdStrike South Korean finance campaign)"]
malware_tools: ["ARTEX", "ScopeSentry", "ScopeWeaver", "Claude Code", "Cobalt Strike", "Vshell", "Adaptix C2", "CyberStrikeAI", "PentAGI", "HexStrike AI", "RedAmon", "FRP", "NPS", "Gophish", "ARL (Asset Reconnaissance Lighthouse)", "fscan", "GodPotato", "Invoke-TheHash / SMBExec / WMIExec", "mitmproxy", "nmap", "CLIProxyAPI", "New API"]
vulnerabilities: ["CVE-2021-3156 (sudo \"Baron Samedit\")"]
protocols_technologies: ["LLM APIs (Anthropic, OpenAI, OpenAI-compatible endpoints)", "DeepSeek v4.1-flash", "GLM", "Grok", "Next.js", "PostgreSQL", "Go", "Docker", "ConnectWise Cloud Backup", "OAuth applications", "CyberPanel", "Python SimpleHTTP", "HTA droppers", "WPAD"]
tags: ["clippings", "agentic-ai", "offensive-tooling", "open-source", "llm", "artex", "south-korea", "financial-sector", "crowdstrike", "attribution", "open-directory", "secondary-reporting", "storm-0940", "supply-chain", "msp", "china", "microsoft", "internet-scanning", "exposure", "infrastructure", "hosting-providers", "censys-primary", "c2", "co-location", "llm-reseller", "hunting", "opsec-failure", "post-exploitation"]
key_findings: 6
quotes_verified: "35/35 quotes in this brief matched verbatim at the cited location (2026-11-06)"
status: draft
brief_created: 2026-11-06
---
# Agent brief: ARTEX: Agentic Asbestos

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [censys2026artex, §N] or "censys2026artex.md, §N", and give the URL (https://censys.com/blog/artex-agentic-asbestos/) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** Censys (Censys ARC) · **Author:** Silas Cutler · **Published:** 2026-11-05 · **Clipped:** 2026-11-06 · **Type:** malware analysis · **URL:** https://censys.com/blog/artex-agentic-asbestos/

## One-line takeaway

Censys counts 1,465 internet-exposed consoles for ARTEX, an open-source AI-agent pentest framework that CrowdStrike and Microsoft tied to criminal and state-aligned intrusions, and finds many operators co-hosting C2, other AI attack tools and leaky open directories.

## Summary

ARTEX is an open-source framework that uses large language model agents to run penetration tests with little human input. It was released on GitHub in July 2026 by the author of the ScopeSentry recon platform and pulled after misuse became public, but copies and rebrands still circulate. Censys restates two October 2026 vendor reports: CrowdStrike tied ARTEX to a financially motivated, Chinese-speaking actor who breached South Korean banks, and Microsoft tied it to Storm-0940's ConnectWise Cloud Backup supply-chain compromise. Censys's own contribution is internet-scan data. It counted 1,465 hosts with an exposed ARTEX console, about 650 of them on two templated hosting blocks, leaving about 815 distinct-looking deployments. Some 155 hosts (10.6%) also ran other detected threats, including other AI attack frameworks, Cobalt Strike, Vshell and Adaptix C2, and 43 ran LLM gateway or reseller software. Censys saw the CrowdStrike actor's open directory from 18 August 2026, seven weeks before CrowdStrike published, and counted 32 open directories on ARTEX hosts. Censys says not every exposed instance is malicious.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. ARTEX is an open-source, LLM-driven autonomous penetration testing framework, released on GitHub in July 2026 by the author of ScopeSentry, that runs Planner and Worker agents in a loop until a goal is met.

- **Evidence status:** Supported · **Sections:** §2, §3 · **Section:** What is ARTEX?
- **Detail:** It sits on top of ScopeSentry's recon data, ships tools such as nmap and mitmproxy, and works with Anthropic, OpenAI or any OpenAI-compatible model. The author took the repository down after the CrowdStrike report, but archived copies and rebrands such as ScopeWeaver still circulate.
- **Source's confidence language:** not stated
- **Supporting:**
  - "ARTEX was published on GitHub as Autumn-27/ARTEX on July 26, 2026, under the AGPL-3.0 license." (§3) — Gives release date, location and licence
  - "A Planner agent turns the goal into attack “intents”. Worker agents claim those intents, run tools (e.g., nmap, which ships in the Docker image), and write results back." (§3) — Describes the multi-agent design that automates attack steps
  - "The repository has since been taken down, but archived copies, translations, and rebrands such as ScopeWeaver are still circulating." (§3) — Takedown has not removed the tool from circulation
- **Contradicting / qualifying:**
  - "...the author (Autumn-27) posted a statement on their GitHub profile, claiming they were not involved in the attacks and that ARTEX was meant for testing within authorized asset scopes." (§3) — Developer frames it as an authorised testing tool, not malware
- **Tags:** agentic-ai, offensive-tooling, open-source, llm, artex

### F2. CrowdStrike reported that an unattributed, financially motivated Chinese-speaking actor used ARTEX against South Korean finance from late September to early October 2026, and Censys scan history shows the actor's open directory exposed from 18 August 2026, seven weeks before that report.

- **Evidence status:** Partially supported · **Sections:** §2, §5 · **Section:** South Korean finance (CrowdStrike, October 7)
- **Detail:** The CrowdStrike claims (two bank systems breached, data exfiltrated, DeepSeek bought through a reseller, Claude Code sessions) are restated by Censys; the 18 August exposure date and the file names pointing to payment and gaming targets are Censys's own scan-history addition.
- **Source's confidence language:** CrowdStrike (as relayed): "assessed with moderate confidence to be a financially motivated Chinese speaker"; actor "likely bought" model access through an API reseller
- **Supporting:**
  - "The actor was  assessed with moderate confidence to be a financially motivated Chinese speaker." (§5) — CrowdStrike's actor assessment and confidence level, relayed
  - "The actor breached a broker-facing loan inquiry service at one bank and an employee mobile system at another, and exfiltrated data." (§5) — Reported impact on two South Korean banks
  - "Censys saw open directories on the ARTEX server named in CrowdStrike’s report starting August 18, 2026, seven weeks before that report was published." (§2) — Censys's own scan evidence extends the exposure timeline
- **Contradicting / qualifying:**
  - "On 7 October 2026, CrowdStrike reported that an unattributed actor using ARTEX targeted a South Korean finance company from late September to early October." (§5) — Says one finance company; summary and body elsewhere say institutions and two banks
- **Tags:** south-korea, financial-sector, crowdstrike, attribution, open-directory, secondary-reporting

### F3. Microsoft attributed the ConnectWise Cloud Backup supply-chain compromise to Storm-0940, a China state-aligned actor, which used ARTEX to automate scanning, password spraying and OAuth application abuse at large scale.

- **Evidence status:** Asserted only · **Sections:** §2, §6, §10 · **Section:** Storm-0940 and ConnectWise (Microsoft, October 21)
- **Detail:** As relayed by Censys, the actor attempted sign-ins to more than 2,250 tenants at up to 2,900 attempts per minute, some victims saw privileged cloud access in under three hours, and Microsoft has seen multiple actors across regions using ARTEX. Censys adds no evidence of its own for this campaign beyond listing Microsoft's indicators.
- **Source's confidence language:** not stated (Censys reports Microsoft's attribution without confidence language)
- **Supporting:**
  - "Microsoft attributed the ConnectWise Cloud Backup supply-chain compromise to Storm-0940, a China state-aligned actor active since 2021." (§6) — Microsoft's attribution, relayed by Censys
  - "It attempted sign-ins to more than 2,250 tenants, peaking at 2,900 attempts per minute, and some victims saw privileged cloud access in under three hours." (§6) — Scale and speed figures attributed to Microsoft
  - "Microsoft also notes it has seen multiple actors across regions using ARTEX." (§6) — ARTEX use is not limited to one actor
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** storm-0940, supply-chain, msp, china, microsoft, secondary-reporting, attribution

### F4. Censys counted 1,465 hosts running an exposed ARTEX console, but about 650 sit on two templated hosting blocks, leaving about 815 distinct-looking deployments, and Censys says true deployment is likely higher.

- **Evidence status:** Partially supported · **Sections:** §2, §7 · **Section:** Censys ARC Perspective
- **Detail:** PEG Tech (AS54600, 493 hosts) and Yancy Limited (AS138415, 157 hosts) share identical configurations, which Censys reads as a provisioning template rather than many operators. Detection relies on the console page title plus Next.js static assets; the default port is 8787.
- **Source's confidence language:** "overall global deployment is likely higher"; uniform configurations "suggest a provisioning template"; large host count "likely comes down to a few real servers"
- **Supporting:**
  - "Censys detects ARTEX consoles by their page title (localized versions start with “ARTEX” followed by a space, colon, or dash) together with Next.js static assets." (§7) — States the detection method behind the count
  - "As of November 3, 2026, this matches 1,465 hosts." (§7) — Headline host count from Censys scan data
  - "Uniform configurations like these suggest a provisioning template rather than hundreds of individual operators. Excluding them leaves about 815 ARTEX deployments." (§7) — Explains de-duplication to about 815 deployments
- **Contradicting / qualifying:**
  - "The ARTEX console does not require public-facing access, and overall global deployment is likely higher." (§2) — Scan counts only see exposed consoles, so undercount
  - "As of November 4, 2026, Censys observed 1,465 hosts running an exposed ARTEX console." (§2) — Gives 4 November, while section 7 gives 3 November
  - "Not every ARTEX instance is operated with malicious intent, and some of the hosts publicly exposed are likely operated by authorized testers." (§4) — Host count is not a count of malicious operators
- **Tags:** internet-scanning, exposure, infrastructure, hosting-providers, censys-primary

### F5. 155 of the 1,465 ARTEX hosts (10.6%) carry at least one other Censys threat detection, mostly other AI attack frameworks, alongside conventional C2, tunnelling tools and LLM reseller software.

- **Evidence status:** Supported · **Sections:** §2, §8, §9 · **Section:** What else runs on ARTEX hosts
- **Detail:** CyberStrikeAI shares 70 hosts with ARTEX; a smaller set pairs ARTEX with Cobalt Strike, Adaptix C2, Vshell, NPS, FRP and Gophish; 43 hosts run LLM gateway or reseller software such as CLIProxyAPI and New API. Censys suggests defenders look for unfamiliar LLM proxies and resellers in egress logs.
- **Source's confidence language:** "Operators appear to be using multiple agent frameworks side by side"; five cloned hosts are "Likely" one device or a cloned image
- **Supporting:**
  - "Of the 1,465 ARTEX hosts, 155 (10.6%) carry at least one other Censys threat detection." (§8) — Headline co-location figure
  - "CyberStrikeAI shares hosts with ARTEX on 70 hosts, and PentAGI, HexStrike AI, and RedAmon also appear. Operators appear to be using multiple agent frameworks side by side." (§8) — Operators stack several AI attack frameworks
  - "43 ARTEX hosts also run self-hosted LLM gateway or reseller software, mainly CLIProxyAPI (19) and New API (18)." (§8) — LLM access infrastructure sits on the same hosts
- **Contradicting / qualifying:**
  - "A small but clear set of hosts pairs ARTEX with established command-and-control and tunneling tools" (§8) — Pairing with conventional C2 is a small subset only
- **Tags:** c2, co-location, agentic-ai, llm-reseller, hunting, censys-primary

### F6. Exposed open directories are a common ARTEX operator mistake: Censys observed 32 open directories on ARTEX hosts exposing post-exploitation kits, stagers and implants, most of them live only for hours to days.

- **Evidence status:** Supported · **Sections:** §2, §5, §9 · **Section:** South Korean finance (CrowdStrike, October 7)
- **Detail:** Examples include a Windows lateral-movement kit, a CVE-2021-3156 exploit, beacon implant builds, HTA droppers with a MITM root CA private key, and an operator's whole home directory. Censys scan history keeps file listings after operators take directories down.
- **Source's confidence language:** not stated
- **Supporting:**
  - "The more useful finding for defenders is that this mistake is not unusual. During the writing of this report, Censys observed 32 open directories on ARTEX hosts." (§5) — Censys's own count of exposed operator directories
  - "Most of these directories were only active for hours to a couple of days. Between November 3 and November 5, 10 closed and 15 new ones appeared on other ARTEX hosts." (§5) — Shows short lifetimes and high churn
  - "Because Censys keeps scan history, the file listings remain available after the operator takes the directory down." (§5) — Explains why short-lived exposures are still usable evidence
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** open-directory, opsec-failure, post-exploitation, hunting, censys-primary

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Exposed ARTEX console hosts | 1,465 | §7 | "As of November 3, 2026, this matches 1,465 hosts." |
| Distinct-looking ARTEX deployments after removing templated blocks | about 815 | §7 | "Uniform configurations like these suggest a provisioning template rather than hundreds of individual operators. Excluding them leaves about 815 ARTEX deployments." |
| Hosts on PEG Tech (AS54600) | 493 | §7 | "PEG Tech (AS54600): 493 hosts. They share one of two identical port layouts across 13 /24 networks." |
| Hosts on Yancy Limited (AS138415) | 157 | §7 | "Yancy Limited (AS138415): 157 hosts. They share an identical CyberPanel-plus-mail-server template, mostly in 156.234.0[.]0/16." |
| ARTEX hosts with another Censys threat detection | 155 (10.6%) | §8 | "Of the 1,465 ARTEX hosts, 155 (10.6%) carry at least one other Censys threat detection." |
| ARTEX hosts also running CyberStrikeAI | 70 | §8 | "CyberStrikeAI shares hosts with ARTEX on 70 hosts, and PentAGI, HexStrike AI, and RedAmon also appear." |
| ARTEX hosts running LLM gateway or reseller software | 43 (CLIProxyAPI 19, New API 18) | §8 | "43 ARTEX hosts also run self-hosted LLM gateway or reseller software, mainly CLIProxyAPI (19) and New API (18)." |
| Open directories on ARTEX hosts | 32 | §5 | "The more useful finding for defenders is that this mistake is not unusual. During the writing of this report, Censys observed 32 open directories on ARTEX hosts." |
| Storm-0940 tenants targeted and sign-in rate (Microsoft, relayed) | more than 2,250 tenants; peak 2,900 attempts per minute | §6 | "It attempted sign-ins to more than 2,250 tenants, peaking at 2,900 attempts per minute, and some victims saw privileged cloud access in under three hours." |
| Two hosting netblocks' share of ARTEX hosts | about 44% | §7 | "Two hosting netblocks account for about 44% of hosts and merit further analysis" |

## Entities and where they appear

- **Threat actors:** Storm-0940 — §2, §6; unattributed actor (CrowdStrike South Korean finance campaign) — §5, §8
- **Malware and tools:** ARTEX — §1, §2, §3, §4, §5, §6, §7, §8, §9, §10; ScopeSentry — §3; ScopeWeaver — §3, §9; Claude Code — §5; Cobalt Strike — §2, §7, §8; Vshell — §2, §5, §8, §9; Adaptix C2 — §2, §8; CyberStrikeAI — §5, §8; PentAGI — §8; HexStrike AI — §8; RedAmon — §8; FRP — §5, §8, §9; NPS — §8; Gophish — §8; ARL (Asset Reconnaissance Lighthouse) — §8; fscan — §5; GodPotato — §5; Invoke-TheHash / SMBExec / WMIExec — §5; mitmproxy — §3, §9; nmap — §3; CLIProxyAPI — §8, §9; New API — §8, §9
- **Vulnerabilities:** CVE-2021-3156 (sudo "Baron Samedit") — §5
- **Attack techniques named:** password spraying; OAuth application abuse; pass-the-hash; data exfiltration; supply-chain compromise
- **Protocols and technologies:** LLM APIs (Anthropic, OpenAI, OpenAI-compatible endpoints), DeepSeek v4.1-flash, GLM, Grok, Next.js, PostgreSQL, Go, Docker, ConnectWise Cloud Backup, OAuth applications, CyberPanel, Python SimpleHTTP, HTA droppers, WPAD
- **Sectors:** financial services, managed service providers / IT supply chain, payment services, gaming services
- **Regions:** South Korea, global (exposed hosts mainly United States, Hong Kong, China, Japan, Singapore, South Korea)

## Section map

| Section | Heading |
|---|---|
| 1 | ARTEX: Agentic Asbestos |
| 2 | Executive summary |
| 3 | What is ARTEX? |
| 4 | ARTEX in two campaigns |
| 5 | South Korean finance (CrowdStrike, October 7) |
| 6 | Storm-0940 and ConnectWise (Microsoft, October 21) |
| 7 | Censys ARC Perspective |
| 8 | What else runs on ARTEX hosts |
| 9 | Hunting ARTEX with Censys |
| 10 | Indicators |
| 11 | References |

## Limitations stated by the source

- "The ARTEX console does not require public-facing access, and overall global deployment is likely higher." (§2)
- "Not every ARTEX instance is operated with malicious intent, and some of the hosts publicly exposed are likely operated by authorized testers." (§4)
- "The full details connection between the two remains unclear, but in both cases a large host count likely comes down to a few real servers." (§7)

## Quotes worth keeping

- "ARTEX is best understood as an AI agent layer on top of that recon foundation." (§3)
- "An event-driven engine repeats that explore-decide-execute loop until the goal is met." (§3)
- "CrowdStrike found the activity because the actor left open directories exposing a .claude folder, prompts, session histories, and ARTEX configuration files." (§5)
- "The group used ARTEX to automate scanning, password spraying, and OAuth application abuse." (§6)
- "For defenders, unfamiliar LLM proxies and resellers in egress logs are worth investigating." (§8)
- "check scan history for mitmproxy banners and short-lived Python SimpleHTTP servers on high ports. They often appear before the console does." (§9)

## Analyst notes (Claude's judgement, not the source's)

My judgement: Censys's primary evidence is internet-scan data only (console counts, netblock clustering, co-located threat detections, open-directory listings and the 18 August 2026 exposure date); the actor, victim, impact and attribution claims for both campaigns are secondary, restated from CrowdStrike (moderate confidence on the actor profile) and Microsoft (no confidence language relayed), so cite those vendors directly for the grouping assessment. Host counts measure exposed consoles, not malicious operators, and Censys itself says some hosts are likely authorised testers and that templated blocks inflate the total; the date of the 1,465 count is given as both 3 and 4 November. For range testing in TWIN, the source usefully documents ARTEX's architecture (Go, Next.js console, PostgreSQL, Planner/Worker agents, nmap and mitmproxy in the Docker image, any OpenAI-compatible model), its default port 8787, its title-plus-Next.js fingerprint and early indicators (mitmproxy banners, short-lived Python SimpleHTTP servers), but gives no detail on agent prompts, tool success rates or detection of ARTEX activity on a victim network.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1 | ARTEX: Agentic Asbestos -->

# ARTEX: Agentic Asbestos

<!-- section: 2 | Executive summary -->

## Executive summary

- **ARTEX** is an open-source, LLM-driven autonomous penetration testing framework released in July 2026. In October, two threat intelligence companies attributed its use as part of threat actor operations; CrowdStrike linked it to a campaign against South Korean financial institutions, and Microsoft linked it to Storm-0940’s compromise of ConnectWise customer tenants.
- As of November 4, 2026, Censys observed **1,465 hosts** running an exposed ARTEX console. About 650 sit in two blocks of identically configured hosting, which leaves roughly **815** distinct-looking deployments. The ARTEX console does not require public-facing access, and overall global deployment is likely higher.
- **155 ARTEX hosts (10.6%)** also run at least one other threat that Censys detects. These include other AI attack frameworks, recon platforms, tunneling tools, and C2: Vshell, Cobalt Strike, and Adaptix C2.
- Censys saw open directories on the ARTEX server named in CrowdStrike’s report starting **August 18, 2026**, seven weeks before that report was published. The directories exposed exploit binaries and a `.claude` folder.
- That mistake is common: **32 open directories** run on other ARTEX hosts today, exposing post-exploitation kits, stagers, and implants.

<!-- section: 3 | What is ARTEX? -->

## What is ARTEX?

ARTEX was published on GitHub as `Autumn-27/ARTEX` on July 26, 2026, under the AGPL-3.0 license. Its developer, [`Autumn-27`](https://github.com/AUTUMN-27), is also the author of **ScopeSentry**, a widely used Chinese asset-discovery and vulnerability-scanning platform with more than 2,000 GitHub stars. ARTEX is best understood as an AI agent layer on top of that recon foundation. It syncs assets found by ScopeSentry’s domains, subdomains, IPs, ports, and endpoints straight into its own asset graph.


Following public release, the project grew quickly, reaching an estimated 1,500-2,000 stars within ten weeks of release. On October 8, the day after CrowdStrike released a report detailing observed malicious usage, the author (`Autumn-27`) posted a statement on their GitHub profile, claiming they were not involved in the attacks and that ARTEX was meant for testing within authorized asset scopes. `Autumn-27` then stated that the project would go closed-source with no further releases. The repository has since been taken down, but archived copies, translations, and rebrands such as ScopeWeaver are still circulating.

ARTEX is written in Go and uses a Next.js web console, backed by PostgreSQL. ARTEX usage starts with users defining *Tasks*, which outline the scope, test accounts and goal for agents – the example shown by default is “*What to achieve, e.g., gain admin panel access or server privileges*”. Running tasks leverages multiple sub-agents for completing the goal.

A **Planner** agent turns the goal into attack “intents”. **Worker** agents claim those intents, run tools (e.g., nmap, which ships in the Docker image), and write results back. An event-driven engine repeats that explore-decide-execute loop until the goal is met. ARTEX tracks two graphs: an **asset graph** of what the target looks like, and an **exploration graph** of how much of it has been tested. It also includes [mitmproxy](https://www.mitmproxy.org/) for traffic recording, and it works with Anthropic, OpenAI, or any OpenAI-compatible model endpoint. [Microsoft describes](https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/) it as able to run “from reconnaissance through data exfiltration” with minimal human input.

The following is a logical diagram of ARTEX’s structure with ScopeSentry running in parallel to manage the Asset graph:

<!-- section: 4 | ARTEX in two campaigns -->

## ARTEX in two campaigns

Not every ARTEX instance is operated with malicious intent, and some of the hosts publicly exposed are likely operated by authorized testers. As with all offensive security tools, there exists the potential for malicious usage. Two notable reports were released in October 2026 that provided context into observed malicious usage.

<!-- section: 5 | South Korean finance (CrowdStrike, October 7) -->

### South Korean finance (CrowdStrike, October 7)

On 7 October 2026, CrowdStrike [reported](https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/) that an unattributed actor using ARTEX targeted a South Korean finance company from late September to early October. The actor was  assessed with moderate confidence to be a financially motivated Chinese speaker. The actor breached a broker-facing loan inquiry service at one bank and an employee mobile system at another, and exfiltrated data. ARTEX ran on `38.244.50[.]120` with DeepSeek v4.1-flash as its main model, which the actor likely bought through an API reseller. The actor also ran Claude Code sessions backed by GLM and Grok. CrowdStrike found the activity because the actor left open directories exposing a `.claude` folder, prompts, session histories, and ARTEX configuration files.

CrowdStrike’s report identified an open directory exposed at `38.244.50[.]120:18899`. Censys scan history for that host shows how long it had been exposed:

The file names show the actor working on targets well beyond South Korean banks, including payment and gaming services. That fits CrowdStrike’s observation of broader activity tied to the same persona.

The more useful finding for defenders is that this mistake is not unusual. During the writing of this report, Censys observed **32 open directories on ARTEX hosts**. Examples:

| **Host** | **Exposed contents** | 
| `110.42.215[.]163:18080` | GodPotato, Invoke-TheHash / SMBExec / WMIExec, pass-the-hash scripts, MSSQL UDF DLL: a Windows lateral-movement kit | 
| `111.68.4[.]13:18080` | A public CVE-2021-3156 (sudo “Baron Samedit”) exploit, heap dumps, and brute-force scripts | 
| `108.165.147[.]226:8299` | Three beacon\_linux\_amd64 implant builds and reverse-shell scripts, on a host that also runs FRP and CyberStrikeAI | 
| `206.187.215[.]173:8081` | `c2.py, stager.c`, and a compiled Windows stager | 
| `181.41.194[.]136:8081` | About 18 HTA droppers, batch loaders, a `wpad.dat`, and a MITM root CA private key | 
| `203.195.243[.]103:80` | The fscan internal scanner and payload executables, next to a Vshell listener | 
| `154.12.86[.]207:18080` | An operator’s entire home directory, including `.ssh`, `.bash_history`, and the ARTEX install | 

Most of these directories were only active for hours to a couple of days. Between November 3 and November 5, 10 closed and 15 new ones appeared on other ARTEX hosts. Because Censys keeps scan history, the file listings remain available after the operator takes the directory down.

<!-- section: 6 | Storm-0940 and ConnectWise (Microsoft, October 21) -->

### Storm-0940 and ConnectWise (Microsoft, October 21)

Microsoft [attributed](http://microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/) the ConnectWise Cloud Backup supply-chain compromise to Storm-0940, a China state-aligned actor active since 2021. The group used ARTEX to automate scanning, password spraying, and OAuth application abuse. It attempted sign-ins to more than 2,250 tenants, peaking at 2,900 attempts per minute, and some victims saw privileged cloud access in under three hours. Microsoft also notes it has seen multiple actors across regions using ARTEX.

<!-- section: 7 | Censys ARC Perspective -->

## Censys ARC Perspective

Censys detects ARTEX consoles by their page title (localized versions start with “ARTEX” followed by a space, colon, or dash) together with Next.js static assets. Censys Platform users can see them under the threat label **ARTEX** for hosts and web properties.

`(web.endpoints.http.html_title=~"^ARTEX[ :—]" and web.endpoints.http.body: "_next/static" ) or (host.services.endpoints.http.html_title =~ "^ARTEX[ :—]" and host.services.endpoints.http.body: "_next/static")`

As of November 3, 2026, this matches **1,465 hosts**.

| **Measurement** | **Observed** | 
| Most common console port | 8787, the ARTEX default (1,931 endpoints), then 8790, 443, 80 | 
| Top countries | United States – 726 Hong Kong – 387China – 177Japan – 51Singapore – 38South Korea – 21 | 
| Console language | The Chinese default dominates. English, Korean, Japanese, Russian, and Portuguese localizations also appear | 

Two hosting netblocks account for about 44% of hosts and merit further analysis:

- **PEG Tech (AS54600): 493 hosts.** They share one of two identical port layouts across 13 /24 networks. 125 hosts each sit in `38.11.221[.]0/24` and `38.11.173[.]0/24`.
- **Yancy Limited (AS138415): 157 hosts.** They share an identical CyberPanel-plus-mail-server template, mostly in `156.234.0[.]0/16`.

Uniform configurations like these suggest a provisioning template rather than hundreds of individual operators. **Excluding them leaves about 815 ARTEX deployments.** Yancy Limited and Zenixcloud (22 ARTEX hosts) also hosted proxy IPs listed in CrowdStrike’s report.

Yancy Limited (AS138415) has come up in Censys reporting before. In December 2025, we observed a surge of Cobalt Strike listeners, mostly on Yancy, that peaked at 407 new hosts in a day and dropped to zero within two weeks. We assessed them as likely “a couple of unique instances spread across hundreds of IP aliases.” The Yancy ARTEX hosts follow the same pattern: one server template repeated across many addresses. The full details connection between the two remains unclear, but in both cases a large host count likely comes down to a few real servers.

We also see customized builds: `ARTEX MX` on four adjacent hosts at `104.250.149[.]210` – `104.250.149[.]210`, plus `ARTEX v2 · Agent Security Workbench` and a handful of other renamed consoles.

<!-- section: 8 | What else runs on ARTEX hosts -->

### What else runs on ARTEX hosts

Of the 1,465 ARTEX hosts, **155 (10.6%)** carry at least one other Censys threat detection.


**Operators stack AI attack frameworks.** The most common companion to ARTEX is another AI pentesting tool. CyberStrikeAI shares hosts with ARTEX on 70 hosts, and PentAGI, HexStrike AI, and RedAmon also appear. Operators appear to be using multiple agent frameworks side by side.

**AI tooling sits next to conventional C2.** A small but clear set of hosts pairs ARTEX with established command-and-control and tunneling tools:

- **`1.14.104[.]208`**: ARTEX and PentAGI, alongside a **Cobalt Strike** teamserver on port 50050 and an **Adaptix C2** listener on 4321.
- **`1.14.193[.]53`**: two ARTEX consoles, **Vshell**, **NPS**, **Gophish**, a mail server admin panel, and a page titled “SuperAgent 主监督” (“SuperAgent main supervisor”).
- **`101.42.4[.]91`**: an ARTEX console on 443 and a Vshell login on 18080
- **`192.210.193[.]156`**: ARTEX with two Vshell listeners and an FRP server.
- **`45.87.53[.]3`,** **`45.87.53[.]4`,** **`45.87.53[.]6`,** **`45.87.53[.]10`,** **`45.87.53[.]14`**: five identically configured hosts, each running ARTEX, CyberStrikeAI, ARL(Asset Reconnaissance Lighthouse), and Vshell. Likely this is either a device with multiple public IPs on the same subnet or a cloned image.

**LLM access is part of the tech stack.** 43 ARTEX hosts also run self-hosted LLM gateway or reseller software, mainly CLIProxyAPI (19) and New API (18). The actor in CrowdStrike’s report bought DeepSeek access through a reseller. For defenders, unfamiliar LLM proxies and resellers in egress logs are worth investigating.

<!-- section: 9 | Hunting ARTEX with Censys -->

### Hunting ARTEX with Censys

- **Console:** the query above, or the ARTEX / ScopeWeaver threat labels in the Censys Platform.
- **Default port:** 8787/tcp, with 8790 and 443 common.
- **Pivots:** look for co-located open directories, Vshell or FRP listeners, and LLM proxy software (CLIProxyAPI, New API) on the same host.
- **History:** check scan history for mitmproxy banners and short-lived Python `SimpleHTTP` servers on high ports. They often appear before the console does.

<!-- section: 10 | Indicators -->

## Indicators

Reported by CrowdStrike and Microsoft:

| Indicators | Context | 
| `38.244.50[.]120` | ARTEX host and open directory (CrowdStrike) | 
| `101.53.80[.]20` `205.214.59[.]31` `124.155.252[.]63` `154.201.79[.]246` `23.248.249[.]90` `23.158.220[.]98` `103.248.148[.]84` `203.160.133[.]172` `209.209.85[.]38` | Proxies (CrowdStrike) | 
| `xcai[.]pro` | LLM API reseller (CrowdStrike) | 
| `144.172.64[.]60` `144.172.64[.]99` `144.172.64[.]128` | Storm-0940 infrastructure (Microsoft) | 

Censys-observed hosts referenced in this post:

`1.14.104[.]208`

1.14.193\[.\]53

101.42.4\[.\]91

192.210.193\[.\]156

45.87.53\[.\]3

45.87.53\[.\]4

45.87.53\[.\]6

45.87.53\[.\]10

45.87.53\[.\]14

104.250.149\[.\]210

104.250.149\[.\]211

104.250.149\[.\]212

104.250.149\[.\]213

110.42.215\[.\]163

111.68.4\[.\]13

108.165.147\[.\]226

206.187.215\[.\]173

181.41.194\[.\]136

203.195.243\[.\]103

154.12.86\[.\]207

<!-- section: 11 | References -->

## References

- CrowdStrike, [Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance](https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/)
- Microsoft Threat Intelligence, [AI-driven, large-scale nation-state campaign using ARTEX enables supply chain compromise](https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/)
- BleepingComputer, [Hacker used ARTEX AI and Claude agents to target South Korean banks](https://www.bleepingcomputer.com/news/security/hacker-used-artex-ai-and-claude-agents-to-target-south-korean-banks/)
- [Autumn-27 GitHub profile and ARTEX statement](https://github.com/Autumn-27)
- [ScopeSentry](https://github.com/Autumn-27/ScopeSentry)
- Zendot, [ARTEX: A Self-Hosted Autonomous Penetration Testing System Written in Go](https://www.zendot.org/en/posts/autumn-27-artex)