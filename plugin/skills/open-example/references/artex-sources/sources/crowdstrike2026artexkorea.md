---
type: cti-source
source_kind: web-clipping
citekey: crowdstrike2026artexkorea
short_name: "CrowdStrike: ARTEX against South Korean finance (2026)"
title: "Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance"
publisher: "CrowdStrike"
authors: ["CrowdStrike Counter Adversary Operations"]
published: "2026-10-07"
report_type: "incident report"
period_covered: "late September to early October 2026 campaign"
source: "https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/"
clipped: "2026-11-06"
clipper_published: "2026-10-07"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["financial services", "banking"]
regions: ["South Korea", "Hong Kong (attacker infrastructure)", "China (tool origin; suspected actor location)"]
threat_actors: ["Unknown threat actor (not attributed to a named adversary)"]
malware_tools: ["ARTEX", "Claude Code", "DeepSeek v4.1-flash", "GLM-5.3 (Zhipu AI)", "Grok 4.6"]
vulnerabilities: []
protocols_technologies: ["agentic AI pentesting tool (ARTEX)", "large language models (LLMs)", "Claude Code session histories and CLAUDE.md / Claude memory files", "LLM API proxy/reseller (xcai[.]pro)", "open directories on attacker servers", "proxy IP addresses", "loan progress inquiry service", "employee mobile work-support system", "Telegram"]
tags: ["clippings", "financial-sector", "south-korea", "artex", "agentic-ai", "exfiltration", "campaign", "open-directory", "infrastructure", "claude-code", "opsec-failure", "llm", "deepseek", "proxy", "iocs", "attribution", "financial-motivation", "chinese-speaking", "moderate-confidence", "persona", "telegram", "operational-tempo", "assessment", "trend"]
key_findings: 6
quotes_verified: "25/25 quotes in this brief matched verbatim at the cited location (2026-11-06)"
status: draft
brief_created: 2026-11-06
---
# Agent brief: Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [crowdstrike2026artexkorea, §N] or "crowdstrike2026artexkorea.md, §N", and give the URL (https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** CrowdStrike · **Author:** CrowdStrike Counter Adversary Operations · **Published:** 2026-10-07 · **Clipped:** 2026-11-06 · **Type:** incident report · **URL:** https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/

## One-line takeaway

CrowdStrike found exposed attacker files showing an unattributed, likely Chinese-speaking, financially motivated actor used the open-source agentic pentest tool ARTEX and several LLMs to breach South Korean financial organisations in late September to early October 2026.

## Summary

CrowdStrike Intelligence says an unattributed threat actor used ARTEX, a recently released open-source agentic penetration testing tool developed in China, together with large language models to target South Korean financial organisations from late September to early October 2026, and that the campaign resulted in exfiltrated data. The primary evidence is attacker-controlled open directories: a CLAUDE.md file with a Chinese-language pentesting prompt on the ARTEX host 38.244.50[.]120, and, on a Hong Kong-based IP address, Claude Code session histories, ARTEX configuration files and Claude memory files. The sessions show a two-server set-up, DeepSeek v4.1-flash as ARTEX's main LLM backend (likely bought through the reseller xcai[.]pro), GLM-5.3 and Grok 4.6 in other sessions, and nine proxy IP addresses. Victim details (a bank loan inquiry service and an employee mobile system) come from Korean industry reporting, and the number of victims is unconfirmed. CrowdStrike assesses with moderate confidence that the actor is a Chinese speaker and financially motivated. It records possible personal details from a résumé prompt but says it cannot definitively tie them to the actor. It expects adversaries to keep experimenting with AI tooling to raise tempo.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. A targeted campaign against South Korean financial organisations, active from late September to early October 2026, used ARTEX with LLMs and resulted in exfiltrated data.

