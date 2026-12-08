---
type: cti-source
source_kind: web-clipping
citekey: csa2026artexkoreanbanks
short_name: "CSA research note: ARTEX and Korean banks (2026)"
title: "ARTEX: Open-Source Agentic Pentest Tool Turned on Korean Banks"
publisher: "Cloud Security Alliance (CSA Labs)"
authors: ["Cloud Security Alliance AI Safety Initiative"]
published: "2026-10-10"
report_type: "incident report"
period_covered: "late September to early October 2026 campaign; note dated 10 October 2026"
source: "https://labs.cloudsecurityalliance.org/research/csa-research-note-artex-agentic-pentest-tool-korean-banks-20/"
clipped: "2026-11-06"
clipper_published: "2026-10-10"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["financial services", "banking", "secondary financial sector (savings banks)"]
regions: ["South Korea", "China (tool origin and suspected operator language)", "Hong Kong (infrastructure)"]
threat_actors: ["Unknown/unattributed operator (suspected Chinese-speaking)", "GTG-1002"]
malware_tools: ["ARTEX", "Claude Code", "DeepSeek v4.1-flash", "Z.ai GLM-5.3", "Grok 4.6", "xcai[.]pro (likely LLM API proxy or reseller)"]
vulnerabilities: ["not stated (exposed loan progress inquiry service and employee mobile work-support system; no specific weakness identified)"]
protocols_technologies: ["LLM APIs", "LLM API resellers/proxies", "multi-agent planner/worker framework", "shell commands", "HTTP requests", "port scans", "Claude Code", "Telegram", "AGPL-3.0 fork on GitHub"]
tags: ["clippings", "artex", "agentic-ai", "financial-sector", "south-korea", "exfiltration", "secondary-source", "attribution", "financial-motive", "confidence-language", "chinese-speaking", "infrastructure", "llm-api-reseller", "iocs", "attack-mapping", "deepseek", "autonomy", "initial-access", "evidence-gaps", "gtg-1002", "hype-check", "victimology", "impact", "data-exposure", "banking", "unverified", "dual-use", "open-source-offensive-tools", "barrier-to-entry", "detection", "egress-monitoring", "llm-api", "recommendations", "range-testing"]
key_findings: 7
quotes_verified: "45/45 quotes in this brief matched verbatim at the cited location (2026-11-06)"
status: draft
brief_created: 2026-11-06
---
# Agent brief: ARTEX: Open-Source Agentic Pentest Tool Turned on Korean Banks

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [csa2026artexkoreanbanks, §N] or "csa2026artexkoreanbanks.md, §N", and give the URL (https://labs.cloudsecurityalliance.org/research/csa-research-note-artex-agentic-pentest-tool-korean-banks-20/) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** Cloud Security Alliance (CSA Labs) · **Author:** Cloud Security Alliance AI Safety Initiative · **Published:** 2026-10-10 · **Clipped:** 2026-11-06 · **Type:** incident report · **URL:** https://labs.cloudsecurityalliance.org/research/csa-research-note-artex-agentic-pentest-tool-korean-banks-20/

## One-line takeaway

CSA's secondary analysis of CrowdStrike and press reporting says an unattributed, likely Chinese-speaking, financially motivated operator used the open-source agentic pentest tool ARTEX with several LLMs against South Korean financial firms, but intrusion method, degree of autonomy and victim counts remain unverified.

## Summary

Bottom line: a publicly available, LLM-driven pentest framework (ARTEX) was reportedly used by a single operator or small team against South Korean financial organisations from late September to early October 2026, with data exfiltration, which shows how far the cost of entry for AI-assisted intrusion has fallen. CSA builds its note on CrowdStrike's 7 October 2026 report and press coverage; it does not present its own telemetry. The infrastructure picture is the firmest part: open directories on a Hong Kong IP exposed Claude Code session histories, Claude memory files and ARTEX configuration; a second server hosted ARTEX; DeepSeek, GLM and Grok models were reached through a likely LLM API reseller. CrowdStrike assesses with moderate confidence that the operator is Chinese-speaking. CSA stresses that initial access, the share of work ARTEX did autonomously, and victim numbers come mostly from press reporting and are not verified, and that South Korean officials treat AI involvement as a possibility under investigation. It recommends inventorying exposed partner and employee apps, monitoring egress to LLM API endpoints and resellers, testing perimeters with agentic tools under written scope, and expecting less from source-code withdrawal.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. Citing CrowdStrike, CSA reports that a late September to early October 2026 campaign against South Korean financial organisations combined the open-source, China-developed agentic pentest tool ARTEX with several large language models and resulted in data exfiltration.

- **Evidence status:** Partially supported · **Sections:** §2, §3.1 · **Section:** Key Takeaways; Background
- **Detail:** CrowdStrike found the campaign through open directories on a Hong Kong-based IP address that exposed Claude Code session histories, Claude memory files and ARTEX configuration files. CSA relays this; it does not present its own primary evidence.
- **Source's confidence language:** not stated (CSA relays CrowdStrike's reporting; 'apparently gave an individual operator machine-speed reconnaissance')
- **Supporting:**
  - "CrowdStrike Intelligence reported on October 7, 2026 that a campaign against South Korean financial organizations, active from late September to early October 2026, combined ARTEX, a recently released open-source agentic penetration testing tool developed in China, with several large language models..." (§2) — Core campaign claim, sourced to CrowdStrike, with dates and tool
  - "CrowdStrike identified the campaign through open directories on a Hong Kong-based IP address. The directories exposed Claude Code session histories, Claude memory files, and ARTEX configuration files" (§3.1) — How the campaign was discovered and what evidence was exposed
