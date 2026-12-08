---
type: cti-source
source_kind: web-clipping
citekey: talos2026artexandbeyond
short_name: "Cisco Talos: ARTEX and beyond (2026)"
title: "ARTEX and beyond: AI-enabled penetration testing platforms"
publisher: "Cisco Talos"
authors: []
published: "2026-11-13"
report_type: "framework/whitepaper"
period_covered: "July 2026 (ARTEX release) to November 2026; VAPOR PANDA campaign from 17 October 2026"
source: "https://blog.talosintelligence.com/artex-and-beyond/"
clipped: "2026-11-16"
clipper_published: "2026-11-13"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["financial services", "cryptocurrency", "government", "telecommunications", "defense", "pharmaceuticals", "semiconductors", "nuclear", "technology"]
regions: ["South Korea", "Southeast Asia", "multiple regions (at least 14 countries in the VAPOR PANDA campaign)"]
threat_actors: ["VAPOR PANDA", "Storm-0940", "Storm-3358", "Unidentified Chinese-speaking threat group (South Korean financial targets)", "Unidentified criminal threat actors (Check Point Research)"]
malware_tools: ["ARTEX", "Hephaestus", "PentAGI", "HexStrike AI", "norma (agentic harness used in ARTEX)", "ScopeWeaver", "AntiFox", "CyberStrikeAI", "ScopeSentry", "VShell", "AdaptixC2", "GoPhish", "Fscan", "Nessus", "Interactsh", "Acunetix", "Net Proxy Server (NPS)", "Mimikatz", "Cobalt Strike", "Chisel", "WISP", "BLOODALCHEMY", "Volta Infostealer", "nmap", "nuclei"]
vulnerabilities: []
protocols_technologies: ["Model Context Protocol (MCP)", "Telegram", "Censys", "Shodan", "Microsoft 365", "Microsoft Graph", "Azure Key Vault", "AWS S3, CloudWatch and Cognito", "public GitHub repositories", "ConnectWise application credentials", "Claude Code", "VS Code"]
tags: ["clippings", "ai-pentest-frameworks", "hephaestus", "attack-chain-automation", "in-the-wild", "censys", "shodan", "residential-proxies", "captcha-bypass", "pentagi", "hexstrike", "mcp", "telegram", "exposure", "framework-types", "artex", "vapor-panda", "storm-0940", "storm-3358", "china-nexus", "cybercrime", "attribution", "adoption", "initial-access", "credential-access", "cloud-abuse", "github-secrets", "password-spraying", "azure", "aws", "ttps", "scopeweaver", "antifox", "cyberstrikeai", "vshell", "adaptixc2", "fscan", "cobalt-strike", "infrastructure", "c2", "defence", "recommendations", "autonomy", "forecast", "containment", "edr", "mfa"]
key_findings: 6
quotes_verified: "36/36 quotes in this brief matched verbatim at the cited location (2026-11-16)"
status: draft
brief_created: 2026-11-16
---
# Agent brief: ARTEX and beyond: AI-enabled penetration testing platforms

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [talos2026artexandbeyond, §N] or "talos2026artexandbeyond.md, §N", and give the URL (https://blog.talosintelligence.com/artex-and-beyond/) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** Cisco Talos · **Author:** not stated · **Published:** 2026-11-13 · **Clipped:** 2026-11-16 · **Type:** framework/whitepaper · **URL:** https://blog.talosintelligence.com/artex-and-beyond/

## One-line takeaway

Cisco Talos says AI-enabled penetration testing frameworks are now used in the wild to automate whole attack chains, and ARTEX, released in July 2026, has been taken up by cybercriminals and China-nexus actors and sits alongside dozens of other offensive tools on its associated infrastructure.

## Summary

Cisco Talos reports growing in-the-wild use of AI-enabled penetration testing frameworks that chain reconnaissance, vulnerability testing and follow-on actions, and that call on outside services such as Censys, Shodan, CAPTCHA bypass, leaked-credential services, residential proxies and hash cracking. Talos describes several flavours: Hephaestus (Telegram-controlled command line tool), PentAGI (web interface, more than 700 reachable instances) and HexStrike AI (MCP integration). The post then focuses on ARTEX, an open-source framework published on GitHub in July 2026 with a planner agent, worker agents and a shared graph. Talos summarises reporting from CrowdStrike, Microsoft, Check Point, Datadog and Dosu on China-nexus and financially motivated actors, including VAPOR PANDA, Storm-0940 and Storm-3358. Talos found more than 2,500 ARTEX-associated C2 IP addresses and lists 16 tools seen on them, including VShell, AdaptixC2, FScan and Cobalt Strike, while cautioning that co-occurrence is not proof of use. Recommendations stress fundamentals: MFA, secret hygiene, least privilege, EDR tamper protection and fast containment. Coverage, rule and IOC sections are product detection lists and are not recorded as findings.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. Talos says AI-enabled penetration testing frameworks are already used in the wild to automate the whole attack chain, leaning on free tools and on commercial or underground services.

- **Evidence status:** Asserted only · **Sections:** §0 · **Section:** Lead
- **Detail:** The frameworks chain reconnaissance, vulnerability testing and follow-on actions, lowering the skill needed and speeding intrusions. Hephaestus is the named example of full chain automation using mapping, CAPTCHA, leaked-credential, proxy and hash-cracking services.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Cisco Talos is tracking the growing in-the-wild usage of AI-enabled penetration testing frameworks." (§0) — Talos states the frameworks are in real-world use
  - "but also take advantage of internet mapping services like Censys and Shodan, CAPTCHA bypass services, credential leak management services, residential proxies, and even hash cracking services." (§0) — external services the frameworks automate and chain
  - "AI-enabled penetration testing and red team frameworks can automate and chain reconnaissance, vulnerability testing, and follow-on actions, lowering the skill threshold for attackers and accelerating intrusions when the tools are misused." (§0) — stated effect on attacker skill and speed
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** ai-pentest-frameworks, hephaestus, attack-chain-automation, in-the-wild, censys, shodan, residential-proxies, captcha-bypass

### F2. The frameworks come in different flavours: Hephaestus is a Telegram-controlled command line tool, PentAGI has a web interface and many exposed instances, and HexStrike AI plugs into MCP clients.

- **Evidence status:** Asserted only · **Sections:** §0 · **Section:** Lead
- **Detail:** Hephaestus deploys from a single script on a VPS. Talos found more than 700 reachable PentAGI instances on the internet. HexStrike AI works with clients such as Claude Code and VS Code, or any MCP-capable client.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Some, like Hephaestus, are command line tools which can be deployed with a single script on a VPS and are completely controllable via Telegram." (§0) — Hephaestus deployment and control model
  - "Talos found more than 700 instances of currently reachable PentAGI instances on the internet." (§0) — scale of exposed PentAGI deployments
  - "HexStrike AI integrates with many different clients like Claude Code, VS Code, or any other client that supports MCP." (§0) — HexStrike AI integrates through MCP clients
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** hephaestus, pentagi, hexstrike, mcp, telegram, exposure, framework-types

### F3. ARTEX is an open-source planner-and-worker agent framework published in July 2026 that criminal and China-nexus actors adopted within weeks, including VAPOR PANDA, Storm-0940 and Storm-3358.

- **Evidence status:** Partially supported · **Sections:** §2, §3 · **Section:** ARTEX; Threat actors leveraging ARTEX in offensive campaigns
- **Detail:** Talos summarises other vendors' reporting: VAPOR PANDA used ARTEX against more than 200 organisations in at least 14 countries, Storm-0940 targeted more than 2,250 Microsoft 365 tenants, and Storm-3358 targeted Southeast Asian financial organisations. Outcomes range from failed attempts to confirmed compromise and data exfiltration.
- **Source's confidence language:** Talos attributes much of this to other vendors; for the unidentified Chinese-speaking group, CrowdStrike "assessed with moderate confidence" it was Chinese-speaking and financially motivated
- **Supporting:**
  - "ARTEX is an AI-enabled penetration testing framework developed under the pseudonym Autumn-27 and published on GitHub in July 2026." (§2) — origin and release date of ARTEX
  - "An operator gives it a target and objective, a planner agent breaks the objective into tasks, worker agents perform them using security tools, and the framework records assets, findings, and progress in a shared graph." (§2) — ARTEX architecture
  - "Public reporting (referenced below) and Talos observations indicate ARTEX is largely used by financially motivated cybercriminals and threat actors with a China nexus." (§3) — who is using ARTEX
  - "The actor used ARTEX against more than 200 organizations in at least 14 countries, with targets that included government ministries, telecommunications providers, and organizations in the defense, pharmaceutical, semiconductor, nuclear, and financial sectors." (§3) — scale of the VAPOR PANDA campaign
- **Contradicting / qualifying:**
  - "The archive did not contain the ARTEX executable or source tree, so these artifacts support an association with an ARTEX environment but do not, by themselves, prove that the complete framework was present or used in a successful attack." (§3) — Talos qualifies its own evidence for one campaign
  - "Reported outcomes vary from unsuccessful attempts to confirmed compromise and data exfiltration." (§3) — not every campaign succeeded
- **Tags:** artex, vapor-panda, storm-0940, storm-3358, china-nexus, cybercrime, attribution, adoption

### F4. ARTEX acts as an orchestration layer for fast, parallel reconnaissance and intrusion, turning exposed credentials and application weaknesses into cloud access and data theft, with behaviour that varies by campaign.

- **Evidence status:** Supported · **Sections:** §3, §4.1, §4.2 · **Section:** Observed tactics, techniques, and procedures; Threat actors leveraging ARTEX in offensive campaigns
- **Detail:** Reported steps include password spraying, searching public GitHub repositories for secrets, abuse of AWS and Microsoft 365 identities, web shells and RATs. One agent went from GitHub search to Azure Key Vault exfiltration in five minutes. Talos says actor-specific actions are not default ARTEX behaviour.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Operators typically set the objective and provided limited direction, while agents adapted their approach to the target." (§4.1) — low operator involvement after the objective is set
  - "Reported initial access methods in ARTEX campaigns include password spraying, exposed or stolen credentials, and exploitation of application and authorization flaws." (§4.1) — initial access methods reported
  - "In one case, the agent moved from searching GitHub to exfiltrating data from Azure Key Vault within five minutes." (§3) — speed from exposed secret to cloud data theft
  - "Microsoft reports Storm-3358 deploying WISP, VShell, and AdaptixC2 for persistence and lateral movement." (§4.2) — follow-on tooling in one actor's campaign
- **Contradicting / qualifying:**
  - "Of note, these actions are actor-specific examples rather than default ARTEX behavior." (§4.2) — post-compromise behaviours are not built into ARTEX
  - "The resulting behaviors vary by campaign and should not be treated as a single fixed playbook." (§4.1) — no single ARTEX procedure to rely on
- **Tags:** artex, initial-access, credential-access, cloud-abuse, github-secrets, password-spraying, azure, aws, ttps

### F5. Talos found more than 2,500 ARTEX-associated C2 IP addresses and lists 16 tools seen on them, including ARTEX derivatives, other AI frameworks and standard C2 and scanning tools.

- **Evidence status:** Partially supported · **Sections:** §2, §5 · **Section:** ARTEX; Concurrent tooling observed on ARTEX-associated infrastructure
- **Detail:** The list includes ScopeWeaver, AntiFox, CyberStrikeAI, PentAGI, VShell, Fscan, AdaptixC2, Mimikatz and Cobalt Strike. ARTEX has no bundled C2, but MCP lets operators add any compatible tool server.
- **Source's confidence language:** Talos says co-occurrence "does not confirm with certainty" that ARTEX invoked each tool or that one actor operated them all
- **Supporting:**
  - "Talos identified more than 2,500 ARTEX-associated C2 IP addresses, then analyzed the tools observed on those systems and compared their observation periods with ARTEX." (§5) — basis and scale of the co-occurrence analysis
  - "ScopeWeaver: A localized derivative of ARTEX, rebranded and translated into English and Korean" (§5) — most frequently co-observed tool is an ARTEX fork
  - "This explains why we have observed multiple instances of ARTEX being deployed alongside tools such as VShell, GoPhish, and AdaptixC2." (§2) — ARTEX is paired with separate C2 and phishing tools
- **Contradicting / qualifying:**
  - "Although co-occurrence does not confirm with certainty that ARTEX invoked each tool or that all were operated by the same actor, this list can help prioritize defenses against potential ARTEX-associated activity." (§5) — list shows co-presence, not proven use by ARTEX
- **Tags:** artex, scopeweaver, antifox, cyberstrikeai, pentagi, vshell, adaptixc2, fscan, cobalt-strike, infrastructure, c2

### F6. Talos expects these frameworks to move towards autonomous lateral movement, data exfiltration and ransomware, and advises defenders to focus on fundamentals and fast containment because human response may be too slow.

- **Evidence status:** Asserted only · **Sections:** §1, §6 · **Section:** AI-enabled frameworks: A new reality; Recommendations
- **Detail:** The Volta Infostealer's victim prioritisation is cited as a precursor. Recommendations cover monitoring, MFA and rate limits, EDR tamper protection, secret scanning, least privilege, cloud hardening and containment procedures.
- **Source's confidence language:** "highly likely" for future chains ending in autonomous exfiltration and ransomware; "most likely" for autonomous lateral movement
- **Supporting:**
  - "It is highly likely that future attack chains involving these frameworks will culminate in data exfiltration and ransomware activation, all being done autonomously by one of these frameworks." (§1) — Talos forecast of end-to-end autonomy
  - "These frameworks work at speeds that can make it impossible for human operators to identify, assess and react in time to disrupt the attack." (§1) — containment challenge from machine-speed activity
  - "Defenders should focus on fundamentals that limit the speed and scale of attacks, reduce exposure, protect credentials and cloud identities, and quickly detect suspicious activity." (§6) — overall defensive stance recommended
  - "Enable endpoint detection and response (EDR) tamper protection and sensor health monitoring, alert on service or configuration changes, and retain independent telemetry to investigate attempted defense evasion, as ARTEX has demonstrated EDR bypass capabilities." (§6) — EDR bypass is a stated ARTEX concern
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** defence, recommendations, autonomy, forecast, containment, edr, mfa, artex

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Reachable PentAGI instances | more than 700 | §0 | "Talos found more than 700 instances of currently reachable PentAGI instances on the internet." |
| VAPOR PANDA targets | more than 200 organisations, at least 14 countries | §3 | "The actor used ARTEX against more than 200 organizations in at least 14 countries" |
| VAPOR PANDA confirmed post-compromise | nine organisations, plus at least 12 with credential scanning or spraying | §3 | "CrowdStrike confirmed post-compromise activity at nine organizations and reported additional credential-scanning and password-spraying activity against at least 12 others." |
| Storm-0940 downstream tenants | more than 2,250 Microsoft 365 tenants | §3 | "Storm-0940 used ARTEX to accelerate sign-in attempts against more than 2,250 downstream Microsoft 365 tenants" |
| Dosu incident request volume | more than 80,000 requests in 90 minutes | §3 | "Dosu reported that the attacker generated more than 80,000 requests in 90 minutes." |
| ARTEX-associated C2 IP addresses | more than 2,500 | §5 | "Talos identified more than 2,500 ARTEX-associated C2 IP addresses, then analyzed the tools observed on those systems and compared their observation periods with ARTEX." |

## Entities and where they appear

- **Threat actors:** VAPOR PANDA — §3, §4.2; Storm-0940 — §3, §4.1; Storm-3358 — §3, §4.2; Unidentified Chinese-speaking threat group (South Korean financial targets) — §3; Unidentified criminal threat actors (Check Point Research) — §3
- **Malware and tools:** ARTEX — §0, §2, §3, §4.1, §4.2, §5, §7; Hephaestus — §0; PentAGI — §0, §5; HexStrike AI — §0; norma (agentic harness used in ARTEX) — §8; ScopeWeaver — §5; AntiFox — §5; CyberStrikeAI — §5; ScopeSentry — §5; VShell — §2, §4.2, §5, §10; AdaptixC2 — §2, §4.2, §5, §9; GoPhish — §2, §5; Fscan — §5, §11; Nessus — §5; Interactsh — §5; Acunetix — §5, §7; Net Proxy Server (NPS) — §5; Mimikatz — §5, §7; Cobalt Strike — §5, §7; Chisel — §5; WISP — §4.2; BLOODALCHEMY — §4.2; Volta Infostealer — §1; nmap — §0; nuclei — §0
- **Protocols and technologies:** Model Context Protocol (MCP), Telegram, Censys, Shodan, Microsoft 365, Microsoft Graph, Azure Key Vault, AWS S3, CloudWatch and Cognito, public GitHub repositories, ConnectWise application credentials, Claude Code, VS Code
- **Sectors:** financial services, cryptocurrency, government, telecommunications, defense, pharmaceuticals, semiconductors, nuclear, technology
- **Regions:** South Korea, Southeast Asia, multiple regions (at least 14 countries in the VAPOR PANDA campaign)

## Section map

| Section | Heading |
|---|---|
| 0 | Lead |
| 1 | AI-enabled frameworks: A new reality |
| 2 | ARTEX |
| 3 | Threat actors leveraging ARTEX in offensive campaigns |
| 4.1-4.2 | Observed tactics, techniques, and procedures |
| 5 | Concurrent tooling observed on ARTEX-associated infrastructure |
| 6 | Recommendations |
| 7-11 | Coverage (ARTEX, AdaptixC2, VShell, FScan detection lists) |
| 12-15 | IOCs and Integrated Coverage |

## Limitations stated by the source

- "Although co-occurrence does not confirm with certainty that ARTEX invoked each tool or that all were operated by the same actor, this list can help prioritize defenses against potential ARTEX-associated activity." (§5)
- "The archive did not contain the ARTEX executable or source tree, so these artifacts support an association with an ARTEX environment but do not, by themselves, prove that the complete framework was present or used in a successful attack." (§3)
- "Of note, these actions are actor-specific examples rather than default ARTEX behavior." (§4.2)
- "ARTEX activity may generate varied requests and rapid retries, but tool signatures and user agents can change and should be treated as supporting indicators rather than definitive attribution." (§4.1)

## Quotes worth keeping

- "One such framework making waves, ARTEX, has enabled threat actors to scale offensive operations, compressing work that may have previously taken skilled teams hours or days into activity that can unfold at machine speed." (§0)
- "Their evolution will most likely include autonomous lateral movement followed by data identification and exfiltration." (§1)
- "It was designed for authorized security testing, but recent public reporting documented its use in both criminal and targeted intrusion campaigns within weeks of its release." (§2)
- "It is important to note that ARTEX is not natively bundled with any traditional command-and-control (C2) framework, though the Model Context Protocol (MCP) extensibility layer means any compatible tool server can be added by an operator." (§2)
- "its release as open-source software, followed by the continued availability of forks and copies, almost certainly facilitated adoption across different actor groups." (§3)

## Analyst notes (Claude's judgement, not the source's)

My judgement: this is a vendor advisory that mostly summarises other vendors' reporting (CrowdStrike, Microsoft, Check Point, Datadog, Dosu) and adds Talos infrastructure observations, so the campaign claims are second-hand and the in-the-wild framing in the lead (Hephaestus, PentAGI, HexStrike) is asserted without data beyond the 700 PentAGI count. The tool co-occurrence list rests on more than 2,500 C2 IPs but Talos itself says it does not prove ARTEX invoked the tools. The coverage, Snort, ClamAV and IOC sections are product detection lists and were not used for findings; the IOC list sits in a linked GitHub repository and was not captured. No ATT&CK IDs are printed in the text, so attack_techniques is empty.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 0 | Lead -->

Cisco Talos is tracking the growing in-the-wild usage of AI-enabled penetration testing frameworks. AI-enabled penetration testing and red team frameworks can automate and chain reconnaissance, vulnerability testing, and follow-on actions, lowering the skill threshold for attackers and accelerating intrusions when the tools are misused. Talos has seen full automation of the attack chain by these frameworks, which not only use free and open-source tools, like nmap and nuclei, but also take advantage of internet mapping services like Censys and Shodan, CAPTCHA bypass services, credential leak management services, residential proxies, and even hash cracking services. This is the case of Hephaestus, which we mentioned in our previous report.

Although these frameworks all have the same purpose, they come in different flavors. Some, like Hephaestus, are command line tools which can be deployed with a single script on a VPS and are completely controllable via Telegram.

PentAGI has a web interface to monitor the agent activity with a full attack chain graph design and monitoring. Talos found more than 700 instances of currently reachable PentAGI instances on the internet. HexStrike AI integrates with many different clients like Claude Code, VS Code, or any other client that supports MCP.

One such framework making waves, ARTEX, has enabled threat actors to scale offensive operations, compressing work that may have previously taken skilled teams hours or days into activity that can unfold at machine speed.

Talos’ analysis of ARTEX-associated IP addresses identified a diverse set of tools concurrently present on that infrastructure, reinforcing ARTEX’s role in a broader and varied threat environment.

<!-- section: 1 | AI-enabled frameworks: A new reality -->

# AI-enabled frameworks: A new reality

Before we delve into ARTEX, it is clear that these frameworks are the new reality. Their evolution will most likely include autonomous lateral movement followed by data identification and exfiltration. The precursor of this can already be seen in the victim prioritization of the Volta Infostealer, described in detail in this Talos report. It is highly likely that future attack chains involving these frameworks will culminate in data exfiltration and ransomware activation, all being done autonomously by one of these frameworks.

Such evolutions present new challenges to defenders:

- It reduces the time it takes to detect a compromise without any known indicators of compromise (IOCs). We provide guidance to help overcome this challenge in the Recommendations section.
- After malicious activity is identified, it is crucial to contain the incidents. These frameworks work at speeds that can make it impossible for human operators to identify, assess and react in time to disrupt the attack.

These frameworks make mitigation and containment, along with a battle-tested cybersecurity incident response plan, imperative for organizations' resiliency. Defenders using AI can be a force multiplier to provide much-needed improvements, both in the speed and scale of response to such attacks.

<!-- section: 2 | ARTEX -->

# ARTEX

ARTEX is an AI-enabled penetration testing framework developed under the pseudonym Autumn-27 and published on GitHub in July 2026. An operator gives it a target and objective, a planner agent breaks the objective into tasks, worker agents perform them using security tools, and the framework records assets, findings, and progress in a shared graph. ARTEX can use different large language models (LLMs) and requires relatively little operator input after a task begins. It was designed for authorized security testing, but recent public reporting documented its use in both criminal and targeted intrusion campaigns within weeks of its release.

It is important to note that ARTEX is not natively bundled with any traditional command-and-control (C2) framework, though the Model Context Protocol (MCP) extensibility layer means any compatible tool server can be added by an operator. This explains why we have observed multiple instances of ARTEX being deployed alongside tools such as VShell, GoPhish, and AdaptixC2.

<!-- section: 3 | Threat actors leveraging ARTEX in offensive campaigns -->

## Threat actors leveraging ARTEX in offensive campaigns

Multiple threat actors with distinct motives and tradecraft have been associated with ARTEX activity; its release as open-source software, followed by the continued availability of forks and copies, almost certainly facilitated adoption across different actor groups. Public reporting (referenced below) and Talos observations indicate ARTEX is largely used by financially motivated cybercriminals and threat actors with a China nexus.

Observed ARTEX campaigns range from opportunistic scanning and credential theft to targeted intrusions and supply chain activity, with targets spanning financial services, cryptocurrency, government, telecommunications, defense, pharmaceuticals, semiconductors, and technology organizations across multiple regions. Reported outcomes vary from unsuccessful attempts to confirmed compromise and data exfiltration.

*Reported campaigns:*

-  **VAPOR PANDA:** CrowdStrike attributed an espionage campaign (beginning Oct. 17, 2026) leveraging ARTEX to China-nexus actor VAPOR PANDA. The actor used ARTEX against more than 200 organizations in at least 14 countries, with targets that included government ministries, telecommunications providers, and organizations in the defense, pharmaceutical, semiconductor, nuclear, and financial sectors. CrowdStrike confirmed post-compromise activity at nine organizations and reported additional credential-scanning and password-spraying activity against at least 12 others.
- **Storm-0940:** Microsoft attributed ARTEX-driven activity to Storm-0940, who they assess is a “China-state aligned actor”. Following the compromise of ConnectWise application credentials, Storm-0940 used ARTEX to accelerate sign-in attempts against more than 2,250 downstream Microsoft 365 tenants, with follow-on activity involving Microsoft Graph, application credentials, and privilege changes.
- **Storm-3358**: Microsoft also reported financially motivated Storm-3358 activity targeting financial organizations, primarily in Southeast Asia, and describes the cluster as Cambodia-based. Its ARTEX activity included exploitation of public-facing systems and deployment of remote access trojans (RATs). Cisco’s observations for this cluster are in line with Microsoft’s findings. We found IP addresses associated with this cluster conducted asset scanning in October 2026.
- Unidentified Chinese-speaking threat group**:** CrowdStrike reported an unattributed campaign against South Korean financial organizations that resulted in data exfiltration; it assessed with moderate confidence that the actor was Chinese-speaking and financially motivated. Talos separately analyzed actor-associated directories used in these attacks and found ARTEX-related artifacts, including directory listings and prompt history references. The archive did not contain the ARTEX executable or source tree, so these artifacts support an association with an ARTEX environment but do not, by themselves, prove that the complete framework was present or used in a successful attack.
- **Unidentified criminal threat actors:** Check Point Research documented additional criminal operators pursuing goals that included stealing code-signing certificates and gaming-account credentials and attempting cryptocurrency theft.
- **Unattributed ARTEX-associated activity:** Microsoft reported agents using ARTEX to search public GitHub repositories for exposed credentials, including application credentials and AI service API keys, and then use discovered secrets for follow-on activity. In one case, the agent moved from searching GitHub to exfiltrating data from Azure Key Vault within five minutes. Datadog separately observed ARTEX activity in AWS environments involving compromised long-term access keys and public Cognito user pools. The activity included searching cloud logs for financial information and secrets, registering accounts, collecting tokens, and attempting cloud resource enumeration. Datadog did not attribute these observations to a named actor. Finally, Dosu disclosed a separate ARTEX-related incident in which an attacker progressed from account creation and an authorization flaw to access involving integrations, CI, a database, and cloud systems. Dosu reported that the attacker generated more than 80,000 requests in 90 minutes.

<!-- section: 4.1 | Observed tactics, techniques, and procedures -->

## Observed tactics, techniques, and procedures

Across campaigns, ARTEX has served as an orchestration layer for rapid, parallel reconnaissance and intrusion activity, enabling actors to turn exposed credentials or application weaknesses into broader access, persistence, and data theft. Operators typically set the objective and provided limited direction, while agents adapted their approach to the target. The resulting behaviors vary by campaign and should not be treated as a single fixed playbook.

**Planning and reconnaissance:** ARTEX operators provide objectives and may assign tasks across multiple targets; its planner and worker agents can then conduct activities in parallel and record results for subsequent tasks. Check Point’s review of operator consoles found that agents often worked with little interaction after the initial goals were set, while VAPOR PANDA was seen steering agents at selected decision points. Reported reconnaissance includes scanning public-facing applications and services, testing authentication flows, enumerating cloud resources, and searching public code repositories for exposed secrets. ARTEX activity may generate varied requests and rapid retries, but tool signatures and user agents can change and should be treated as supporting indicators rather than definitive attribution.

**Initial access and exploitation**: Reported initial access methods in ARTEX campaigns include password spraying, exposed or stolen credentials, and exploitation of application and authorization flaws. Observed weaknesses that were exploited in these attacks include weak or hardcoded administrative credentials, missing API authentication, insecure direct object references, command injection or template injection vulnerabilities, anonymous file upload and server-side request forgery weaknesses, and lack of defenses against privilege escalation. These observed tactics support that ARTEX can automate the discovery and use of weaknesses in web applications and identity systems, but the specific techniques depend on the target and campaign.

**Credential access and cloud abuse**: Several ARTEX attacks leveraged the discovery or misuse of credentials as a bridge from an initial foothold to cloud resources and downstream systems. For example, agents were observed searching public GitHub repositories for credentials and API keys, then using exposed secrets for follow-on activity, including access to Azure Key Vault. Another campaign included AWS activity involving anonymous S3 requests, compromised long-term access keys, CloudWatch log searches, and public Cognito user pools. In the Cognito activity, agents registered accounts, collected tokens, and attempted AWS resource enumeration. Microsoft’s Storm-0940 reporting describes compromised application credentials being used to access downstream Microsoft 365 tenants and conduct follow-on activity through Microsoft Graph.

<!-- section: 4.2 | Observed tactics, techniques, and procedures (part 2) -->

**Privilege escalation, persistence, and lateral movement**: Observed follow-on behaviors include changes to application permissions, token or credential abuse, access to privileged accounts, and deployment of web shells or RATs. CrowdStrike describes VAPOR PANDA using historical authentication material to forge an administrator token, read mailboxes, and reach an internal network using recovered VPN information. It also reports endpoint-security discovery, web-shell deployment, and use of the BLOODALCHEMY backdoor in other parts of the campaign. Microsoft reports Storm-3358 deploying WISP, VShell, and AdaptixC2 for persistence and lateral movement. Of note, these actions are actor-specific examples rather than default ARTEX behavior.

**Collection, exfiltration, and impact**: As detailed in the above campaigns, threat actor objectives include credential and data theft, financial gain, and supply chain compromise. Observed impacts range from access to cloud secrets and mailbox data to the use of compromised applications to reach connected environments.

<!-- section: 5 | Concurrent tooling observed on ARTEX-associated infrastructure -->

## Concurrent tooling observed on ARTEX-associated infrastructure

ARTEX is an agentic penetration testing platform that can direct and coordinate other security tools as part of its workflows. Talos identified more than 2,500 ARTEX-associated C2 IP addresses, then analyzed the tools observed on those systems and compared their observation periods with ARTEX. The tools below are ordered from most to least frequently observed during overlapping periods. Although co-occurrence does not confirm with certainty that ARTEX invoked each tool or that all were operated by the same actor, this list can help prioritize defenses against potential ARTEX-associated activity.

- **ScopeWeaver**: A localized derivative of ARTEX, rebranded and translated into English and Korean
- **AntiFox**: Delivery-enhanced version of ARTEX, reproduction captured in place and provides easy-to-know kill chain findings
- **CyberStrikeAI**: An AI-based security testing platform that coordinates agents and external tools for automated assessments
- **PentAGI**: An open-source, self-hosted platform that uses multiple AI agents to plan and conduct penetration tests in an isolated environment
- **ScopeSentry**: An asset discovery and vulnerability scanning platform developed by the same pseudonymous author as ARTEX
- **VShell**: A cross-platform C2 framework primarily used for post-exploitation activities and often compared to Cobalt Strike, given overlapping offensive capabilities
- **Nessus**: Tenable’s vulnerability assessment scanner, used to identify vulnerabilities and configuration issues across systems and networks
- **Interactsh**: ProjectDiscovery’s open-source tool for detecting out-of-band interactions that can reveal vulnerabilities triggered by external callbacks
- **Acunetix**: An automated web application security scanner that crawls websites and tests for vulnerabilities
- **Fscan**: An open-source internal network security scanner
- **Net Proxy Server (NPS)**: An open-source proxy and tunneling server designed to provide access to services behind a network boundary
- **AdaptixC2**: An extensible C2 and post-exploitation framework intended for authorized red team assessments
- **Mimikatz**: An open-source post-exploitation tool used to extract plaintext passwords, hashes, PIN codes, and Kerberos tickets from Windows memory
- **Cobalt Strike**: Fortra’s commercial adversary-simulation and red team platform, which includes capabilities for post-exploitation activity
- **Gophish**: An open-source platform for conducting and tracking phishing simulations
- **Chisel**: An open-source TCP/UDP tunneling tool that transports connections over HTTP and secures them with SSH; it can also relay traffic through proxy or reverse-tunnel configurations

<!-- section: 6 | Recommendations -->

## Recommendations

For frameworks that pursue operator-defined objectives through adaptable workflows and supporting tools, associated activity can vary by target and operator. Defenders should focus on fundamentals that limit the speed and scale of attacks, reduce exposure, protect credentials and cloud identities, and quickly detect suspicious activity.

- **Monitor for rapid, unusual activity**: Correlate authentication, cloud API, and endpoint logs to detect high-volume requests, unfamiliar applications, token use, and privilege changes.
- **Harden public-facing systems**: Patch promptly, remove default credentials, and test authentication and authorization controls.
- **Defend against credential attacks**: Require multi-factor authentication (MFA) for remote and privileged access; apply rate limits and alert on password-spraying patterns.
- **Harden endpoint detection**: Enable endpoint detection and response (EDR) tamper protection and sensor health monitoring, alert on service or configuration changes, and retain independent telemetry to investigate attempted defense evasion, as ARTEX has demonstrated EDR bypass capabilities.
- **Protect exposed secrets**: Scan public code repositories for credentials and API keys; revoke and rotate any exposed secrets immediately.
- **Limit identity and application privileges**: Apply least privilege to service accounts and applications, restrict user consent, and review permission or role changes.
- **Secure cloud resources**: Disable unnecessary public or anonymous access and review storage, identity, and secrets services for exposure.
- **Detect post-compromise activity swiftly**: Maintain endpoint and network detections for web shells, remote access tools, C2 traffic, and lateral movement; treat tool signatures as leads, not the sole detection method.
- **Prepare for fast containment**: Have procedures ready to revoke credentials and tokens, disable suspicious applications, and isolate affected systems.

<!-- section: 7 | Coverage -->

# Coverage

ARTEX is an orchestration framework that malicious actors can use to leverage extant offensive tools at scale and speed. Talos provides coverage for many of the most commonly observed tools we've seen deployed, including older ones such as Mimikatz, Cobalt Strike, and Acunetix. While an exhaustive list of coverage for these tools would be impractical given the length, please refer to this sample list of Snort and ClamAV coverage, which demonstrates some of the ways we would detect dual-use tooling associated with ARTEX. Talos will continue to monitor ARTEX-enabled attacks for novel tool deployment.

<!-- section: 8 | ARTEX -->

### ARTEX

Snort 3: 7:78, 7:77, 7:76

Snort 2: 1:67496, 1:67495, 1:67494

Note: 7:78 and 1:67496 are released as POLICY rules (disabled by default). These rules detect artifacts related to norma, the agentic harness framework being used in Artex. Customers can turn these on only if they intend to detect norma.

<!-- section: 9 | AdaptixC2 -->

### AdaptixC2

Snort

- 301461-301462, 66200

ClamAV

- Multios.Trojan.AdaptixC2-10058665-0
- Win.Malware.Adaptixc-10058672-0
- Win.Trojan.AdaptixC2-10058663-0

<!-- section: 10 | VShell -->

### VShell

Snort

- 64601-64609
- 301149-301151

ClamAV

- Unix.Downloader.VShell-10059152-0
- Unix.Malware.Vshell-10044416-0

<!-- section: 11 | FScan -->

### FScan

Snort

- 61106-61152

ClamAV

- Multios.Tool.fscan-10041752-1
- Multios.Tool.fscan-9976167-5



<!-- section: 12 | IOCs -->

# IOCs

IOCs related to these threats are available in our GitHub repository here.

<!-- section: 13 | Integrated Coverage -->

### Integrated Coverage

<!-- section: 14 | Network Security -->

##### Network Security

Network Intrusion Prevention

<!-- section: 15 | Malware Defense -->

##### Malware Defense

Antivirus