---
type: cti-source
source_kind: web-clipping
citekey: zscaler2026artexkoreanfinance
short_name: "Zscaler: ARTEX against South Korean finance (2026)"
title: "Threat Actor Abuses Agentic AI Pentesting Framework to Target South Korean Financial Institutions"
publisher: "Zscaler ThreatLabz"
authors: []
published: "2026-10-14"
report_type: "vendor research blog"
period_covered: "campaign first observed late September 2026"
source: "https://www.zscaler.com/blogs/security-research/threat-actor-abuses-agentic-ai-pentesting-framework-target-south-korean"
clipped: "2026-11-06"
clipper_published: "2026-10-14"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["financial services"]
regions: ["South Korea"]
threat_actors: ["Unnamed financially motivated, Chinese-speaking threat actor"]
malware_tools: ["ARTEX", "Claude Code", "DeepSeek v4.1-flash (LLM backend)", "Zhipu AI GLM-5.3 (LLM backend)", "SpaceXAI Grok 4.6 (LLM backend)"]
vulnerabilities: ["SQL injection in peripheral web applications (no CVE given)", "Authentication bypass in peripheral web applications (no CVE given)"]
protocols_technologies: ["LLM APIs (api.anthropic.com, api.deepseek.com, open.bigmodel.cn, api.x.ai)", "customer-facing inquiry portals", "employee-facing mobile application backends", "HTTPS", "Telegram", ".aspx / .jsp web shells (potential)"]
tags: ["clippings", "victimology", "financial-sector", "south-korea", "data-theft", "timeline", "attribution", "financially-motivated", "chinese-speaking", "grouping", "initial-access", "autonomy", "web-applications", "sqli", "auth-bypass", "tradecraft", "models", "harness", "claude-code", "deepseek", "monetisation", "tool-facts", "architecture", "developer", "takedown", "forks", "guardrails", "blocklist", "scope-controls"]
key_findings: 6
quotes_verified: "18/18 quotes in this brief matched verbatim at the cited location (2026-11-06)"
status: draft
brief_created: 2026-11-06
---
# Agent brief: Threat Actor Abuses Agentic AI Pentesting Framework to Target South Korean Financial Institutions

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [zscaler2026artexkoreanfinance, §N] or "zscaler2026artexkoreanfinance.md, §N", and give the URL (https://www.zscaler.com/blogs/security-research/threat-actor-abuses-agentic-ai-pentesting-framework-target-south-korean) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** Zscaler ThreatLabz · **Author:** not stated · **Published:** 2026-10-14 · **Clipped:** 2026-11-06 · **Type:** vendor research blog · **URL:** https://www.zscaler.com/blogs/security-research/threat-actor-abuses-agentic-ai-pentesting-framework-target-south-korean

## One-line takeaway

Zscaler ThreatLabz says a financially motivated, Chinese-speaking actor configured ARTEX with DeepSeek, GLM and Grok backends to break into peripheral web apps at several South Korean financial firms and steal PII on about 67,000 people, then used Claude Code to plan how to sell it.

## Summary

Zscaler ThreatLabz reports a campaign, first seen in late September 2026, in which one threat actor used the open-source agentic pentest framework ARTEX against multiple South Korean financial firms and exfiltrated PII belonging to about 67,000 people. ThreatLabz assesses with moderate confidence that the actor is financially motivated and Chinese-speaking; it gives no tracking name. ARTEX agents found and probed peripheral internet-facing web apps (customer inquiry portals, employee mobile app backends), not core banking, then exploited SQL injection and authentication bypass. The operator set DeepSeek v4.1-flash as the primary model, with Zhipu AI GLM-5.3 and SpaceXAI Grok 4.6 for supplementary reasoning. After the theft, the actor used Claude Code sessions to ask how to sell the data and to find Korean-language Telegram channels. The blog describes ARTEX as a harness with planner, worker and reporting components, developed by "Autumn-27", and notes its default blocklist excluded government and university targets but not financial institutions. After public disclosure the developer made the project closed source, though copies and forks may persist. The post gives no IOCs beyond behavioural indicators and no methodology.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. A threat actor abused ARTEX against multiple South Korean financial firms from late September 2026 and exfiltrated PII belonging to approximately 67,000 individuals.

- **Evidence status:** Asserted only · **Sections:** §2, §4 · **Section:** Introduction; How it Works
- **Detail:** Stolen records included full names, phone numbers, annual income and loan limits, which ThreatLabz says could support later fraud and social engineering. The firms are not named or counted.
- **Source's confidence language:** not stated
- **Supporting:**
  - "First observed in late September 2026, the campaign affected multiple South Korean financial firms and resulted in the exfiltration of personally identifiable information (PII) belonging to approximately 67,000 individuals." (§2) — Gives timeline, victim sector, country and data volume
  - "Stolen records included full names, phone numbers, annual income figures, and loan limits. This information could support subsequent financial fraud and social engineering." (§4) — Specifies data types stolen and likely downstream use
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** victimology, financial-sector, south-korea, data-theft, timeline

### F2. ThreatLabz assesses with moderate confidence that the campaign is the work of a financially motivated, Chinese-speaking threat actor.

- **Evidence status:** Partially supported · **Sections:** §2, §4 · **Section:** Introduction
- **Detail:** No tracking name, cluster name or overlap with other vendors' clusters is given. The monetisation planning (selling the PII via Telegram) is consistent with the financial-motive call, but the post does not explain the basis for the Chinese-speaking judgement.
- **Source's confidence language:** assesses with moderate confidence
- **Supporting:**
  - "ThreatLabz assesses with moderate confidence that the campaign is the work of a financially motivated, Chinese-speaking threat actor." (§2) — The attribution statement and its confidence level
  - "The threat actor used Claude Code sessions to seek advice on selling stolen South Korean financial PII and to locate Korean-language Telegram channels used to sell stolen data." (§4) — Monetisation activity backs the financial motive
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** attribution, financially-motivated, chinese-speaking, grouping

### F3. ARTEX agents autonomously identified, probed and exploited peripheral internet-facing web applications outside core banking, using SQL injection and authentication bypass.

- **Evidence status:** Partially supported · **Sections:** §2, §4, §8 · **Section:** How it Works; Conclusion
- **Detail:** Targets were customer-facing inquiry portals and employee-facing mobile application backends. The conclusion frames ARTEX more softly as having 'supported' reconnaissance and exploitation, so the human/AI split is not quantified.
- **Source's confidence language:** not stated
- **Supporting:**
  - "ARTEX agents autonomously identified and probed peripheral internet-facing web applications outside the institutions’ core banking infrastructure, including customer-facing inquiry portals and employee-facing mobile application backends." (§4) — States autonomous recon and the peripheral targets
  - "LLM-driven agents identified and exploited vulnerabilities including SQL injection and authentication bypass in the peripheral web applications to gain unauthorized access." (§4) — Names the exploited vulnerability classes
- **Contradicting / qualifying:**
  - "The threat actor used ARTEX to support reconnaissance and exploitation in targeting South Korean financial institutions." (§8) — Frames ARTEX as supporting the actor, not fully autonomous
- **Tags:** initial-access, autonomy, web-applications, sqli, auth-bypass, tradecraft

### F4. The operator configured ARTEX with DeepSeek v4.1-flash as the primary LLM backend and Zhipu AI GLM-5.3 and SpaceXAI Grok 4.6 for supplementary reasoning, and separately used Claude Code for monetisation planning.

- **Evidence status:** Supported · **Sections:** §3.2, §4, §5, §7 · **Section:** Threat Details; How it Works; ARTEX architecture and agent workflow
- **Detail:** This is the operator-specific harness configuration: ARTEX did the intrusion work on non-Anthropic models, while Claude Code sessions were used after the theft to ask about selling the data and finding Korean-language Telegram channels. Defenders are told to watch for calls to api.anthropic.com, api.deepseek.com, open.bigmodel.cn and api.x.ai.
- **Source's confidence language:** not stated
- **Supporting:**
  - "The harness supported multiple LLM backends. In this campaign, the threat actor configured ARTEX to use the services listed in Table 1." (§5) — Ties the Table 1 backends to this operator's configuration
  - "The threat actor used Claude Code sessions to seek advice on selling stolen South Korean financial PII and to locate Korean-language Telegram channels used to sell stolen data." (§4) — Shows a second harness (Claude Code) used for monetisation
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** models, harness, claude-code, deepseek, monetisation, grouping

### F5. ARTEX is an open-source agentic pentest framework released on GitHub by the developer "Autumn-27" that uses a harness with planner, worker and reporting components, and was made closed source after the abuse was disclosed.

- **Evidence status:** Supported · **Sections:** §2, §3.2, §5 · **Section:** Threat Details; ARTEX architecture and agent workflow
- **Detail:** The harness feeds task state and prior results to the model, which picks the next action for a worker to run. ThreatLabz says copies and forks may still circulate after the closure.
- **Source's confidence language:** not stated
- **Supporting:**
  - "ARTEX is an agentic penetration testing framework originally released on GitHub by the developer "Autumn-27"." (§3.2) — Names the developer and original distribution channel
  - "The planner divides the engagement into tasks, while worker agents execute tools and store findings, and the reporting component generates a report containing validated findings." (§5) — Describes the internal component architecture
  - "Following public disclosure of the abuse, the ARTEX developer made the project closed source. However, previously downloaded copies and forks may remain available." (§3.2) — Records the takedown and residual fork risk
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** tool-facts, architecture, developer, takedown, forks

### F6. ARTEX's default blocklist restricted targeting of government entities and universities but did not cover financial institutions.

- **Evidence status:** Partially supported · **Sections:** §3.1, §6 · **Section:** ARTEX guardrails and scope controls
- **Detail:** ThreatLabz cites ARTEX source code (shown as a figure not captured in the clipping) and recommends enforcing scope through configuration and code rather than prompts alone.
- **Source's confidence language:** not stated
- **Supporting:**
  - "ARTEX included guardrails intended to restrict targeting of government entities and universities through a default blocklist. However, these restrictions did not extend to financial institutions, as shown in ARTEX’s source code below." (§6) — States blocklist scope and the financial-sector gap
  - "...isolate it from production, avoid storing production credentials in it, and enforce testing scope through configuration and code rather than prompts alone. Review forks before execution." (§3.1) — Recommendation implies prompt-only scoping is weak
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** guardrails, blocklist, tool-facts, scope-controls

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Individuals whose PII was exfiltrated | approximately 67,000 | §2 | "...resulted in the exfiltration of personally identifiable information (PII) belonging to approximately 67,000 individuals." |
| Campaign phases | four | §4 | "The campaign unfolds in four phases from ARTEX-assisted reconnaissance and exploitation to data theft and monetization planning." |

## Entities and where they appear

- **Threat actors:** Unnamed financially motivated, Chinese-speaking threat actor — §2, §3.2, §4, §8
- **Malware and tools:** ARTEX — §1, §2, §3.1, §3.2, §4, §5, §6, §8; Claude Code — §4; DeepSeek v4.1-flash (LLM backend) — §3.2; Zhipu AI GLM-5.3 (LLM backend) — §3.2; SpaceXAI Grok 4.6 (LLM backend) — §3.2
- **Vulnerabilities:** SQL injection in peripheral web applications (no CVE given) — §4; Authentication bypass in peripheral web applications (no CVE given) — §4
- **Attack techniques named:** SQL injection; Authentication bypass; Sequential enumeration against login and search endpoints; Exfiltration of financial PII over HTTPS; Web shell activity (potential)
- **Protocols and technologies:** LLM APIs (api.anthropic.com, api.deepseek.com, open.bigmodel.cn, api.x.ai), customer-facing inquiry portals, employee-facing mobile application backends, HTTPS, Telegram, .aspx / .jsp web shells (potential)
- **Sectors:** financial services
- **Regions:** South Korea

## Section map

| Section | Heading |
|---|---|
| 1 | Title |
| 2 | Introduction |
| 3.1 | Recommendations |
| 3.2 | Threat Details (clipper labels it 'Recommendations (part 2)') |
| 4 | How it Works; Attack chain |
| 5 | ARTEX architecture and agent workflow |
| 6 | ARTEX guardrails and scope controls |
| 7 | Behavioral Indicators |
| 8 | Conclusion |

## Quotes worth keeping

- "ARTEX is an open source agentic penetration testing framework developed in China that uses large language models (LLMs) to automate reconnaissance and exploitation tasks." (§2)
- "It orchestrates multiple LLM backends to autonomously perform reconnaissance, vulnerability identification, and exploitation, significantly lowering the technical barrier for conducting complex intrusion campaigns." (§3.2)
- "The harness provides the model with the current task state and previous results. The model selects the next action, a worker executes the selected tool against the target, and the results are returned to the model to inform subsequent actions." (§5)

## Analyst notes (Claude's judgement, not the source's)

My judgement: this is primary ThreatLabz reporting on one operator; it does not relay other vendors' findings or name any overlapping cluster (no tracking name, no link to Storm-0940 or other vendors' names), so grouping it with other ARTEX users rests on our own comparison. Evidence is thin: no victim names or count of firms, no network IOCs, no ATT&CK IDs, no explanation of the Chinese-speaking judgement, and the blocklist code figure is missing from the clipping. The Claude Code monetisation detail and the DeepSeek/GLM/Grok backend set are the most distinctive grouping markers. The 'autonomously' language in the attack chain is softened in the conclusion to 'support', so treat the autonomy level as unquantified.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1 | Threat Actor Abuses Agentic AI Pentesting Framework to Target South Korean Financial Insti… -->