- **Contradicting / qualifying:**
  - "CrowdStrike’s infrastructure findings are specific and largely corroborated, while the accounts of intrusion method, autonomy, and victim impact are thinner and come mostly from press reporting." (§4) — CSA says only infrastructure is firm; method and impact rest on press
- **Tags:** artex, agentic-ai, financial-sector, south-korea, exfiltration, secondary-source

### F2. The operator is unattributed; CrowdStrike assesses with moderate confidence that the operator is Chinese-speaking, and the evidence points to a single actor or small team motivated by financial gain rather than a state-directed program.

- **Evidence status:** Partially supported · **Sections:** §2, §3.2, §9 · **Section:** Key Takeaways; Background (part 2)
- **Detail:** The language judgement rests on the Chinese-developed tool and Chinese-language prompts; the financial motive rests on session logs where the operator asked an AI assistant where Korean breach data is sold. A Telegram persona could not be tied to the operator and its owner reportedly denied involvement.
- **Source's confidence language:** CrowdStrike 'assesses with moderate confidence that the operator is Chinese-speaking'; CSA: 'The attribution picture is deliberately cautious'
- **Supporting:**
  - "The operator is unattributed. CrowdStrike assesses with moderate confidence that the operator is Chinese-speaking, and the evidence points to a single actor or small team motivated by financial gain rather than a state-directed program" (§2) — States attribution judgement and confidence level
  - "The attribution picture is deliberately cautious. CrowdStrike links the activity to a suspected Chinese-speaking operator on the strength of the Chinese-developed tool and Chinese-language prompts" (§3.2) — Gives the basis for the Chinese-speaking assessment
  - "The same sessions show the operator asking an AI assistant where threat actors typically sell Korean breach data, which supports a financial motive and may indicate an operator unfamiliar with that market" (§3.2) — Session evidence behind the financial-motive judgement
- **Contradicting / qualifying:**
  - "...notes that persona details found in the sessions, including a Telegram handle, cannot be definitively tied to the operator. The person using that handle has reportedly denied involvement" (§3.2) — Persona evidence is weak and contested
  - "The affected-customer counts have not been reconciled. The operator’s identity is unknown, and the persona evidence is thin." (§9) — CSA confirms identity is unknown and persona evidence thin
- **Tags:** attribution, financial-motive, confidence-language, chinese-speaking

### F3. The operator's infrastructure, which is the best-corroborated part of the record, hosted ARTEX on a separate server and used DeepSeek v4.1-flash as the primary model backend, supplemented by GLM-5.3 and Grok 4.6, with traffic routed through a likely LLM API proxy or reseller (xcai[.]pro).

- **Evidence status:** Supported · **Sections:** §3.1, §2, §7 · **Section:** Background; Infrastructure patterns that defenders can use
- **Detail:** A second server at 38.244.50[.]120 hosted ARTEX on port 18899. CrowdStrike published indicators for proxy IPs and the attack server and mapped the activity to T1583.003, T1588.007 and T1090, all infrastructure and tooling techniques; no execution or impact techniques are listed.
- **Source's confidence language:** 'likely LLM API proxy or reseller' (CrowdStrike, as relayed); CSA: infrastructure findings 'specific and largely corroborated'
- **Supporting:**
  - "The configuration used DeepSeek v4.1-flash as its primary model backend and supplemented it with Z.ai’s GLM-5.3 and a Grok 4.6 model, with traffic routed through a domain, xcai[.]pro, that CrowdStrike identifies as a likely LLM API proxy or reseller" (§3.1) — Names model backends and reseller domain
  - "CrowdStrike published indicators covering proxy IP addresses and the attack server, and mapped the activity to three ATT&CK techniques, all relating to infrastructure and tooling" (§3.1) — Indicators published; ATT&CK mapping limited to infrastructure
  - "The campaign used multiple model providers through an API reseller, and the attack server was hosting a framework that continuously calls out to external LLM endpoints" (§7) — Describes the attack server's continuous LLM call-outs
- **Contradicting / qualifying:**
  - "...recognizing that the indicators are infrastructure addresses that the operator can replace easily" (§11) — Indicators have short shelf life
- **Tags:** infrastructure, llm-api-reseller, iocs, attack-mapping, deepseek

### F4. Public evidence does not establish how access was obtained or what share of the operation ARTEX performed autonomously; claims that AI 'planned and carried out' the attacks remain expert opinion, not forensic findings.