- **Evidence status:** Partially supported · **Sections:** §1, §2, §3 · **Section:** Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance; Details; ARTEX Infrastructure Analysis
- **Detail:** CrowdStrike ties the activity to attacker infrastructure it found; the victim-side details (a bank loan progress inquiry service used by brokers and another bank's employee mobile work-support system) come from industry reports, and the number of victims is unconfirmed.
- **Source's confidence language:** not stated (victim details framed as 'reportedly' and 'purportedly' from industry reports)
- **Supporting:**
  - "CrowdStrike Intelligence identified infrastructure associated with a targeted campaign against South Korean financial organizations that resulted in exfiltrated data." (§1) — Core campaign claim, including data exfiltration
  - "These files indicate that from late September 2026 to early October 2026, the threat actor targeted South Korean financial organizations with extensive activity leveraging ARTEX and LLMs." (§3) — Attacker files give dates, targets and ARTEX/LLM use
  - "Targeted organizations overlap with those identified in industry reporting." (§3) — Links attacker-side evidence to publicly reported victims
- **Contradicting / qualifying:**
  - "beginning in late September 2026, several South Korean financial organizations experienced data breaches. At one affected bank, the threat actor reportedly breached a loan progress inquiry service used by financial brokers." (§2) — Victim details rely on industry reports, hedged as 'reportedly'
  - "As of this writing, the number of organizations affected remains unconfirmed." (§2) — Scale of the campaign is not established
- **Tags:** financial-sector, south-korea, artex, agentic-ai, exfiltration, campaign

### F2. CrowdStrike found the activity through attacker-controlled open directories that exposed a Claude Code CLAUDE.md with a Chinese-language pentesting prompt, plus Claude Code session histories, ARTEX configuration files and Claude memory files.

- **Evidence status:** Supported · **Sections:** §1, §3 · **Section:** Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance; ARTEX Infrastructure Analysis
- **Detail:** The CLAUDE.md sat on the ARTEX host 38.244.50[.]120 (port 18899) and named a Hong Kong-based IP, whose own open directories held the session histories and configs; this is CrowdStrike's primary evidence.
- **Source's confidence language:** not stated
- **Supporting:**
  - "The markdown document contained a Chinese-language pentesting prompt that specified how the LLM should conduct pentesting activities. A threat actor-controlled Hong Kong–based IP address also appeared in the document." (§3) — Content of the exposed CLAUDE.md and pivot to Hong Kong IP
  - "Analysis of the Hong Kong-based IP address identified additional open directories that contained Claude Code session histories, ARTEX configuration files, and Claude memory files." (§3) — Second set of exposed attacker files
  - "Analysis of threat actor-controlled open directories uncovered Claude Code session histories, ARTEX configuration files, and Claude memory files, providing direct insight into the threat actor's operational methodology and tooling." (§1) — CrowdStrike frames the files as direct insight into tradecraft
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** open-directory, infrastructure, claude-code, artex, opsec-failure

### F3. The actor ran a two-server set-up, with a Hong Kong-based IP as primary infrastructure and 38.244.50[.]120 hosting the ARTEX instance, using DeepSeek v4.1-flash as ARTEX's main LLM backend, GLM-5.3 and Grok 4.6 in other sessions, and nine proxy IP addresses.

- **Evidence status:** Supported · **Sections:** §3, §6, §7 · **Section:** ARTEX Infrastructure Analysis; IOCs; MITRE ATT&CK
- **Detail:** CrowdStrike says DeepSeek was likely accessed through the likely LLM API proxy/reseller xcai[.]pro; the proxy IPs are listed as IOCs and mapped to T1090 Proxy.
- **Source's confidence language:** 'likely' (ARTEX instance 'likely responsible'; DeepSeek 'likely accessed' via 'likely' reseller)
- **Supporting:**
  - "The Hong Kong-based IP address serves as the primary attacker-controlled infrastructure, and the IP address 38.244.50[.]120 hosts the ARTEX instance likely responsible for the described Korean attacks." (§3) — Two-server architecture from session histories
  - "The ARTEX instance used DeepSeek v4.1-flash as the primary LLM backend, and the threat actor supplemented this LLM with GLM-5.3 (Zhipu AI) and Grok 4.6 for additional Claude Code sessions." (§3) — Names the LLMs behind the operation
  - "Analysis of Claude Code sessions showed the threat actor also used the following proxy IP addresses during the ARTEX-related activity" (§3) — Proxy use drawn from session histories
- **Contradicting / qualifying:**
  - "The threat actor likely accessed DeepSeek via the likely LLM API proxy/reseller xcai[.]pro." (§3) — LLM access path is hedged twice with 'likely'
- **Tags:** infrastructure, llm, deepseek, proxy, iocs, artex

### F4. The activity is not attributed to a named adversary, but CrowdStrike assesses with moderate confidence that the actor is likely a Chinese speaker and financially motivated.

- **Evidence status:** Partially supported · **Sections:** §1, §3 · **Section:** Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance; ARTEX Infrastructure Analysis
- **Detail:** The basis given is the use of the Chinese-developed ARTEX and Chinese-language prompts; the actor also asked Claude where Korean breach data is sold and for help finding Korean Telegram data-sales groups.
- **Source's confidence language:** This assessment is made with moderate confidence
- **Supporting:**
  - "This assessment is made with moderate confidence based on the use of the Chinese-developed tool ARTEX and observed Chinese-language prompts." (§1) — States confidence level and basis for language judgement
  - "the threat actor asked Claude where threat actors typically sell Korean data breach information and asked Claude for assistance in finding Korean Telegram data sales groups." (§3) — Prompts point to intent to monetise stolen data
- **Contradicting / qualifying:**
  - "While this activity has not been attributed to a named adversary, the threat actor is likely a Chinese speaker and financially motivated." (§1) — No named-adversary attribution; judgement is probabilistic
- **Tags:** attribution, financial-motivation, chinese-speaking, moderate-confidence

### F5. A Claude Code session asked Claude to write a security researcher résumé listing the ARTEX activity results and supplied personal details that likely belong to the actor, but CrowdStrike cannot definitively link them.

- **Evidence status:** Partially supported · **Sections:** §4 · **Section:** Possible Threat Actor Details
- **Detail:** The same Telegram username appears in sessions researching a Telegram-based NFT gift marketplace and was used by an unknown actor against a possible Chinese payment platform; this is a lead, not an identification.
- **Source's confidence language:** 'likely belong to the threat actor'; 'cannot definitively associate'
- **Supporting:**
  - "In one Claude Code session, the user asked Claude to create a security researcher résumé that specifically included bullet points conveying the results of the ARTEX-related activity." (§4) — Source of the possible persona details
  - "Claude Code sessions conducting vulnerability research on a Telegram-based NFT gift marketplace also used the Telegram username YY520CN." (§4) — Username reused across other activity
- **Contradicting / qualifying:**
  - "While the personal details included in the prompt likely belong to the threat actor who conducted the ARTEX-related activity, currently available information cannot definitively associate these details with the threat actor." (§4) — Report says the link to the actor is not confirmed
- **Tags:** attribution, persona, opsec-failure, telegram

### F6. CrowdStrike says the activity shows AI tooling can let a financially motivated actor run multiple intrusions in a short time, and assesses adversaries will likely keep experimenting with AI tooling to raise tempo and capability.

- **Evidence status:** Partially supported · **Sections:** §5, §1 · **Section:** Assessment
- **Detail:** This is the report's forward-looking judgement; the campaign's roughly two-week window and multiple victims are the in-report basis, and no tempo metrics are given.
- **Source's confidence language:** CrowdStrike Intelligence assesses that adversaries will likely continue
- **Supporting:**
  - "This activity demonstrates how AI tooling can enable a financially motivated threat actor to conduct multiple intrusions within a short time span." (§5) — Core claim about AI-enabled tempo
  - "CrowdStrike Intelligence assesses that adversaries will likely continue to experiment with implementing AI tooling in their operations to enhance their operational tempo and capabilities." (§5) — Forward-looking assessment with estimative language
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** agentic-ai, operational-tempo, assessment, trend

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Campaign window | late September to early October 2026 | §1 | "The campaign was active from late September to early October 2026." |
| Number of affected organisations | remains unconfirmed | §2 | "As of this writing, the number of organizations affected remains unconfirmed." |
| Proxy IP addresses used | 9 listed (Table 1) | §3 | "Analysis of Claude Code sessions showed the threat actor also used the following proxy IP addresses during the ARTEX-related activity" |

## Entities and where they appear

- **Threat actors:** Unknown threat actor (not attributed to a named adversary) — §1, §2, §3, §4, §5
- **Malware and tools:** ARTEX — §1, §2, §3, §4, §7; Claude Code — §1, §3, §4; DeepSeek v4.1-flash — §3; GLM-5.3 (Zhipu AI) — §3; Grok 4.6 — §3
- **Attack techniques named:** T1583.003 Acquire Infrastructure: Virtual Private Server; T1588.007 Obtain Capabilities: Artificial Intelligence; T1090 Proxy
- **Protocols and technologies:** agentic AI pentesting tool (ARTEX), large language models (LLMs), Claude Code session histories and CLAUDE.md / Claude memory files, LLM API proxy/reseller (xcai[.]pro), open directories on attacker servers, proxy IP addresses, loan progress inquiry service, employee mobile work-support system, Telegram
- **Sectors:** financial services, banking
- **Regions:** South Korea, Hong Kong (attacker infrastructure), China (tool origin; suspected actor location)

## Section map

| Section | Heading |
|---|---|
| 1 | Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance |
| 2 | Details |
| 3 | ARTEX Infrastructure Analysis |
| 4 | Possible Threat Actor Details |
| 5 | Assessment |
| 6 | IOCs |
| 7 | MITRE ATT&CK |
| 8 | Additional Resources |

## Limitations stated by the source

- "As of this writing, the number of organizations affected remains unconfirmed." (§2)
- "Activity at multiple organizations purportedly involved overlapping IP addresses. Reporting also suggested the attacker used ARTEX based on references to the string ARTEX in HTML files" (§2)
- "While this activity has not been attributed to a named adversary, the threat actor is likely a Chinese speaker and financially motivated." (§1)
- "currently available information cannot definitively associate these details with the threat actor." (§4)

## Quotes worth keeping

- "In this activity, the threat actor leveraged ARTEX, a recently released open-source agentic penetration testing (pentesting) tool developed in China, alongside large language models (LLMs)." (§1)
- "The markdown document contained a Chinese-language pentesting prompt that specified how the LLM should conduct pentesting activities." (§3)
- "This activity demonstrates how AI tooling can enable a financially motivated threat actor to conduct multiple intrusions within a short time span." (§5)
- "This assessment is made with moderate confidence based on the use of the Chinese-developed tool ARTEX and observed Chinese-language prompts." (§1)

## Analyst notes (Claude's judgement, not the source's)

My judgement: this is the primary origin report for the Korean finance cluster, and its own primary evidence is attacker-side only (exposed CLAUDE.md, Claude Code session histories, ARTEX configs and memory files); victim-side facts (which banks, which systems, overlapping IPs, the ARTEX string in HTML) are relayed from a single Korean press source (footnote 1, khan.co.kr) with 'reportedly'/'purportedly' hedging, and CrowdStrike does not show the session contents, prompts or exfiltration evidence, so the exfiltration and 'multiple intrusions' claims are asserted from material readers cannot check. Confidence language is sparse: only the Chinese-speaker/financial-motivation judgement carries 'moderate confidence'; infrastructure roles and the LLM access path are 'likely'. The ATT&CK table is thin and recorded as printed (T1583.003, T1588.007, T1090); it maps no intrusion, discovery or exfiltration techniques, so it cannot by itself drive a TWIN range scenario. For range testing, the useful details are ARTEX steered by a Chinese-language CLAUDE.md pentest prompt, DeepSeek v4.1-flash as the ARTEX backend with other LLMs in side sessions, a two-server split and proxy rotation, and the targeting of broker- and employee-facing web/mobile services; the actor's operational security failures (open directories, résumé prompt) are a detection lead rather than an ARTEX trait. The report includes personal identifiers (name, phone, Telegram handle, date of birth, education, town) that it says it cannot definitively tie to the actor; I have not copied the phone number or date of birth here and they should be handled carefully in any TIA output.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1 | Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance -->

# Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance

CrowdStrike Intelligence identified infrastructure associated with a targeted campaign against South Korean financial organizations that resulted in exfiltrated data. The campaign was active from late September to early October 2026. Analysis of threat actor-controlled open directories uncovered Claude Code session histories, ARTEX configuration files, and Claude memory files, providing direct insight into the threat actor's operational methodology and tooling.

The use of agentic AI tooling alongside traditional offensive capabilities highlights the continued evolution CrowdStrike has observed in adversarial tradecraft. In this activity, the threat actor leveraged ARTEX, a recently released open-source agentic penetration testing (pentesting) tool developed in China, alongside large language models (LLMs). CrowdStrike’s intelligence collection capabilities enable close monitoring of such developments in adversarial tradecraft.

While this activity has not been attributed to a named adversary, the threat actor is likely a Chinese speaker and financially motivated. This assessment is made with moderate confidence based on the use of the Chinese-developed tool ARTEX and observed Chinese-language prompts.

<!-- section: 2 | Details -->

## Details

According to industry reports,<sup>1</sup> beginning in late September 2026, several South Korean financial organizations experienced data breaches. At one affected bank, the threat actor reportedly breached a loan progress inquiry service used by financial brokers. At another bank, the threat actor compromised an employee mobile work–support system. As of this writing, the number of organizations affected remains unconfirmed.

Activity at multiple organizations purportedly involved overlapping IP addresses. Reporting also suggested the attacker used ARTEX based on references to the string `ARTEX` in HTML files observed on a reportedly threat actor-controlled server.

<!-- section: 3 | ARTEX Infrastructure Analysis -->

### ARTEX Infrastructure Analysis

The IP address `38.244.50[.]120` was associated with the activity described and hosted an ARTEX instance and open directory containing a Claude Code markdown document at `http[:]//38.244.50[.]120:18899/.claude/CLAUDE.md`. The markdown document contained a Chinese-language pentesting prompt that specified how the LLM should conduct pentesting activities. A threat actor-controlled Hong Kong–based IP address also appeared in the document.

Analysis of the Hong Kong-based IP address identified additional open directories that contained Claude Code session histories, ARTEX configuration files, and Claude memory files. These files indicate that from late September 2026 to early October 2026, the threat actor targeted South Korean financial organizations with extensive activity leveraging ARTEX and LLMs. Targeted organizations overlap with those identified in industry reporting.

The Claude Code sessions reveal a two-server architecture: The Hong Kong-based IP address serves as the primary attacker-controlled infrastructure, and the IP address `38.244.50[.]120` hosts the ARTEX instance likely responsible for the described Korean attacks. The ARTEX instance used DeepSeek v4.1-flash as the primary LLM backend, and the threat actor supplemented this LLM with GLM-5.3 (Zhipu AI) and Grok 4.6 for additional Claude Code sessions. The threat actor likely accessed DeepSeek via the likely LLM API proxy/reseller `xcai[.]pro`.

Analysis of Claude Code sessions showed the threat actor also used the following proxy IP addresses during the ARTEX-related activity:

- `101.53.80[.]20`
- `205.214.59[.]31`
- `124.155.252[.]63`
- `154.201.79[.]246`
- `23.248.249[.]90`
- `23.158.220[.]98`
- `103.248.148[.]84`
- `203.160.133[.]172`
- `209.209.85[.]38`

In addition to conducting ARTEX-related operations, the threat actor asked Claude where threat actors typically sell Korean data breach information and asked Claude for assistance in finding Korean Telegram data sales groups.

<!-- section: 4 | Possible Threat Actor Details -->

### Possible Threat Actor Details

In one Claude Code session, the user asked Claude to create a security researcher résumé that specifically included bullet points conveying the results of the ARTEX-related activity. The prompt included the following personal details:

- Name: `YY`
- Phone: `17820191556`
- Telegram: `@YY520CN`
- Age: `26` (though the attacker initially provided the date of birth `2007-09-22`)
- Education: `South China University of Technology`
- Location: `Maoming, Guangdong, China`

Claude Code sessions conducting vulnerability research on a Telegram-based NFT gift marketplace also used the Telegram username YY520CN. An unknown threat actor also employed this username to target a possible Chinese payment platform. While the personal details included in the prompt likely belong to the threat actor who conducted the ARTEX-related activity, currently available information cannot definitively associate these details with the threat actor.

<!-- section: 5 | Assessment -->

## Assessment

The use of agentic AI tooling alongside traditional offensive capabilities highlights the continued evolution observed by CrowdStrike in adversarial tradecraft. This activity demonstrates how AI tooling can enable a financially motivated threat actor to conduct multiple intrusions within a short time span. CrowdStrike Intelligence assesses that adversaries will likely continue to experiment with implementing AI tooling in their operations to enhance their operational tempo and capabilities.

<!-- section: 6 | IOCs -->

### IOCs

This table details the IOCs related to the information provided in this report.

| Table 1. IOCs |  | 
|---|---|
| IOC | Description | 
| `101.53.80[.]20` | Proxy IP address | 
| `205.214.59[.]31` | Proxy IP address | 
| `124.155.252[.]63` | Proxy IP address | 
| `154.201.79[.]246` | Proxy IP address | 
| `23.248.249[.]90` | Proxy IP address | 
| `23.158.220[.]98` | Proxy IP address | 
| `103.248.148[.]84` | Proxy IP address | 
| `203.160.133[.]172` | Proxy IP address | 
| `209.209.85[.]38` | Proxy IP address | 
| `38.244.50[.]120` | Threat actor-controlled IP address | 

<!-- section: 7 | MITRE ATT&CK -->

### MITRE ATT&CK

This table details the tactics and techniques described in this report.

| Table 2. MITRE ATT&CK |  |  | 
|---|---|---|
| Tactic | Technique | Observables | 
| Resource Development | T1583.003 - Acquire Infrastructure: Virtual Private Server | The threat actor acquires infrastructure at multiple IP addresses to establish command-and-control operations. | 
|  | T1588.007 - Obtain Capabilities: Artificial Intelligence | The threat actor obtains and deploys ARTEX, an open-source Chinese-developed agentic penetration testing tool, to conduct attacks against South Korean financial sector organizations. | 
| Command and Control | T1090 - Proxy | The threat actor used multiple proxy IP addresses during the ARTEX-related activity. | 

<!-- section: 8 | Additional Resources -->

#### Additional Resources

- *Learn more about [CrowdStrike Counter Adversary Operations](https://www.crowdstrike.com/en-us/platform/threat-intelligence/) threat intelligence and threat hunting, or [request a demo](https://www.crowdstrike.com/en-us/platform/threat-intelligence/counter-adversary-operations-demo-request/).*
- *Tune in to the [Adversary Universe podcast](https://www.crowdstrike.com/en-us/resources/adversary-universe-podcast/), where CrowdStrike reveals the threat actors behind the latest cyberattacks.* 

<sup>1</sup> https\[:\]//www.khan\[.\]co\[.\]kr/en/article/202610042320007