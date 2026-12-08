---
type: cti-source
source_kind: web-clipping
citekey: crowdstrike2026vaporpanda
short_name: "CrowdStrike: VAPOR PANDA uses ARTEX (2026)"
title: "VAPOR PANDA Uses AI-Driven ARTEX to Scale a Global Espionage Campaign"
publisher: "CrowdStrike"
authors: ["CrowdStrike OverWatch"]
published: "2026-10-29"
report_type: "incident report"
period_covered: "17 October 2026 onward (an 11-day observation window from 17 October 2026)"
source: "https://www.crowdstrike.com/en-us/blog/vapor-panda-uses-artex-to-scale-global-campaign/"
clipped: "2026-11-06"
clipper_published: "2026-10-29"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["government (foreign ministries, interior ministry, presidency, prime minister's office, defence, justice, finance, intelligence)", "pharmaceutical", "semiconductor", "defence", "nuclear", "financial", "think tanks", "telecommunications"]
regions: ["Latin America", "Central America", "Europe", "Greece", "Belgium", "Asia", "Philippines", "Middle East", "United States"]
threat_actors: ["VAPOR PANDA", "Storm-0940"]
malware_tools: ["ARTEX", "DeepSeek (LLM)", "unconfirmed second subscription-based commercial LLM", "BLOODALCHEMY", "GameHook (legitimate binary renamed svchost.exe)", "graphics-hook-filter64.dll (BLOODALCHEMY loader DLL)", "JSP and PHP web shells", "Chisel", "SoftEther", "Tor"]
vulnerabilities: ["unsigned SAML assertion accepted (SAML signature validation; product not stated)", "XML external entity (XXE) flaw (product not stated)", "unauthenticated orchestration service in a production container environment (product not stated)", "unrotated mail server authentication keys from a 2022 directory export"]
protocols_technologies: ["SAML", "cloud Instance Metadata Service (IMDS, IMDSv2)", "cloud systems manager / cloud administration commands", "container orchestration", "Active Directory", "LAPS", "resource-based constrained delegation", "mail servers", "VPN", "SOCKS proxies", "CrowdStrike Falcon sensor"]
tags: ["clippings", "attribution", "vapor-panda", "victimology", "government", "telecommunications", "artex", "storm-0940", "china-nexus", "clustering", "forecast", "autonomy", "human-in-the-loop", "architecture", "multi-agent", "llm", "deepseek", "harness", "token-usage", "tradecraft", "cloud", "saml", "active-directory", "edr-evasion", "credential-access", "malware", "bloodalchemy", "dll-sideloading", "c2", "infrastructure"]
key_findings: 6
quotes_verified: "33/33 quotes in this brief matched verbatim at the cited location (2026-11-06)"
status: draft
brief_created: 2026-11-06
---
# Agent brief: VAPOR PANDA Uses AI-Driven ARTEX to Scale a Global Espionage Campaign

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [crowdstrike2026vaporpanda, §N] or "crowdstrike2026vaporpanda.md, §N", and give the URL (https://www.crowdstrike.com/en-us/blog/vapor-panda-uses-artex-to-scale-global-campaign/) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** CrowdStrike · **Author:** CrowdStrike OverWatch · **Published:** 2026-10-29 · **Clipped:** 2026-11-06 · **Type:** incident report · **URL:** https://www.crowdstrike.com/en-us/blog/vapor-panda-uses-artex-to-scale-global-campaign/

## One-line takeaway

CrowdStrike says the China-nexus espionage adversary VAPOR PANDA used ARTEX, mainly with DeepSeek, to run many human-steered intrusions in parallel against more than 200 organisations from 17 October 2026, separate from the Storm-0940 ARTEX activity.

## Summary

CrowdStrike OverWatch reports a VAPOR PANDA espionage campaign that used the ARTEX agentic framework, run mainly on DeepSeek plus a second, unconfirmed commercial LLM, against more than 200 organisations worldwide from 17 October 2026. Targets included foreign ministries in Latin America, Europe, Asia and the Middle East, US semiconductor, defence, pharmaceutical and think tank organisations, and telecommunications providers. CrowdStrike Intelligence linked a single exposed ARTEX controller to VAPOR PANDA infrastructure and confirmed post-exploitation at nine organisations, where the adversary deployed the BLOODALCHEMY backdoor. Recovered agent transcripts show a human operator steering the agents in Chinese at decision points while several engagements ran at once, including instructions to find hosts without the CrowdStrike Falcon sensor. Tradecraft was conventional but broad: SAML and XXE abuse to reach cloud metadata, web shells, LAPS reads, resource-based constrained delegation, and reuse of old leaked mail and VPN keys. CrowdStrike says this activity is separate from Storm-0940, likely meaning ARTEX is spreading among multiple China-nexus adversaries, and judges such adoption highly likely to continue over the next 12 months.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. CrowdStrike says VAPOR PANDA used ARTEX from 17 October 2026 against more than 200 distinct organisations worldwide, attributing the activity through a single exposed ARTEX controller linked to VAPOR PANDA infrastructure.

- **Evidence status:** Partially supported · **Sections:** §1, §3 · **Section:** Introduction; Targeting
- **Detail:** Victims included foreign ministries in Latin America, Europe, Asia and the Middle East, US semiconductor, defence and think tank organisations, and telecommunications providers. The confirmed footprint is much smaller: post-exploitation at nine organisations and spraying against at least 12 more.
- **Source's confidence language:** "CrowdStrike Intelligence has linked [the controller] to VAPOR PANDA infrastructure"; "likely compromised a third" foreign ministry; "CrowdStrike Intelligence confirmed post-exploitation activity at nine organizations"
- **Supporting:**
  - "Beginning on October 17, 2026, the adversary used ARTEX against more than 200 distinct organizations worldwide, including foreign ministries in Latin America, Europe, Asia, and the Middle East; semiconductor, defense, and think tank organizations in the U.S.; and telecommunications providers in multiple regions." (§1) — headline victim count, start date and target mix
  - "The controller, which CrowdStrike Intelligence has linked to VAPOR PANDA infrastructure, intermittently exposed adversary tooling, target files, and ARTEX agent transcripts." (§3) — basis for attribution and source of the evidence
  - "A separate engagement targeted 19 U.S.-based organizations in the pharmaceutical, semiconductor, defense, nuclear, and financial sectors. The adversary also compromised telecommunications providers in the U.S., Belgium, and the Philippines." (§3) — specific engagement counts and telecom victim countries
- **Contradicting / qualifying:**
  - "CrowdStrike Intelligence confirmed post-exploitation activity at nine organizations, where the adversary gained access, deployed BLOODALCHEMY, and conducted follow-on credential spraying, network scanning, and reconnaissance." (§3) — confirmed compromises are nine, far below the 200+ targeted
  - "Beginning October 17, 2026, CrowdStrike OverWatch observed exploitation activity from a single ARTEX controller directed against entities in at least 14 countries over an 11-day window." (§3) — visibility limited to one controller and 11 days
- **Tags:** attribution, vapor-panda, victimology, government, telecommunications, artex

### F2. CrowdStrike says this VAPOR PANDA campaign is separate from the Storm-0940 ARTEX activity, likely indicating ARTEX is quickly gaining popularity among multiple China-nexus adversaries.

- **Evidence status:** Asserted only · **Sections:** §1, §6 · **Section:** Introduction; Assessment
- **Detail:** It is VAPOR PANDA's first observed use of AI-driven intrusion tooling and broadens its targeting beyond its usual government, think tank, energy and extractive focus. CrowdStrike forecasts continued adoption of agentic frameworks by China-nexus adversaries over the next 12 months.
- **Source's confidence language:** "likely indicating the AI-based framework is quickly gaining popularity among multiple China-nexus adversaries"; "China-nexus adversaries will highly likely continue adopting agentic frameworks such as ARTEX over the next 12 months"
- **Supporting:**
  - "This campaign is separate from the ARTEX activity reported by industry under the Storm-0940 designation, likely indicating the AI-based framework is quickly gaining popularity among multiple China-nexus adversaries." (§6) — separation from Storm-0940 and spread judgement
  - "CrowdStrike has previously documented ARTEX and similar agentic frameworks in use by financially motivated and unattributed actors; in this campaign, a targeted intrusion adversary used ARTEX to run parallel intrusions against multiple high-value targets." (§1) — ARTEX use spans criminal, unattributed and state actors
  - "This campaign marks the adversary's first observed use of AI-driven intrusion tooling and a notable broadening of its targeting into the pharmaceutical, semiconductor, nuclear, and defense sectors, as well as foreign ministries, across new regions." (§6) — first AI use and targeting expansion for VAPOR PANDA
- **Contradicting / qualifying:**
  - "Agentic tooling like ARTEX enables this scale of expansion at speed, allowing a small team to pursue a wider target set than manual operations would support, rather than a wholesale shift away from the adversary's established access-development mission." (§6) — frames it as scale, not a change of mission
- **Tags:** attribution, storm-0940, china-nexus, clustering, forecast, artex

### F3. ARTEX ran multiple engagements at once, with a main agent directing planner and worker agents over a shared graph, while a human operator steered them in Chinese at decision points.

- **Evidence status:** Supported · **Sections:** §1, §4.1, §4.2 · **Section:** Inside the Operation
- **Detail:** Recovered transcripts carry a 'human instruction' label and China Standard Time timestamps. CrowdStrike contrasts this with earlier AI-assisted single intrusions and calls it an escalation to simultaneous engagements directed by one operator.
- **Source's confidence language:** "This breadth likely enables a single operator to apply a wider range of techniques against more targets at once"
- **Supporting:**
  - "ARTEX coordinates a main agent with subordinate planner and worker agents over a shared graph of facts, findings, and goals, advancing each engagement from initial access through host reconnaissance and lateral movement." (§4.1) — tool architecture as observed
  - "The framework kept a human in the loop: Recovered transcripts showed an operator issuing instructions in Chinese" (§4.1) — human operator role and language
  - "VAPOR PANDA used ARTEX to run multiple engagements simultaneously, intervening only to steer the agents at decision points." (§4.1) — degree of autonomy versus human steering
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** autonomy, human-in-the-loop, architecture, multi-agent, artex

### F4. VAPOR PANDA ran ARTEX primarily with DeepSeek, supplemented by a second subscription-based commercial LLM that CrowdStrike could not confirm, and one intrusion's planning agents used about 1.4 billion input tokens.

- **Evidence status:** Partially supported · **Sections:** §1, §4.1, §6 · **Section:** Inside the Operation; Assessment
- **Detail:** CrowdStrike judges the multi-provider setup, run through a purpose-built harness, as a deliberate effort to build a resilient toolchain. It also says the campaign was assembled largely from open source components on top of commercial LLM subscriptions.
- **Source's confidence language:** second LLM "CrowdStrike Intelligence could not confirm"; "likely reflects a deliberate effort to construct a resilient toolchain"
- **Supporting:**
  - "VAPOR PANDA ran ARTEX primarily with the Chinese-origin DeepSeek LLM, supplemented with a second, subscription-based commercial LLM that CrowdStrike Intelligence could not confirm." (§4.1) — models used and the unconfirmed second model
  - "In a single intrusion, VAPOR PANDA’s planning agents consumed on the order of 1.4 billion input tokens, indicating the scale of the automated activity and implying far higher consumption across the operation as a whole." (§4.1) — token consumption as a scale measure
  - "The operation’s reliance on DeepSeek and additional commercial LLMs, run through a purpose-built harness, likely reflects a deliberate effort to construct a resilient toolchain from multiple model providers rather than depend on any single service." (§6) — harness and multi-provider resilience judgement
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** llm, deepseek, harness, token-usage, artex

### F5. The agents paired AI-driven workflow with established tradecraft, pursuing several attack paths in parallel across web applications, cloud, containers, Active Directory, and mail and VPN infrastructure.

- **Evidence status:** Supported · **Sections:** §1, §4.1, §4.2 · **Section:** Inside the Operation
- **Detail:** Examples include chaining an unsigned SAML assertion with XXE to reach cloud instance metadata, web shells, LAPS reads, resource-based constrained delegation, and reuse of a 2022 mail server export and a May 2024 leaked VPN key against a Greek government entity. The operator also told agents to find Windows hosts without the Falcon sensor.
- **Source's confidence language:** keys "had likely not been rotated since the export"
- **Supporting:**
  - "At a U.S.-based pharmaceutical organization, the agent chained an unsigned Security Assertion Markup Language (SAML) assertion and an XML external entity (XXE) flaw to query the cloud Instance Metadata Service" (§4.1) — cloud exploitation chain at a pharma victim
  - "Against a Greek government entity, the operator supplied the agent with a 2022 directory export from the organization's mail server containing authentication keys that had likely not been rotated since the export." (§4.1) — operator supplied leaked data to the agent
  - "Incorporating sensor coverage checks directly into the agentic workflow allows the adversary to concentrate follow-on activity on unprotected hosts." (§4.2) — EDR evasion built into the agent workflow
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** tradecraft, cloud, saml, active-directory, edr-evasion, credential-access

### F6. At a Middle East interior ministry and a Latin American foreign ministry, VAPOR PANDA deployed the BLOODALCHEMY backdoor, side-loaded through a renamed legitimate GameHook binary, with C2 indicators CrowdStrike says are absent from prior public ARTEX reporting.

- **Evidence status:** Supported · **Sections:** §1, §5, §8 · **Section:** BLOODALCHEMY; Indicators of Compromise
- **Detail:** The loader DLL graphics-hook-filter64.dll decrypted the payload graphics-hook_config.bin; copies were staged in exposed open directories. The IOC table lists three C2 domains and their IP addresses.
- **Source's confidence language:** project path "likely reflects the malware's in-house development name"
- **Supporting:**
  - "At a Middle East-based interior ministry and a Latin America-based foreign ministry, VAPOR PANDA deployed BLOODALCHEMY, a backdoor first publicly documented in October 2023." (§5) — where BLOODALCHEMY was deployed
  - "The adversary used a legitimate GameHook binary renamed svchost.exe to load a malicious DLL, graphics-hook-filter64.dll, which decrypted the BLOODALCHEMY payload file graphics-hook_config.bin." (§5) — loading chain
  - "CrowdStrike Falcon telemetry also revealed details absent from public ARTEX reporting, including VAPOR PANDA's deployment of the BLOODALCHEMY backdoor and its command-and-control (C2) infrastructure." (§1) — claims new, primary telemetry
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** malware, bloodalchemy, dll-sideloading, c2, infrastructure

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Organisations targeted with ARTEX | more than 200 | §1 | "the adversary used ARTEX against more than 200 distinct organizations worldwide" |
| Countries and window (single controller) | at least 14 countries over an 11-day window | §3 | "observed exploitation activity from a single ARTEX controller directed against entities in at least 14 countries over an 11-day window." |
| US organisations in one engagement | 19 | §3 | "A separate engagement targeted 19 U.S.-based organizations in the pharmaceutical, semiconductor, defense, nuclear, and financial sectors." |
| Confirmed post-exploitation | nine organisations | §3 | "CrowdStrike Intelligence confirmed post-exploitation activity at nine organizations, where the adversary gained access, deployed BLOODALCHEMY" |
| Additional sprayed organisations | at least 12 | §3 | "The adversary also conducted password-spraying and credential-scanning activity against at least 12 additional organizations, including U.S.-based think tanks and government entities in Europe." |
| Input tokens in one intrusion | on the order of 1.4 billion | §4.1 | "In a single intrusion, VAPOR PANDA’s planning agents consumed on the order of 1.4 billion input tokens" |

## Entities and where they appear

- **Threat actors:** VAPOR PANDA — §1, §3, §4.1, §4.2, §5, §6; Storm-0940 — §1, §6
- **Malware and tools:** ARTEX — §1, §3, §4.1, §6, §7, §9; DeepSeek (LLM) — §1, §4.1, §6; unconfirmed second subscription-based commercial LLM — §1, §4.1; BLOODALCHEMY — §1, §3, §5, §8, §9; GameHook (legitimate binary renamed svchost.exe) — §5, §8, §9; graphics-hook-filter64.dll (BLOODALCHEMY loader DLL) — §5, §8; JSP and PHP web shells — §4.1, §9; Chisel — §9; SoftEther — §9; Tor — §9
- **Vulnerabilities:** unsigned SAML assertion accepted (SAML signature validation; product not stated) — §4.1, §7, §9; XML external entity (XXE) flaw (product not stated) — §4.1, §9; unauthenticated orchestration service in a production container environment (product not stated) — §4.1; unrotated mail server authentication keys from a 2022 directory export — §4.1, §7
- **Attack techniques named:** T1588.007 Obtain Capabilities: Artificial Intelligence; T1190 Exploit Public-Facing Application; T1078 Valid Accounts; T1133 External Remote Services; T1651 Cloud Administration Command; T1505.003 Server Software Component: Web Shell; T1134.001 Access Token Manipulation: Token Impersonation/Theft; T1574.001 Hijack Execution Flow: DLL; T1036.005 Masquerading: Match Legitimate Resource Name or Location; T1552.005 Unsecured Credentials: Cloud Instance Metadata API; T1555 Credentials from Password Stores; T1606.002 Forge Web Credentials: SAML Tokens; T1606 Forge Web Credentials; T1110.003 Brute Force: Password Spraying; T1518.001 Software Discovery: Security Software Discovery; T1114.002 Email Collection: Remote Email Collection; T1090.003 Proxy: Multi-hop Proxy; T1572 Protocol Tunneling
- **Protocols and technologies:** SAML, cloud Instance Metadata Service (IMDS, IMDSv2), cloud systems manager / cloud administration commands, container orchestration, Active Directory, LAPS, resource-based constrained delegation, mail servers, VPN, SOCKS proxies, CrowdStrike Falcon sensor
- **Sectors:** government (foreign ministries, interior ministry, presidency, prime minister's office, defence, justice, finance, intelligence), pharmaceutical, semiconductor, defence, nuclear, financial, think tanks, telecommunications
- **Regions:** Latin America, Central America, Europe, Greece, Belgium, Asia, Philippines, Middle East, United States

## Section map

| Section | Heading |
|---|---|
| 1 | VAPOR PANDA Uses AI-Driven ARTEX to Scale a Global Espionage Campaign (introduction) |
| 2 | Details (heading only) |
| 3 | Targeting |
| 4.1 | Inside the Operation |
| 4.2 | Inside the Operation (part 2; clipper split) |
| 5 | BLOODALCHEMY |
| 6 | Assessment |
| 7 | Recommendations |
| 8 | Indicators of Compromise (IOCs) |
| 9 | MITRE ATT&CK (plus footnotes) |

## Limitations stated by the source

- "VAPOR PANDA ran ARTEX primarily with the Chinese-origin DeepSeek LLM, supplemented with a second, subscription-based commercial LLM that CrowdStrike Intelligence could not confirm." (§4.1)

## Quotes worth keeping

- "This campaign marks an escalation in China-nexus use of AI agents, from single intrusions to multiple simultaneous engagements directed by a human operator." (§1)
- "China-nexus adversaries will highly likely continue adopting agentic frameworks such as ARTEX over the next 12 months, pairing them with commercially available LLMs, and enabling small teams to quickly scale intrusions across many targets simultaneously." (§6)
- "Hunt for ARTEX markers, including command-line parameters containing artx or artex strings, artx-prefixed cloud roles, art18- administration-command comments, and the C:\ProgramData\artx5v\ directory." (§7)
- "The campaign's reliance on open source components layered on top of commercial LLM subscriptions illustrates how adversaries can assemble scalable, multi-agent intrusions largely from publicly available resources." (§4.1)
- "Across these engagements, the agents pursued multiple attack paths in parallel, spanning web applications, cloud services, container environments, Active Directory, and mail and VPN infrastructure. They shifted to alternative approaches when a path failed." (§4.2)
- "Since 2021, VAPOR PANDA has primarily targeted government, think tank, energy, and extractive organizations across Europe, North America, Oceania, and the UK to develop long-term access." (§6)

## Analyst notes (Claude's judgement, not the source's)

My judgement: this is primary reporting from CrowdStrike OverWatch and CrowdStrike Intelligence (Falcon telemetry plus an exposed ARTEX controller with transcripts, tooling and target files); the Storm-0940 reference is relayed from Microsoft (footnote 1) and the BLOODALCHEMY background from Elastic (footnote 2). CrowdStrike explicitly separates VAPOR PANDA from the Storm-0940 ARTEX cluster but names no overlap with other vendors' tracking names, and gives no detail on how the controller was linked to VAPOR PANDA beyond 'CrowdStrike Intelligence has linked'. The 200+ figure looks like targeting from controller data, while confirmed compromises are nine, so the headline count should be quoted with that gap. The post is vendor marketing as well as intelligence (repeated Falcon promotion in recommendations), and it was published 12 days after first activity, so the picture is early.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1 | VAPOR PANDA Uses AI-Driven ARTEX to Scale a Global Espionage Campaign -->

# VAPOR PANDA Uses AI-Driven ARTEX to Scale a Global Espionage Campaign

CrowdStrike OverWatch identified a VAPOR PANDA campaign using ARTEX alongside the Chinese-developed DeepSeek large language model (LLM) and a second commercial LLM to conduct intrusions against multiple high-value targets in parallel.

Beginning on October 17, 2026, the adversary used ARTEX against more than 200 distinct organizations worldwide, including foreign ministries in Latin America, Europe, Asia, and the Middle East; semiconductor, defense, and think tank organizations in the U.S.; and telecommunications providers in multiple regions.

The VAPOR PANDA campaign detailed in this blog post is separate from the ARTEX activity recently reported by industry sources under the Storm-0940 designation.<sup>1</sup> CrowdStrike has previously documented ARTEX and similar agentic frameworks in use by financially motivated and unattributed actors; in this campaign, a targeted intrusion adversary used ARTEX to run parallel intrusions against multiple high-value targets. CrowdStrike Falcon telemetry also revealed details absent from public ARTEX reporting, including VAPOR PANDA's deployment of the *BLOODALCHEMY* backdoor and its command-and-control (C2) infrastructure.<sup>2</sup>

This campaign marks an escalation in China-nexus use of AI agents, from single intrusions to multiple simultaneous engagements directed by a human operator. The operation also shows the adversary building endpoint sensor evasion directly into their agentic workflow, including instructions to identify hosts without the CrowdStrike Falcon sensor.

<!-- section: 2 | Details -->

## Details

<!-- section: 3 | Targeting -->

### Targeting

Beginning October 17, 2026, CrowdStrike OverWatch observed exploitation activity from a single ARTEX controller directed against entities in at least 14 countries over an 11-day window. The controller, which CrowdStrike Intelligence has linked to VAPOR PANDA infrastructure, intermittently exposed adversary tooling, target files, and ARTEX agent transcripts. This indicates multiple engagements (referred to as “tasks” by ARTEX) against multiple targets.

VAPOR PANDA used ARTEX to conduct extensive intrusions at the foreign ministries of two Latin America-based countries, likely compromised a third, and staged target files for use against foreign ministries in Central America and Asia. The adversary also compromised a Middle East-based interior ministry. One engagement focused on a single European country, targeting its foreign ministry, presidency, and prime minister's office, as well as defense, justice, finance, and intelligence entities. A separate engagement targeted 19 U.S.-based organizations in the pharmaceutical, semiconductor, defense, nuclear, and financial sectors. The adversary also compromised telecommunications providers in the U.S., Belgium, and the Philippines.

CrowdStrike Intelligence confirmed post-exploitation activity at nine organizations, where the adversary gained access, deployed *BLOODALCHEMY*, and conducted follow-on credential spraying, network scanning, and reconnaissance. The adversary also conducted password-spraying and credential-scanning activity against at least 12 additional organizations, including U.S.-based think tanks and government entities in Europe.

<!-- section: 4.1 | Inside the Operation -->

### Inside the Operation

VAPOR PANDA ran ARTEX primarily with the Chinese-origin DeepSeek LLM, supplemented with a second, subscription-based commercial LLM that CrowdStrike Intelligence could not confirm. In a single intrusion, VAPOR PANDA’s planning agents consumed on the order of 1.4 billion input tokens, indicating the scale of the automated activity and implying far higher consumption across the operation as a whole.

The campaign's reliance on open source components layered on top of commercial LLM subscriptions illustrates how adversaries can assemble scalable, multi-agent intrusions largely from publicly available resources.

ARTEX coordinates a main agent with subordinate planner and worker agents over a shared graph of facts, findings, and goals, advancing each engagement from initial access through host reconnaissance and lateral movement. The framework kept a human in the loop: Recovered transcripts showed an operator issuing instructions in Chinese — marked with the label 【人类指令】 ("human instruction") and timestamped in China Standard Time — and directing the agents to write web shells, extract domain administrator passwords, and inventory endpoint sensor coverage.

Where CrowdStrike has previously observed threat actors use AI agents to assist individual intrusions, VAPOR PANDA used ARTEX to run multiple engagements simultaneously, intervening only to steer the agents at decision points. The recovered transcripts and staged tooling show an adversary pairing AI-driven workflow with well-established tradecraft:

- At a U.S.-based pharmaceutical organization, the agent chained an unsigned Security Assertion Markup Language (SAML) assertion and an XML external entity (XXE) flaw to query the cloud Instance Metadata Service, obtaining a role capable of issuing administration commands to thousands of instances before escalating to recover an enterprise administrator account.
- At a second U.S.-based pharmaceutical organization, the agent deployed web shells, abused an unauthenticated orchestration service to obtain root access in a production container environment, read Local Administrator Password Solution (LAPS) passwords, and abused resource-based constrained delegation to impersonate a privileged account.
- Against a Greek government entity, the operator supplied the agent with a 2022 directory export from the organization's mail server containing authentication keys that had likely not been rotated since the export. The agent used those keys to forge an administrator token and read mailboxes, then used VPN configurations recovered from a user's sent mail, alongside a VPN client key the operator described as originating from a May 2024 email leak, to reach the internal network.

<!-- section: 4.2 | Inside the Operation (part 2) -->

Across these engagements, the agents pursued multiple attack paths in parallel, spanning web applications, cloud services, container environments, Active Directory, and mail and VPN infrastructure. They shifted to alternative approaches when a path failed. This breadth likely enables a single operator to apply a wider range of techniques against more targets at once than would be feasible through manual operations.

VAPOR PANDA was also observed directing the agents to evade endpoint defenses. At a global pharmaceutical organization, the operator instructed the agents to “在域里寻找没有装猎鹰的windows机器，从tasklist和文件夹目录判断” (English translation: "find Windows machines in the domain without Falcon, judging by tasklist and folder listings"), using 猎鹰, which is People’s Republic of China (PRC) red-team slang for the CrowdStrike Falcon sensor. Incorporating sensor coverage checks directly into the agentic workflow allows the adversary to concentrate follow-on activity on unprotected hosts.

<!-- section: 5 | BLOODALCHEMY -->

### BLOODALCHEMY

At a Middle East-based interior ministry and a Latin America-based foreign ministry, VAPOR PANDA deployed *BLOODALCHEMY*, a backdoor first publicly documented in October 2023. The adversary used a legitimate GameHook binary renamed svchost.exe to load a malicious DLL, graphics-hook-filter64.dll, which decrypted the *BLOODALCHEMY* payload file graphics-hook\_config.bin. The adversary staged copies of all three files in the exposed open directories. The implant carries an internal project path, D:\ProjectX\Merman\_New\, that likely reflects the malware's in-house development name.

Across the observed activity, *BLOODALCHEMY* communicated with VAPOR PANDA infrastructure.These indicators do not appear in prior public ARTEX reporting and are also consolidated in the IOC table at the end of this post.

<!-- section: 6 | Assessment -->

## Assessment

This campaign is separate from the ARTEX activity reported by industry under the Storm-0940 designation, likely indicating the AI-based framework is quickly gaining popularity among multiple China-nexus adversaries.

Since 2021, VAPOR PANDA has primarily targeted government, think tank, energy, and extractive organizations across Europe, North America, Oceania, and the UK to develop long-term access. This campaign marks the adversary's first observed use of AI-driven intrusion tooling and a notable broadening of its targeting into the pharmaceutical, semiconductor, nuclear, and defense sectors, as well as foreign ministries, across new regions. Agentic tooling like ARTEX enables this scale of expansion at speed, allowing a small team to pursue a wider target set than manual operations would support, rather than a wholesale shift away from the adversary's established access-development mission. The operation’s reliance on DeepSeek and additional commercial LLMs, run through a purpose-built harness, likely reflects a deliberate effort to construct a resilient toolchain from multiple model providers rather than depend on any single service.

China-nexus adversaries will highly likely continue adopting agentic frameworks such as ARTEX over the next 12 months, pairing them with commercially available LLMs, and enabling small teams to quickly scale intrusions across many targets simultaneously.

<!-- section: 7 | Recommendations -->

## Recommendations

- Rotate signing keys, preauthentication keys, and service credentials after any suspected data exposure, including keys contained in historical backups and directory exports.
- Enforce SAML signature validation, require IMDSv2, and restrict cloud roles' command-execution permissions to the minimum required instances.
- Hunt for ARTEX markers, including command-line parameters containing artx or artex strings, artx-prefixed cloud roles, art18- administration-command comments, and the C:\ProgramData\artx5v\ directory.
- Patch internet-facing appliances, particularly long-lived Linux-based servers, and ensure they run the latest available software and firmware.
- Deploy an advanced, real-time endpoint detection and response (EDR) agent, such as the CrowdStrike Falcon sensor, across the environment, including on servers considered inaccessible from the public internet.

<!-- section: 8 | Indicators of Compromise (IOCs) -->

## Indicators of Compromise (IOCs)

| Table 1. IOCs related to the information provided in this report |  | 
|---|---|
| **IOC** | **Description** | 
| nginxmysql\[.\]com | BLOODALCHEMY C2 domain | 
| 45.153.126\[.\]223 | IP address of nginxmysql\[.\]com | 
| sqlserver-sqlite\[.\]com | BLOODALCHEMY C2 domain | 
| 89.46.234\[.\]50 | IP address of sqlserver-sqlite\[.\]com | 
| www\[.\]ddduuuppp\[.\]com | BLOODALCHEMY C2 domain | 
| 192.121.47\[.\]20 | IP address of www\[.\]ddduuuppp\[.\]com | 
| 49fe70419fd19b81ca8d730a6ef7c1ec71b681d60b390761070d42686c7d2068 | GameHook binary renamed svchost.exe | 
| 3fb5a9fb3e2cb1d6208966bd4e55d10282d19c7250d827efa560463d60a12ee4 | BLOODALCHEMY loader DLL (graphics-hook-filter64.dll) | 
| 364251838edfcf5ef1107fa692da3c5bd9a540482449f645992830134bf807ab | BLOODALCHEMY payload file (graphics-hook\_config.bin) | 

<!-- section: 9 | MITRE ATT&CK -->

## MITRE ATT&CK

| Table 2. MITRE ATT&CK tactics and techniques described in this report |  |  | 
|---|---|---|
| **Tactic** | **Technique** | **Observables** | 
| Resource Development | T1588.007 – Obtain Capabilities: Artificial Intelligence | Used the ARTEX agent framework to conduct intrusions | 
| Initial Access | T1190 – Exploit Public-Facing Application | Exploited SAML, XXE | 
| Initial Access | T1078 – Valid Accounts | Used stolen VPN configurations and leaked credentials | 
| Initial Access | T1133 – External Remote Services | Connected to internal networks via VPN | 
| Execution | T1651 – Cloud Administration Command | Issued commands to instances via a cloud systems manager | 
| Persistence | T1505.003 – Server Software Component: Web Shell | Deployed JSP and PHP web shells | 
| Privilege Escalation | T1134.001 – Access Token Manipulation: Token Impersonation/Theft | Abused resource-based constrained delegation to impersonate privileged users | 
| Defense Evasion | T1574.001 – Hijack Execution Flow: DLL | Executed the BLOODALCHEMY loader DLL via a legitimate, renamed binary | 
| Defense Evasion | T1036.005 – Masquerading: Match Legitimate Resource Name or Location | Renamed a legitimate GameHook binary as svchost.exe | 
| Credential Access | T1552.005 – Unsecured Credentials: Cloud Instance Metadata API | Queried the metadata service via XXE to obtain cloud role credentials | 
| Credential Access | T1555 – Credentials from Password Stores | Read LAPS passwords | 
| Credential Access | T1606.002 – Forge Web Credentials: SAML Tokens | Submitted unsigned SAML assertions | 
| Credential Access | T1606 – Forge Web Credentials | Forged a mail server administrator token with unrotated keys | 
| Credential Access | T1110.003 – Brute Force: Password Spraying | Password-sprayed government, think tank, and corporate accounts | 
| Discovery | T1518.001 – Software Discovery: Security Software Discovery | Inventoried endpoint sensor coverage | 
| Collection | T1114.002 – Email Collection: Remote Email Collection | Read mailboxes on a compromised mail server | 
| Command and Control | T1090.003 – Proxy: Multi-hop Proxy | Routed traffic through Tor, SOCKS proxies, and a compromised relay | 
| Command and Control | T1572 – Protocol Tunneling | Tunneled traffic via Chisel and SoftEther | 

<sup>1</sup> https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/

<sup>2</sup> https://www.elastic.co/security-labs/threat-command/disclosing-the-bloodalchemy-backdoor