# Threat Actor Abuses Agentic AI Pentesting Framework to Target South Korean Financial Institutions

<!-- section: 2 | Introduction -->

## Introduction

Zscaler ThreatLabz analyzed a recently active exploitation campaign in which a threat actor abused ARTEX to target South Korean financial institutions. ARTEX is an open source agentic penetration testing framework developed in China that uses large language models (LLMs) to automate reconnaissance and exploitation tasks. First observed in late September 2026, the campaign affected multiple South Korean financial firms and resulted in the exfiltration of personally identifiable information (PII) belonging to approximately 67,000 individuals.

ThreatLabz assesses with moderate confidence that the campaign is the work of a financially motivated, Chinese-speaking threat actor. The threat actor exploited peripheral internet-facing web applications, including customer-facing inquiry portals and employee-facing mobile application backends.

<!-- section: 3.1 | Recommendations -->

## Recommendations

The threat actor used AI to support reconnaissance and exploitation in this campaign. ThreatLabz recommends the following practices to strengthen defenses against AI-assisted attacks. For additional context on AI-driven security testing, see our blog: [<u>When the Scanner Starts Thinking: Learnings from Mythos & GPT 5.5 Cyber in Security Testing</u>](/blogs/security-research/when-scanner-starts-thinking-learnings-mythos-gpt-5-5-cyber-security).