- **Evidence status:** Supported · **Sections:** §5, §6, §2, §9 · **Section:** What the campaign does and does not show; Exposed internal tools
- **Detail:** CrowdStrike names a loan progress inquiry service at one bank and an employee mobile work-support system at another as compromised, but neither it nor trade press explains the access method. CSA contrasts ARTEX with GTG-1002 (state-sponsored, frontier-model orchestration) and notes the operator's own Claude Code sessions appear to have supplemented manual work.
- **Source's confidence language:** 'plausible but remain expert opinion, not forensic findings'; 'appear to have supplemented manual work'
- **Supporting:**
  - "The evidence in public reporting does not establish what share of the operation ARTEX performed autonomously, and CrowdStrike’s published analysis gives no step-by-step account of how access was obtained" (§5) — States the autonomy and access gaps directly
  - "Claims that AI “planned and carried out” the attacks, including one academic comment that humans would need weeks or months for comparable work, are plausible but remain expert opinion, not forensic findings" (§5) — Classes AI-autonomy claims as opinion
  - "The ARTEX operator used a packaged, purpose-built offensive framework with commodity and low-cost model backends, and the operator’s own Claude Code sessions appear to have supplemented manual work" (§5) — Shows mixed human and tool-driven operation
  - "Neither source establishes how access was obtained, and this note does not assume a particular authentication weakness." (§6) — No access vector established for named systems
- **Contradicting / qualifying:**
  - "In this case, a publicly available pentest framework apparently gave an individual operator machine-speed reconnaissance and attack-path planning against internet-facing financial applications" (§2) — CSA's own summary leans toward a tool-driven account
- **Tags:** autonomy, initial-access, evidence-gaps, gtg-1002, hype-check

### F5. Victim names and counts are press-reported, drawn from different counting bases and unreconciled; CrowdStrike itself states the number of affected organisations is unconfirmed and gives no exfiltration volumes.

- **Evidence status:** Partially supported · **Sections:** §3.1, §9 · **Section:** Background
- **Detail:** Press names Shinhan, KB Kookmin, Hana, BNK Busan and Yegaram Savings Bank as affected, with Woori and NH NongHyup detecting attempts. Shinhan reported about 25,000 affected customers; other reporting cites seven firms and 40,000 individuals in the secondary financial sector, and a government probe ordered on 6 October 2026.
- **Source's confidence language:** 'should be read as press-reported, not verified totals'
- **Supporting:**
  - "Shinhan reported roughly 25,000 affected customers, with exposed fields including names, phone numbers, annual income, and loan limits, while KB Kookmin and Hana reported 119 and 89 customers respectively" (§3.1) — Per-bank customer counts and exposed data fields
  - "CrowdStrike itself states that the number of affected organizations is unconfirmed and gives no exfiltration volumes" (§3.1) — Primary vendor does not confirm victim scope
- **Contradicting / qualifying:**
  - "These figures come from different counting bases and should be read as press-reported, not verified totals." (§3.1) — Figures are not verified or comparable
  - "...whether all seven firms were compromised by the same actor, since press reports suggest that more than one cause may be at play and officials have said that AI involvement is only suspected in some cases" (§9) — Not all incidents may belong to this campaign
- **Tags:** victimology, impact, data-exposure, banking, unverified

### F6. The campaign's significance is a lowered barrier to entry: a packaged, openly released agentic framework lets a single operator run machine-speed reconnaissance and testing against many targets, and the developer closing the source has limited protective value once copies exist.

- **Evidence status:** Partially supported · **Sections:** §2, §3.1, §5, §8 · **Section:** What the campaign does and does not show; Dual-use tooling and the limits of closing the source
- **Detail:** ARTEX uses a planner agent that splits a target into tasks and worker agents that run real tooling. A Korean-language AGPL-3.0 fork reportedly appeared on GitHub on 8 October 2026, but CSA has not verified its provenance or functionality.
- **Source's confidence language:** not stated (CSA judgement; fork 'reportedly appeared' and 'not verified here')
- **Supporting:**
  - "ARTEX packages comparable planning and execution into a deployable framework that a single operator can run against many targets in parallel." (§5) — States the scaling effect for a lone operator
  - "In the design reported by the press, a planner agent decomposes a target into tasks, and worker agents execute them with real tooling such as shell commands, HTTP requests, and port scans..." (§3.1) — Describes ARTEX architecture, as reported by press
  - "The developer’s decision to stop releasing and closing the repository reflects a pattern that other offensive security projects have faced, but it has limited protective value once copies exist." (§8) — Argues source withdrawal does not recall capability
- **Contradicting / qualifying:**
  - "This report comes from a secondary source and the fork’s provenance and functionality are not verified here." (§8) — The fork evidence is unverified
  - "The campaign matters less for its technical novelty than for what it shows about the cost of entry." (§2) — Concedes there is little technical novelty
- **Tags:** dual-use, open-source-offensive-tools, barrier-to-entry, agentic-ai

### F7. The operator's reliance on LLM APIs and resellers creates detection opportunities, chiefly egress alerting on unexpected calls to LLM API endpoints or proxies, but victim-side traffic signatures are untested hypotheses.

- **Evidence status:** Asserted only · **Sections:** §7, §11, §12 · **Section:** Infrastructure patterns that defenders can use; Recommendations
- **Detail:** CSA suggests agentic traffic (rapid systematic enumeration, uniform pacing, adaptive probing) may look different from scanners and humans, and recommends egress monitoring, log review for evenly paced enumeration, and agentic pentesting under written scope with logging.
- **Source's confidence language:** 'may differ'; 'treat them as hypotheses to validate against their own telemetry'
- **Supporting:**
  - "Egress traffic from a network segment that suddenly generates sustained, structured calls to unfamiliar LLM API endpoints or proxy services is an anomaly worth alerting on, particularly from servers that have no legitimate reason to call such services." (§7) — Concrete egress detection idea
  - "...the traffic the tool generates against a target, such as rapid systematic enumeration, uniform request pacing, and probing sequences that adapt to responses, may differ from both conventional scanners and human testers" (§7) — Proposed victim-side behavioural indicators
  - "Penetration testing programs should add agentic tools to their own assessments, so that internal teams learn what an agent finds on their perimeter before an adversary does..." (§12) — Recommends defensive use of agentic testing
- **Contradicting / qualifying:**
  - "Published reporting does not describe signatures for these patterns, so organizations should treat them as hypotheses to validate against their own telemetry." (§7) — Traffic patterns are unvalidated hypotheses
  - "CSA has documented how stolen or resold AI compute supports offensive tooling, and a reseller front end hides which accounts and models an operator actually uses" (§7) — Reseller layer hinders visibility and attribution
- **Tags:** detection, egress-monitoring, llm-api, recommendations, range-testing

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Shinhan affected customers; KB Kookmin and Hana counts | roughly 25,000; 119; 89 | §3.1 | "Shinhan reported roughly 25,000 affected customers, with exposed fields including names, phone numbers, annual income, and loan limits, while KB Kookmin and Hana reported 119 and 89 customers respectively" |
| Affected firms and individuals (secondary financial sector), press-reported | seven firms; 40,000 individuals | §3.1 | "Reporting that cites Yonhap and Seoul Economic Daily puts the number of affected firms at seven and the number of individuals in the secondary financial sector at 40,000" |
| ARTEX attack server port | 18899 | §3.1 | "A second server, at 38.244.50[.]120, hosted the ARTEX instance on port 18899" |
| ATT&CK techniques mapped by CrowdStrike | three (T1583.003, T1588.007, T1090) | §3.1 | "CrowdStrike published indicators covering proxy IP addresses and the attack server, and mapped the activity to three ATT&CK techniques, all relating to infrastructure and tooling" |
| GTG-1002 autonomous share of tactical operations (comparison case) | 80 to 90 percent; roughly thirty organisations | §5 | "It is tempting to read ARTEX as the next step after the GTG-1002 campaign, in which an AI-orchestrated operation reportedly executed 80 to 90 percent of tactical operations autonomously against roughly thirty organizations" |

## Entities and where they appear

- **Threat actors:** Unknown/unattributed operator (suspected Chinese-speaking) — §2, §3.2, §5, §9; GTG-1002 — §5, §14
- **Malware and tools:** ARTEX — §1, §2, §3.1, §5, §8; Claude Code — §3.1, §5; DeepSeek v4.1-flash — §3.1; Z.ai GLM-5.3 — §3.1; Grok 4.6 — §3.1; xcai[.]pro (likely LLM API proxy or reseller) — §3.1
- **Vulnerabilities:** not stated (exposed loan progress inquiry service and employee mobile work-support system; no specific weakness identified) — §6
- **Attack techniques named:** T1583.003 acquire VPS infrastructure; T1588.007 obtain AI tooling; T1090 proxy
- **Protocols and technologies:** LLM APIs, LLM API resellers/proxies, multi-agent planner/worker framework, shell commands, HTTP requests, port scans, Claude Code, Telegram, AGPL-3.0 fork on GitHub
- **Sectors:** financial services, banking, secondary financial sector (savings banks)
- **Regions:** South Korea, China (tool origin and suspected operator language), Hong Kong (infrastructure)

## Section map

| Section | Heading |
|---|---|
| 0 | Lead |
| 1 | ARTEX: Open-Source Agentic Pentest Tool Turned on Korean Banks |
| 2 | Key Takeaways |
| 3.1 | Background |
| 3.2 | Background (part 2) |
| 4 | Security Analysis |
| 5 | What the campaign does and does not show |
| 6 | Exposed internal tools |
| 7 | Infrastructure patterns that defenders can use |
| 8 | Dual-use tooling and the limits of closing the source |
| 9 | Open questions |
| 10 | Recommendations |
| 11 | Immediate Actions |
| 12 | Short-Term Mitigations |
| 13 | Strategic Considerations |
| 14 | CSA Resource Alignment |
| 15 | References |

## Limitations stated by the source

- "Public reporting does not describe the initial access techniques in detail." (§2)
- "Third, officials in South Korea describe AI involvement as a possibility under investigation, not a completed attribution" (§2)
- "...even though some media coverage has described the attacks as AI-driven more definitively than the public evidence allows" (§2)
- "That pattern reflects the authors’ general experience and has not been shown for these specific applications." (§6)
- "Readers should treat any claim of state sponsorship, or of full autonomy, as unsupported by the public record as of the date of this note." (§9)
- "Because the public record on intrusion method is limited, the guidance favors broad hygiene over controls tuned to a single reported technique." (§10)