1. **Reduce application exposure:** Reduce your external exposure by moving your applications behind a Zero Trust access solution, like [<u>Zscaler Private Access</u>](/products-and-solutions/zscaler-private-access) (ZPA).
2. **Understand your assets and associated risks:** Establish complete visibility into internet-facing and internal assets, including AI assets, and assess their exposure and vulnerabilities to prioritize remediation. Zscaler’s AI Asset Management, Asset Exposure Management, External Attack Surface Management, and Unified Vulnerability can support these efforts.
3. **Deploy deception controls:** Use [<u>Zscaler Deception</u>](/products-and-solutions/deception-technology) to detect suspicious reconnaissance and access attempts through decoy assets and accounts. Configure automatic containment to restrict the associated asset or identity’s access to production applications while capturing activity in the decoy environment.
4. **Prioritize Zero Trust everywhere architecture:** Apply Zero Trust consistently across remote and on-premises environments. Enforce least-privilege user-to-application access to limit lateral propagation and reduce the blast radius from AI-driven attacks.
5. **Use AI red teaming and guardrails for your production models:** Use AI red teaming and guardrails to assess susceptibility to [<u>prompt injection</u>](/zpedia/prompt-injection-attack) and unsafe outputs. Monitor for hallucinations and model drift over time.
6. **Use AI-powered exposure management:** Use the [<u>Zscaler Exposure Management</u>](/products-and-solutions/exposure-management) remediation agent to prioritize remediation and patching for high-risk exposures across external and internal assets.
7. **Alert on enumeration:** On partner and employee portals, alert on sequential lookups and unusually high numbers of records accessed per session. Apply rate limits to affected endpoints. Enforce server-side authorization for access to customer records and limit responses to the fields required for the operation.
8. **Treat open source pentesting harnesses as hostile code:** If your organization uses an open source pentesting harness, isolate it from production, avoid storing production credentials in it, and enforce testing scope through configuration and code rather than prompts alone. Review forks before execution. Use Zscaler’s open source [<u>Agentic Radar</u>](https://github.com/splx-ai/agentic-radar) to map agent workflows from source code.
9. **Test authorization regularly:** Repeat security testing as applications change, and verify that users cannot access records or functions outside their assigned permissions.

<!-- section: 3.2 | Recommendations (part 2) -->

## 

Threat Details

ARTEX is an agentic penetration testing framework originally released on GitHub by the developer "Autumn-27". It orchestrates multiple LLM backends to autonomously perform reconnaissance, vulnerability identification, and exploitation, significantly lowering the technical barrier for conducting complex intrusion campaigns.

The threat actor configured ARTEX to use the following AI backends:

| **Backend** | **Role** | 
|---|---|
| DeepSeek v4.1-flash | Primary LLM Backend | 
| Zhipu AI GLM-5.3 | Supplementary Reasoning | 
| SpaceXAI Grok 4.6 | Supplementary Reasoning | 

Table 1: AI backends configured in ARTEX and their roles in the campaign.

Following public disclosure of the abuse, the ARTEX developer made the project closed source. However, previously downloaded copies and forks may remain available.

<!-- section: 4 | How it Works -->

## How it Works

The campaign unfolds in four phases from ARTEX-assisted reconnaissance and exploitation to data theft and monetization planning.

1. **Reconnaissance:** ARTEX agents autonomously identified and probed peripheral internet-facing web applications outside the institutions’ core banking infrastructure, including customer-facing inquiry portals and employee-facing mobile application backends.
2. **Exploitation:** LLM-driven agents identified and exploited vulnerabilities including SQL injection and authentication bypass in the peripheral web applications to gain unauthorized access.
3. **Data exfiltration:** Stolen records included full names, phone numbers, annual income figures, and loan limits. This information could support subsequent financial fraud and social engineering.
4. **Monetization planning**: The threat actor used Claude Code sessions to seek advice on selling stolen South Korean financial PII and to locate Korean-language Telegram channels used to sell stolen data.

### 

Attack chain

The attack chain below illustrates the four phases of the campaign.

Figure 1: ARTEX attack chain, from reconnaissance and exploitation to data exfiltration and monetization planning.

<!-- section: 5 | ARTEX architecture and agent workflow -->

### ARTEX architecture and agent workflow

ARTEX uses an orchestration layer, known as a harness, to coordinate its models and agents. The harness provides the model with the current task state and previous results. The model selects the next action, a worker executes the selected tool against the target, and the results are returned to the model to inform subsequent actions.

The planner divides the engagement into tasks, while worker agents execute tools and store findings, and the reporting component generates a report containing validated findings.

The harness supported multiple LLM backends. In this campaign, the threat actor configured ARTEX to use the services listed in Table 1.

<!-- section: 6 | ARTEX guardrails and scope controls -->

### ARTEX guardrails and scope controls

ARTEX included guardrails intended to restrict targeting of government entities and universities through a default blocklist. However, these restrictions did not extend to financial institutions, as shown in ARTEX’s source code below.

Figure 2: ARTEX source code defining default government and education domain filters.

<!-- section: 7 | Behavioral Indicators -->

## Behavioral Indicators

The following table outlines potential indicators defenders can investigate alongside other evidence of suspicious activity.

| **Indicator** | **Description** | 
|---|---|
| Outbound API calls to api.anthropic.com, api.deepseek.com, open.bigmodel.cn, or api.x.ai | Potential use of LLM services; investigate unexpected calls in conjunction with other suspicious activity | 
| High-frequency automated HTTP requests with sequential enumeration patterns against login and search endpoints | Potential automated reconnaissance or enumeration | 
| Outbound transfers of structured data including names, phone numbers, and financial information over HTTPS to unauthorized external destinations | Potential exfiltration of financial PII | 
| Presence of \*.aspx or \*.jsp files in unexpected web application paths | Potential web shell activity | 

Table 2: Potential behavioral and file-based indicators associated with the techniques described in this campaign.

<!-- section: 8 | Conclusion -->

## Conclusion

The threat actor used ARTEX to support reconnaissance and exploitation in targeting South Korean financial institutions. The ARTEX agents identified and probed peripheral, internet-facing web applications, then exploited vulnerabilities in those applications to gain unauthorized access. ThreatLabz encourages organizations to follow the [recommendations](/blogs/security-research/threat-actor-abuses-agentic-ai-pentesting-framework-target-south-korean#recommendations) in this blog, such as reducing application exposure and deploying deception controls, to strengthen defenses against AI-assisted attacks.