## Quotes worth keeping

- "The campaign matters less for its technical novelty than for what it shows about the cost of entry." (§2)
- "First, tools built for authorized testing and released openly can be used for intrusion with no modification, and although the developer later closed the source, a reported Korean-language fork suggests that the change may not have recalled copies already distributed" (§2)
- "For defenders, the practical consequence is that the time between the exposure of a weakly protected service and its exploitation may shrink, because automated tools reduce the marginal effort of testing each internet-facing asset." (§5)
- "Controls therefore need to assume that capable offensive agents are available to attackers and focus on the exposure those agents find." (§8)
- "At a strategic level, the campaign supports planning on the assumption that the cost of discovering weaknesses will keep falling, and that remediation speed may become a more meaningful metric." (§13)
- "After the campaign became public, the developer reportedly took the project closed-source, stating that ARTEX “was originally designed for the purpose of learning and research” and that no further releases or maintenance would follow" (§3.1)

## Analyst notes (Claude's judgement, not the source's)

My judgement: this is secondary analysis with no CSA telemetry; every technical fact traces to CrowdStrike [1] or press (The Hacker News, The Korea Times, The Paypers, Let's Data Science, Security Point Break, Hermes AI), so it should be cited for its evidence-grading rather than as a primary source, and the CrowdStrike blog should be read directly. CSA explicitly flags as unverified or press-only: initial access method, the share of work ARTEX did autonomously, victim names and counts (different counting bases, unreconciled), the Telegram persona, the Korean-language fork, AI 'planned and carried out' claims, and the applicability of its exposed-internal-app pattern; it also notes Korean officials treat AI involvement as suspected in only some cases, so not all seven firms may belong to one campaign. The only confidence language is CrowdStrike's 'moderate confidence' on a Chinese-speaking operator; the ATT&CK mapping covers infrastructure and tooling only, so execution and exfiltration techniques for the grouping assessment must come from other seeds. For the TWIN range work, the useful, testable hypotheses are CSA's: sustained structured egress to LLM APIs/resellers, and victim-side traffic with rapid systematic enumeration, uniform pacing and adaptive probing that may differ from scanners and humans; CSA admits no published signatures exist, so the range can validate or refute these, and its planner/worker architecture description (press-sourced) gives a starting model for emulation. Also note the dateline gap: the note is dated 10 October 2026, three days after CrowdStrike, so later corrections are not reflected.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 0 | Lead -->

**Authors:**Cloud Security Alliance AI Safety Initiative

**Published:**2026-10-10

**Categories:**Threat Intelligence

<!-- section: 1 | ARTEX: Open-Source Agentic Pentest Tool Turned on Korean Banks -->

# ARTEX: Open-Source Agentic Pentest Tool Turned on Korean Banks

<!-- section: 2 | Key Takeaways -->

## Key Takeaways

CrowdStrike Intelligence reported on October 7, 2026 that a campaign against South Korean financial organizations, active from late September to early October 2026, combined ARTEX, a recently released open-source agentic penetration testing tool developed in China, with several large language models, and that the campaign resulted in data exfiltration \[1\]\[2\]. The operator is unattributed. CrowdStrike assesses with moderate confidence that the operator is Chinese-speaking, and the evidence points to a single actor or small team motivated by financial gain rather than a state-directed program \[1\]\[2\].

The campaign matters less for its technical novelty than for what it shows about the cost of entry. Earlier AI-orchestrated intrusions that CSA has documented involved a state-linked group using a frontier model or an LLM agent operating inside a compromised environment. In this case, a publicly available pentest framework apparently gave an individual operator machine-speed reconnaissance and attack-path planning against internet-facing financial applications \[3\]\[4\]. Public reporting does not describe the initial access techniques in detail. CrowdStrike names a loan progress inquiry service and an employee mobile work-support system among the compromised systems \[1\]\[5\], but the full range of techniques used is unknown, and defenders should not treat these examples as the limit of what the operator could do.

Three points deserve attention from security leaders. First, tools built for authorized testing and released openly can be used for intrusion with no modification, and although the developer later closed the source, a reported Korean-language fork suggests that the change may not have recalled copies already distributed \[2\]\[6\]. Second, the operator’s infrastructure relied on LLM API resellers and several model providers, which creates both detection opportunities and attribution problems \[1\]. Third, officials in South Korea describe AI involvement as a possibility under investigation, not a completed attribution \[7\], even though some media coverage has described the attacks as AI-driven more definitively than the public evidence allows \[9\].

<!-- section: 3.1 | Background -->

## Background

ARTEX is described in public reporting as a multi-agent, LLM-driven autonomous penetration system developed by a developer using the handle Autumn-27. In the design reported by the press, a planner agent decomposes a target into tasks, and worker agents execute them with real tooling such as shell commands, HTTP requests, and port scans, while sharing logs so that one agent’s findings can inform another’s next step \[8\]. The Korea Times characterizes the tool as one that can scan systems for vulnerabilities and develop potential attack paths, and notes integration with models from several providers \[9\]. After the campaign became public, the developer reportedly took the project closed-source, stating that ARTEX “was originally designed for the purpose of learning and research” and that no further releases or maintenance would follow \[2\].

CrowdStrike identified the campaign through open directories on a Hong Kong-based IP address. The directories exposed Claude Code session histories, Claude memory files, and ARTEX configuration files \[1\]\[2\]. A second server, at 38.244.50\[.\]120, hosted the ARTEX instance on port 18899 \[1\]. The configuration used DeepSeek v4.1-flash as its primary model backend and supplemented it with Z.ai’s GLM-5.3 and a Grok 4.6 model, with traffic routed through a domain, xcai\[.\]pro, that CrowdStrike identifies as a likely LLM API proxy or reseller \[1\]\[2\]. CrowdStrike published indicators covering proxy IP addresses and the attack server, and mapped the activity to three ATT&CK techniques, all relating to infrastructure and tooling: T1583.003 (acquire VPS infrastructure), T1588.007 (obtain AI tooling), and T1090 (proxy) \[1\].

On the victim side, the reporting is less consistent than the infrastructure analysis. Press accounts name Shinhan Bank, KB Kookmin Bank, Hana Bank, BNK Busan Bank, and Yegaram Savings Bank among the affected institutions, and describe Woori Bank and NH NongHyup Bank as having detected attempts without confirmed data loss \[2\]\[9\]. Shinhan reported roughly 25,000 affected customers, with exposed fields including names, phone numbers, annual income, and loan limits, while KB Kookmin and Hana reported 119 and 89 customers respectively \[9\]. Reporting that cites Yonhap and Seoul Economic Daily puts the number of affected firms at seven and the number of individuals in the secondary financial sector at 40,000, and notes that President Lee Jae Myung ordered a government probe on October 6 \[7\]. CrowdStrike itself states that the number of affected organizations is unconfirmed and gives no exfiltration volumes \[1\]. These figures come from different counting bases and should be read as press-reported, not verified totals.

<!-- section: 3.2 | Background (part 2) -->

The attribution picture is deliberately cautious. CrowdStrike links the activity to a suspected Chinese-speaking operator on the strength of the Chinese-developed tool and Chinese-language prompts, and notes that persona details found in the sessions, including a Telegram handle, cannot be definitively tied to the operator. The person using that handle has reportedly denied involvement \[1\]\[2\]. The same sessions show the operator asking an AI assistant where threat actors typically sell Korean breach data, which supports a financial motive and may indicate an operator unfamiliar with that market \[1\]\[2\]. South Korean officials have said that possible AI use in some of the incidents is under investigation and is distinct from an official conclusion \[7\].

<!-- section: 4 | Security Analysis -->

## Security Analysis

The analysis below separates what the public record establishes from what it merely suggests. CrowdStrike’s infrastructure findings are specific and largely corroborated, while the accounts of intrusion method, autonomy, and victim impact are thinner and come mostly from press reporting. Each subsection therefore states its evidentiary basis before drawing conclusions for defenders.

<!-- section: 5 | What the campaign does and does not show -->

### What the campaign does and does not show

It is tempting to read ARTEX as the next step after the GTG-1002 campaign, in which an AI-orchestrated operation reportedly executed 80 to 90 percent of tactical operations autonomously against roughly thirty organizations \[3\]\[14\]. The two events differ in important ways. GTG-1002 involved a state-sponsored group using a frontier model’s agentic features as the orchestration layer. The ARTEX operator used a packaged, purpose-built offensive framework with commodity and low-cost model backends, and the operator’s own Claude Code sessions appear to have supplemented manual work \[1\]\[3\]. The evidence in public reporting does not establish what share of the operation ARTEX performed autonomously, and CrowdStrike’s published analysis gives no step-by-step account of how access was obtained \[1\]. Claims that AI “planned and carried out” the attacks, including one academic comment that humans would need weeks or months for comparable work, are plausible but remain expert opinion, not forensic findings \[9\].

What the campaign does show is a lowered barrier. The CSA report on LLM agents as offensive post-exploitation tools describes the same kill-chain stages (credential harvesting, lateral movement, exfiltration) being compressed by LLM agents operating at machine speed \[4\]. ARTEX packages comparable planning and execution into a deployable framework that a single operator can run against many targets in parallel. For defenders, the practical consequence is that the time between the exposure of a weakly protected service and its exploitation may shrink, because automated tools reduce the marginal effort of testing each internet-facing asset.

<!-- section: 6 | Exposed internal tools -->

### Exposed internal tools

The most specific detail on the compromised systems comes from CrowdStrike’s own summary, which names a loan progress inquiry service at one bank and an employee mobile work-support system at another \[1\]. Trade reporting describes the same two systems \[5\]. Neither source establishes how access was obtained, and this note does not assume a particular authentication weakness. The examples nonetheless point to a class of exposure that defenders commonly encounter: partner- or employee-facing applications built for convenience, sitting outside the main authentication architecture, and receiving less testing than customer-facing channels. That pattern reflects the authors’ general experience and has not been shown for these specific applications. Agentic tools can automate enumeration and testing of such systems at scale, which makes them a natural fit for finding exposures of this kind \[4\].

<!-- section: 7 | Infrastructure patterns that defenders can use -->

### Infrastructure patterns that defenders can use

The operator’s infrastructure choices create the most concrete detection opportunities. The campaign used multiple model providers through an API reseller, and the attack server was hosting a framework that continuously calls out to external LLM endpoints \[1\]\[2\]. Egress traffic from a network segment that suddenly generates sustained, structured calls to unfamiliar LLM API endpoints or proxy services is an anomaly worth alerting on, particularly from servers that have no legitimate reason to call such services. The inverse also holds on the victim side: the traffic the tool generates against a target, such as rapid systematic enumeration, uniform request pacing, and probing sequences that adapt to responses, may differ from both conventional scanners and human testers. Published reporting does not describe signatures for these patterns, so organizations should treat them as hypotheses to validate against their own telemetry.

The reseller layer also complicates the response. CSA has documented how stolen or resold AI compute supports offensive tooling, and a reseller front end hides which accounts and models an operator actually uses \[10\]. Model providers can sometimes see abuse that victims cannot, which makes provider abuse-reporting channels and intelligence sharing with financial-sector ISACs more important than they were when offensive tooling ran entirely on the attacker’s own hardware.

<!-- section: 8 | Dual-use tooling and the limits of closing the source -->

### Dual-use tooling and the limits of closing the source

The developer’s decision to stop releasing and closing the repository reflects a pattern that other offensive security projects have faced, but it has limited protective value once copies exist. A Korean-language fork of ARTEX under an AGPL-3.0 license reportedly appeared on GitHub on October 8, after the incidents became public \[6\]. This report comes from a secondary source and the fork’s provenance and functionality are not verified here. It illustrates the broader point regardless: a localized and maintained version of an agentic offensive tool aimed at a specific language market reduces friction for exactly the operators who are most likely to target that market. CSA’s earlier work on AI for offensive security describes legitimate uses of agents across reconnaissance, scanning, vulnerability analysis, exploitation, and reporting, and the same capabilities apply to authorized and unauthorized users \[11\]. Controls therefore need to assume that capable offensive agents are available to attackers and focus on the exposure those agents find.

<!-- section: 9 | Open questions -->

### Open questions

Several questions will determine how much of this note’s analysis holds up as the investigation proceeds. The Korean government’s investigation may reveal the actual intrusion paths, the degree of human involvement, and whether all seven firms were compromised by the same actor, since press reports suggest that more than one cause may be at play and officials have said that AI involvement is only suspected in some cases \[7\]. The affected-customer counts have not been reconciled. The operator’s identity is unknown, and the persona evidence is thin. Readers should treat any claim of state sponsorship, or of full autonomy, as unsupported by the public record as of the date of this note.

<!-- section: 10 | Recommendations -->

## Recommendations

The recommendations follow the same sequence as the analysis: first closing the exposures that agentic tools are best at finding, then building detection around the operator’s infrastructure patterns, and finally adjusting longer-term planning assumptions. Because the public record on intrusion method is limited, the guidance favors broad hygiene over controls tuned to a single reported technique.

<!-- section: 11 | Immediate Actions -->

### Immediate Actions

Organizations should inventory internet-facing applications that sit outside the primary customer authentication path, with particular attention to partner lookup tools, employee mobile applications, and internal portals that were exposed for operational convenience. For each, confirm that authentication is enforced server-side, that multi-factor authentication is required for anything that returns customer data, and that rate limiting and lockout controls cannot be bypassed by changing request parameters or headers. Teams should also add the indicators published by CrowdStrike to blocking and retrospective search, recognizing that the indicators are infrastructure addresses that the operator can replace easily \[1\]. Finally, security operations teams should review authentication and application logs for the period from late September to the present for systematic, evenly paced enumeration against the assets identified above.

<!-- section: 12 | Short-Term Mitigations -->

### Short-Term Mitigations

Over the next quarter, organizations should extend egress monitoring to flag outbound calls from servers and workstations to LLM API endpoints and known proxy or reseller domains that are not on an approved list, as a signal of both internal misuse and compromised hosts running agentic tooling. Penetration testing programs should add agentic tools to their own assessments, so that internal teams learn what an agent finds on their perimeter before an adversary does, and should do so under written scope and with the logging needed to separate test activity from attack activity. Data-minimization reviews are also warranted for the categories reported as exposed, including income and loan-limit fields, since reducing what a single lookup service returns limits what any compromise can expose. Where an organization has a relationship with an AI model provider, it should establish a reporting channel for suspected abuse.

<!-- section: 13 | Strategic Considerations -->

### Strategic Considerations

At a strategic level, the campaign supports planning on the assumption that the cost of discovering weaknesses will keep falling, and that remediation speed may become a more meaningful metric. Programs that measure exposure by the time between a service becoming reachable and its first adversarial test should expect that interval to shorten. Financial institutions should consider continuous automated testing of their external attack surface, tighter lifecycle governance for internal tools exposed to partners, and participation in sector information sharing so that infrastructure indicators and model-provider abuse patterns circulate quickly. Security leaders should also take part in any discussion of norms for the open release of dual-use offensive agents, with realistic expectations about what source-code withdrawal can achieve.

<!-- section: 14 | CSA Resource Alignment -->

## CSA Resource Alignment

CSA’s research note on LLM agents as active post-exploitation tools, along with the related white paper “LLM Agents as Offensive Post-Exploitation Tools,” most directly addresses the kill-chain compression this campaign illustrates, and its defensive guidance on credential handling, lateral movement, and anomaly detection applies to the exposure patterns described above \[12\]\[4\]. CSA’s analysis of the first confirmed LLM-orchestrated attack chain places the incident in context with GTG-1002, which is the main reference point for earlier AI-orchestrated intrusions and shows how this campaign differs in actor profile and tooling \[3\]\[14\]. CSA’s note on LLMjacking and stolen AI compute as attack infrastructure is relevant to the reseller and proxy layer that CrowdStrike observed, and to the question of how model providers and victims can detect abuse that neither can fully see on their own \[10\]. CSA’s earlier research report, *Using AI for Offensive Security*, covers the legitimate agentic testing capabilities that ARTEX-style tools share, and it frames the governance considerations organizations should apply when adopting such tools internally \[11\]. For the financial-sector context, *The State of Cloud and AI for Financial Services 2026* examines how the sector is approaching cloud and AI adoption, including governance of autonomous agents \[15\]. As a standing framework, the AI Controls Matrix (AICM) v1.1 supports mapping the recommendations above to its threat and vulnerability management and identity and access management domains \[13\]. Organizations should treat these artifacts as complementary and should consult the full documents for details.

<!-- section: 15 | References -->

## References

\[1\] CrowdStrike. “[Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance](https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/).” CrowdStrike Blog, October 7, 2026.

\[2\] The Hacker News. “[ARTEX AI Pentesting Tool Used in Data Theft Attacks on South Korean Financial Firms](https://thehackernews.com/2026/10/artex-ai-pentesting-tool-used-in-data.html).” The Hacker News, October 2026.

\[3\] Cloud Security Alliance. “[LLM-Orchestrated Attack Chain Research Note](https://labs.cloudsecurityalliance.org/research/csa-research-note-llm-orchestrated-attack-chain-20260527-csa/).” CSA Labs, May 27, 2026.

\[4\] Cloud Security Alliance. “[LLM Agents as Offensive Post-Exploitation Tools](https://labs.cloudsecurityalliance.org/research/ai-agentic-post-exploitation-threats-v1-0-csa-styled/).” CSA Labs, 2026.

\[5\] The Paypers. “[ARTEX agentic tool used in attacks on Korean banks](https://thepaypers.com/fraud-and-fincrime/news/artex-agentic-tool-used-in-attacks-on-south-korean-finance-firms).” The Paypers, October 2026.

\[6\] Hermes AI. “[ARTEX Korean fork surfaces after AI pentesting tool hit seven banks](https://hermes-ai.net/news/artex-korean-fork-surfaces-after-ai-pentesting-tool-hit-seven-banks/).” Hermes AI News, October 8, 2026.

\[7\] Let’s Data Science. “[South Korea Orders Probe Into Bank Data Breaches](https://letsdatascience.com/news/south-korea-orders-probe-into-bank-data-breaches-92e38768).” Let’s Data Science, October 2026 (citing Yonhap and Seoul Economic Daily).

\[8\] Security Point Break. “[Beyond Shinhan: South Korea’s Bank Hacks Hit 66,000 With an AI Clue](https://securitypointbreak.com/2026/10/07/beyond-shinhan-south-koreas-bank-hacks-hit-66000-with-an-ai-clue/).” Security Point Break, October 7, 2026.

\[9\] The Korea Times. “[EXPLAINER: How AI emerged as new threat in Korea’s bank hacking crisis](https://www.koreatimes.co.kr/business/banking-finance/20261007/explainer-how-ai-emerged-as-new-threat-in-koreas-bank-hacking-crisis).” The Korea Times, October 7, 2026.

\[10\] Cloud Security Alliance. “[LLMjacking Evolves: Stolen AI Compute as Attack Infrastructure](https://labs.cloudsecurityalliance.org/research/csa-research-note-llmjacking-offensive-ai-tooling-20260618-c/).” CSA Labs, June 18, 2026.

\[11\] Cloud Security Alliance. “[Using AI for Offensive Security](https://cloudsecurityalliance.org/artifacts/using-ai-for-offensive-security).” CSA, August 2024.

\[12\] Cloud Security Alliance. “[LLM Agents as Active Post-Exploitation Tools](https://labs.cloudsecurityalliance.org/research/csa-research-note-llm-agent-postexploit-marimo-20260602-csa/).” CSA Labs, June 2, 2026.

\[13\] Cloud Security Alliance. “[AI Controls Matrix (AICM) v1.1](https://cloudsecurityalliance.org/artifacts/ai-controls-matrix-v1-1).” CSA, 2026.

\[14\] Cloud Security Alliance. “[Agentic Post-Exploitation: First Documented Autonomous Attack Chain](https://cloudsecurityalliance.org/artifacts/agentic-post-exploitation-first-documented-autonomous-attack-chain).” CSA, 2026.

\[15\] Cloud Security Alliance. “[The State of Cloud and AI for Financial Services 2026](https://cloudsecurityalliance.org/artifacts/state-of-cloud-and-ai-for-financial-services-2026).” CSA, 2026.