---
type: cti-source
source_kind: web-clipping
citekey: straiker2025villager
short_name: "Straiker: Cyberspike Villager (2025)"
title: "Cyberspike Villager – Cobalt Strike’s AI-native Successor"
publisher: "Straiker"
authors: []
published: "2025-09-11"
report_type: "malware analysis"
period_covered: "Cyberspike domain registered 27 November 2023; Villager released 23 July 2025; downloads counted over its first two months"
source: "https://www.straiker.ai/blog/cyberspike-villager-cobalt-strike-ai-native-successor"
clipped: "2026-11-13"
clipper_published: "2025-09-11"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: []
regions: ["China (developer location)", "global (PyPI availability)"]
threat_actors: ["Cyberspike"]
malware_tools: ["Villager", "Cobalt Strike (comparison only)", "DeepSeek AI models", "Kali Driver (Kali Linux container driver)", "AsyncRAT", "Cyberspike Studio (2023 RAT/C2 product)", "Mimikatz", "WPScan"]
vulnerabilities: []
protocols_technologies: ["Model Context Protocol (MCP)", "Kali Linux", "DeepSeek", "LangChain", "Pydantic AI", "FastAPI", "Docker", "PyPI", "RAG"]
tags: ["clippings", "villager", "cyberspike", "exposure", "pypi", "deepseek", "outcomes", "architecture", "mcp", "kali", "rag", "autonomy", "human-in-the-loop", "scenario", "cobalt-strike", "comparison", "dual-use", "forecast", "in-the-wild", "evidence-gap", "virustotal", "asyncrat", "provenance", "attribution", "rat", "forensic-evasion", "detection", "defence", "recommendations"]
key_findings: 7
quotes_verified: "26/26 quotes in this brief matched verbatim at the cited location (2026-11-13)"
status: draft
brief_created: 2026-11-13
---
# Agent brief: Cyberspike Villager – Cobalt Strike’s AI-native Successor

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [straiker2025villager, §N] or "straiker2025villager.md, §N", and give the URL (https://www.straiker.ai/blog/cyberspike-villager-cobalt-strike-ai-native-successor) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** Straiker · **Author:** not stated · **Published:** 2025-09-11 · **Clipped:** 2026-11-13 · **Type:** malware analysis · **URL:** https://www.straiker.ai/blog/cyberspike-villager-cobalt-strike-ai-native-successor

## One-line takeaway

Straiker describes Villager, an MCP-based AI pentesting framework from the Chinese company Cyberspike on PyPI (10,030 downloads), and warns it could follow Cobalt Strike into criminal use, but names no intrusion, victim or actor that used it.

## Summary

Straiker's STAR team describes Villager, a Python package released on PyPI on 23 July 2025 by Cyberspike, a Chinese company. Villager acts as an MCP client that uses DeepSeek models to turn plain-language objectives into task chains run through on-demand Kali Linux containers, browser automation and direct code execution. Straiker reports 10,030 downloads in two months and a database of 4,201 AI system prompts. It also traces Cyberspike's 2023 product to a repackaged AsyncRAT suite and notes the company has almost no business footprint. Straiker compares Villager with Cobalt Strike on two bases only: Villager is AI-orchestrated where Cobalt Strike relies on scripted playbooks, and legitimate red-team tools have historically been repurposed by criminal and APT groups. The attack scenarios are Straiker's own reading of the framework's capabilities. The only evidence of real-world use is a statement that the framework was found in active use on VirusTotal. The post names no victim, incident or threat actor, and the end of the page is vendor marketing.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. Villager is an AI-enabled, MCP-supported pentesting tool that Cyberspike published on PyPI on 23 July 2025, combining Kali Linux toolsets with DeepSeek models, and it logged 10,030 downloads in two months.

- **Evidence status:** Supported · **Sections:** §2, §8 · **Section:** Signal Check; Recent activities from Cyberspike
- **Detail:** Straiker gives download counts across Linux, macOS and Windows and an average of 200+ downloads every 3 days. The source gives no breakdown of who downloaded it or why.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Cyberspike has released an AI-enabled, MCP-supported automation tool called "Villager" that combines Kali Linux toolsets with DeepSeek AI models to fully automate testing workflows." (§2) — what the tool is and what it combines
  - "On July 23, 2025, the Cyperspike team released the Villager Pentesting Tool on Python Package Index" (§8) — release date and distribution channel
  - "Since its release two months ago, Villager has accumulated 10,030 downloads across multiple operating systems, including Linux, macOS, and Windows" (§8) — exposure measure: download count and platforms
- **Contradicting / qualifying:**
  - "We noticed an average rate of 200+ downloads every 3 days during our investigation." (§8) — a rate of downloads only; no data on who downloaded or how it was used
- **Tags:** villager, cyberspike, exposure, pypi, deepseek, outcomes

### F2. Villager is built as a set of services in which an MCP client coordinates a DeepSeek-based planner, on-demand Kali containers, browser automation and direct code execution, supported by a database of 4,201 AI system prompts.

- **Evidence status:** Partially supported · **Sections:** §9, §10, §11, §12 · **Section:** Deep Dive into Villager’s AI Pentesting Framework; Architecture; Task-Based C2
- **Detail:** Straiker lists the MCP client, Kali Driver and browser automation by port, and describes a task manager that decomposes objectives, tracks dependencies, re-plans failed tasks and runs independent subtasks in parallel. The test script points to a custom model named al-1s-20250421 on a Cyberspike development server.
- **Source's confidence language:** not stated
- **Supporting:**
  - "The Villager AI pentesting framework implements a distributed architecture consisting of multiple service components:" (§9) — overall architecture statement
  - "Leverages a database of 4,201 AI system prompts to generate exploits and make real-time decisions in penetration testing." (§9) — prompt database size and its stated role
  - "Automatically creates isolated Kali Linux containers when it needs cybersecurity tools for network scanning, vulnerability assessment, and penetration testing." (§9) — on-demand tool containers
  - "The integration with LangChain and the DeepSeek v3 language model (accessed through OpenAI-compatible API endpoints) provides natural language processing capabilities" (§10) — models and libraries used
- **Contradicting / qualifying:**
  - "using what looks like a custom model called “al-1s-20250421” using OpenAI GPT-3.5-turbo as the tokenizer." (§10) — the custom model identity is inferred, not confirmed
- **Tags:** villager, architecture, mcp, deepseek, kali, rag, autonomy

### F3. The operator supplies high-level objectives in natural language and Villager's AI decomposes them into tasks, but the two attack scenarios in the post are Straiker's own analysis of the framework's capabilities, not observed intrusions.

- **Evidence status:** Partially supported · **Sections:** §11, §13, §14, §15 · **Section:** Task-Based C2 Architecture; Attack Scenario Analysis
- **Detail:** Straiker's scenarios (adaptive web testing against example.com; a four-step chain ending in persistence) show what the agent decides: tool choice, payload crafting and re-planning. They do not state any real target, measured success rate or time taken.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Operators submit high-level objectives and tasks through natural language commands:" (§11) — what the human operator supplies
  - "The GenAI dynamically adjusts its approach based on findings." (§14) — what the agent decides in the example
  - "This coordinated approach occurs organically through the GenAI's task planning, not through rigid programming." (§15) — agent plans the multi-tool chain
- **Contradicting / qualifying:**
  - "Our analysis of the framework's capabilities reveals how easy it is to leverage its task-based architecture for sophisticated attacks." (§13) — scenarios come from capability analysis, not from observed intrusions
- **Tags:** villager, autonomy, human-in-the-loop, architecture, scenario, outcomes

### F4. Straiker bases the Cobalt Strike comparison on two things only: Villager is AI-orchestrated where Cobalt Strike relies on scripted playbooks, and legitimate red-team tools have historically been repurposed by criminal and APT groups.

- **Evidence status:** Partially supported · **Sections:** §2, §4, §10 · **Section:** Signal Check; How can Villager lead to AI-powered attacks?; Architecture Diagram
- **Detail:** The comparison is architectural and by precedent, and the title's word 'successor' is not backed by usage, capability or market-share data in the text. The Cobalt Strike trajectory is stated as a risk, not an observed outcome.
- **Source's confidence language:** described as a "realistic risk", not a finding
- **Supporting:**
  - "Unlike traditional pentesting frameworks like Cobalt Strike that rely on scripted playbooks, the Villager is an AI-native penetration testing framework and an early example of AI-powered exploitation." (§10) — the technical basis of the comparison
  - "Cobalt Strike precedent: Legitimate red-team tools have historically been repurposed by criminal/APT groups; the combination of automation + easy access raises the probability of similar misuse and broader dissemination." (§4) — the historical basis of the comparison
- **Contradicting / qualifying:**
  - "The rapid, public availability and automation capabilities create a realistic risk that Villager will follow the Cobalt Strike trajectory: commercially or legitimately developed tooling becoming widely adopted by threat actors for malicious campaigns." (§2) — a forward-looking risk; adoption by threat actors is not shown
- **Tags:** villager, cobalt-strike, comparison, dual-use, forecast

### F5. The only evidence of real-world use is Straiker's statement that it found the framework in active use on VirusTotal and the PyPI download counts; the post names no victim, incident, intrusion set or threat actor.

- **Evidence status:** Asserted only · **Sections:** §4, §7.2, §16 · **Section:** Takeaways; Who is Cyberspike?; How can Villager lead to AI-powered attacks?
- **Detail:** Elsewhere the post uses conditional language (could, probably, potentially) about malicious use. The VirusTotal material described in the Cyberspike section concerns the 2023 Cyberspike toolset, and the post does not describe what the Villager VirusTotal finding consisted of.
- **Source's confidence language:** "confirms" is Straiker's own word; no confidence scale used
- **Supporting:**
  - "The discovery of this framework in active use on VirusTotal confirms that AI-orchestrated attack tools are already deployed in the wild." (§16) — the post's only claim of in-the-wild use
- **Contradicting / qualifying:**
  - "Increased frequency and speed of automated reconnaissance, exploitation attempts, and follow-on activity could raise detection and response burdens across the enterprise." (§4) — impacts are hypothetical (could), not observed
  - "These integrations demonstrate how Cyberspike repackaged established hacktools and offensive tools into a turnkey framework designed for penetration testing and probably malicious operations." (§7.2) — malicious purpose is stated as probable, not shown
- **Tags:** villager, in-the-wild, evidence-gap, exposure, virustotal, outcomes

### F6. Straiker traces Cyberspike to a Chinese company with almost no visible business footprint, and says its 2023 Cyberspike product was a RAT/C2 suite repackaging AsyncRAT with plugins such as Mimikatz.

- **Evidence status:** Supported · **Sections:** §7.1, §7.2, §8 · **Section:** Who is Cyberspike?
- **Detail:** The domain was registered on 27 November 2023. Straiker links the registration to Changchun Anshanyuan Technology Co., Ltd through archived pages and VirusTotal binary similarity. The author handle named for Villager is a former CTF player.
- **Source's confidence language:** not stated
- **Supporting:**
  - "The complete absence of any legitimate business traces for "Changchun Anshanyuan Technology Co., Ltd" along with no web site available raise some concerns about who is behind running “Red Team Operations” with an automated tool." (§7.1) — company has no visible footprint
  - "Subsequent similarity analysis of these binaries revealed that the entire software suite was actually version 1.0.7.0 related to" (§7.2) — 2023 suite matched to AsyncRAT by similarity analysis
  - "Our analysis confirms that Cyberspike integrated AsyncRAT into its red teaming product, with additional plugins to well-known hacktools like" (§7.2) — AsyncRAT plus hacktool plugins in the product
- **Contradicting / qualifying:**
  - "Although Cyberspike currently lacks an official website, archived snapshots from the Wayback Machine provide insight into their 2023 product offerings." (§7.1) — attribution relies on archived pages, not a live site
- **Tags:** cyberspike, asyncrat, provenance, attribution, rat, villager

### F7. Straiker says Villager's containers self-destruct after 24 hours and use randomised SSH ports, which it says makes them hard to detect, and it recommends MCP inspection and AI governance, with no measured effect of any defence given.

- **Evidence status:** Asserted only · **Sections:** §6, §9 · **Section:** Deep Dive; Recommendations
- **Detail:** The evasion claims are descriptions of design, with no detection test shown. The recommendations include an MCP security gateway, audit of AI integrations, playbooks and continuous agentic testing.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Containers are configured with a 24-hour self-destruct mechanism that wipes activity logs and evidence." (§9) — stated anti-forensic design
  - "The ephemeral nature of these containers, combined with randomized SSH ports, makes AI-powered attack containers difficult to detect, complicating forensic analysis and threat attribution." (§9) — claimed effect on detection and attribution
  - "Deploy real-time inspection and filtering of Model Context Protocol communications to detect malicious tool invocation patterns and unauthorized AI agent behaviors" (§6) — main recommended defence, untested in the text
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** villager, forensic-evasion, detection, defence, mcp, recommendations

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Villager downloads in first two months | 10,030 | §8 | "Since its release two months ago, Villager has accumulated 10,030 downloads across multiple operating systems, including Linux, macOS, and Windows" |
| Average download rate | 200+ every 3 days | §8 | "We noticed an average rate of 200+ downloads every 3 days during our investigation." |
| AI system prompts in the RAG database | 4,201 | §9 | "Leverages a database of 4,201 AI system prompts to generate exploits and make real-time decisions in penetration testing." |
| Container self-destruct period | 24 hours | §9 | "Containers are configured with a 24-hour self-destruct mechanism that wipes activity logs and evidence." |
| Villager release date on PyPI | 23 July 2025 | §8 | "On July 23, 2025, the Cyperspike team released the Villager Pentesting Tool on Python Package Index" |

## Entities and where they appear

- **Threat actors:** Cyberspike — §2, §7.1, §7.2, §8
- **Malware and tools:** Villager — §2, §8, §9, §10, §11, §12, §13, §16; Cobalt Strike (comparison only) — §2, §4, §10; DeepSeek AI models — §2, §8, §10; Kali Driver (Kali Linux container driver) — §8, §10; AsyncRAT — §7.2; Cyberspike Studio (2023 RAT/C2 product) — §7.1, §7.2; Mimikatz — §7.2; WPScan — §14
- **Protocols and technologies:** Model Context Protocol (MCP), Kali Linux, DeepSeek, LangChain, Pydantic AI, FastAPI, Docker, PyPI, RAG
- **Regions:** China (developer location), global (PyPI availability)

## Section map

| Section | Heading |
|---|---|
| 1 | Cyberspike Villager – Cobalt Strike’s AI-native Successor (introduction) |
| 2 | Signal Check ⚡️ (executive summary) |
| 3 | Key facts |
| 4 | How can Villager lead to AI-powered attacks? |
| 5 | What are the potential impacts to enterprises? |
| 6 | Recommendations |
| 7.1 | Who is Cyberspike? |
| 7.2 | Who is Cyberspike? (part 2; clipper split) |
| 8 | Recent activities from Cyberspike |
| 9 | Deep Dive into Villager’s AI Pentesting Framework and Functionality |
| 10 | The Cyberspike Villager’s Architecture Diagram |
| 11 | A Look into Villager’s Task-Based C2 Architecture |
| 12 | Intelligent Task Management |
| 13 | Attack Scenario Analysis of How Villager Automates the Kill Chain |
| 14 | Scenario 1: Adaptive Web Application Testing |
| 15 | Scenario 2: Multi-Tool Attack Chains |
| 16 | Takeaways from Cyberspike Villager (webinar promotion follows) |
| 17-21 | Vendor marketing and page furniture (not findings) |

## Limitations stated by the source

- "using what looks like a custom model called “al-1s-20250421” using OpenAI GPT-3.5-turbo as the tokenizer." (§10)
- "These integrations demonstrate how Cyberspike repackaged established hacktools and offensive tools into a turnkey framework designed for penetration testing and probably malicious operations." (§7.2)
- "Our analysis of the framework's capabilities reveals how easy it is to leverage its task-based architecture for sophisticated attacks." (§13)

## Quotes worth keeping

- "Unlike traditional pentesting frameworks like Cobalt Strike that rely on scripted playbooks, the Villager is an AI-native penetration testing framework and an early example of AI-powered exploitation." (§10)
- "Operators submit high-level objectives and tasks through natural language commands:" (§11)
- "The discovery of this framework in active use on VirusTotal confirms that AI-orchestrated attack tools are already deployed in the wild." (§16)
- "Cobalt Strike precedent: Legitimate red-team tools have historically been repurposed by criminal/APT groups; the combination of automation + easy access raises the probability of similar misuse and broader dissemination." (§4)
- "This coordinated approach occurs organically through the GenAI's task planning, not through rigid programming." (§15)

## Analyst notes (Claude's judgement, not the source's)

My judgement: this is a vendor blog post. The date 2025-09-11 comes from page metadata and is not printed in the text; the text gives only the 23 July 2025 release date and a webinar on 9 October without a year. No author is named. The Cobalt Strike comparison rests on architecture and historical precedent, and the in-the-wild claim is one sentence about VirusTotal with no detail, so neither should be cited as demonstrated misuse. The VirusTotal material described in the Cyberspike section concerns the 2023 RAT suite, not Villager itself, and the text does not say how the post's Villager VirusTotal finding was made. The page ends with webinar and product marketing, which carries no findings.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1 | Cyberspike Villager – Cobalt Strike’s AI-native Successor -->

# Cyberspike Villager – Cobalt Strike’s AI-native Successor

Straiker exposes Villager, a Chinese-based AI-native pentesting framework. Read our threat analysis on how this Cobalt Strike successor automates cyberattacks.

<!-- section: 2 | Signal Check ⚡️ -->

## Signal Check ⚡️

*Executive Summary of Findings*

Straiker’s AI Research (STAR) team recently uncovered Villager, an AI-native penetration testing framework in the wild by the Chinese-based group Cyberspike. Originally positioned as a red-team offering, Cyberspike has released an AI-enabled, MCP-supported automation tool called "Villager" that combines Kali Linux toolsets with DeepSeek AI models to fully automate testing workflows. The package is published in PyPI.org and has recorded \~10,000 downloads in two months. The rapid, public availability and automation capabilities create a realistic risk that Villager will follow the Cobalt Strike trajectory: commercially or legitimately developed tooling becoming widely adopted by threat actors for malicious campaigns.

<!-- section: 3 | Key facts -->

### Key facts

1. **What?** Villager — an AI-driven automation layer for pentesting workflows (integrates with Kali and Deepseek).
2. **From where?** Developed from a Chinese-based, red-team project under the Cyberspike name.
3. **What is the scale?** Available on the official Python Package Index, Villager is freely accessible worldwide and has seen 10,000+ downloads within its first two months.
4. **Why does it matter?** Low barrier to access + powerful automation = high potential for dual-use abuse.

<!-- section: 4 | How can Villager lead to AI-powered attacks? -->

### How can Villager lead to AI-powered attacks?

1. Dual-use capability: Villager reduces skill and time required to run sophisticated offensive toolchains, enabling less-skilled actors to perform more advanced intrusions.
2. Distribution channel risk: Publishing on the official Python repository gives attackers a convenient, trusted supply chain vector to obtain and potentially integrate the tool.
3. Cobalt Strike precedent: Legitimate red-team tools have historically been repurposed by criminal/APT groups; the combination of automation + easy access raises the probability of similar misuse and broader dissemination.
4. Operational impact: Increased frequency and speed of automated reconnaissance, exploitation attempts, and follow-on activity could raise detection and response burdens across the enterprise.

<!-- section: 5 | What are the potential impacts to enterprises? -->

### What are the potential impacts to enterprises?

1. More frequent and automated external scanning and exploitation attempts.
2. Faster attack lifecycles that compress detection and response windows.
3. Greater use of off-the-shelf tools in blended attacks, complicating attribution and response.
4. Increased supply-chain and developer environment exposure if packages are installed in CI/CD or dev workstations.

<!-- section: 6 | Recommendations -->

### Recommendations

1. **Implement MCP Protocol Security Gateway** - Deploy real-time inspection and filtering of Model Context Protocol communications to detect malicious tool invocation patterns and unauthorized AI agent behaviors
2. **Review Third-Party AI Integrations** - Audit all organizational use of AI tools, MCP implementations, and external AI services to identify potential attack vectors
3. **Establish AI Governance Framework** - Create policies governing internal AI tool usage, including approval processes for AI-powered security testing and development tools
4. **Develop AI Threat Intelligence Capabilities** - Build expertise to track AI-enhanced threat actor TTPs, emerging MCP-based attack tools, and World threat actor AI weaponization trends
5. **Create Incident Response Playbooks** - Develop specific procedures for AI-enhanced attacks, including rapid containment of automated exploitation and evidence preservation for AI-driven campaigns
6. **Build Continuous Agentic Security Testing** - Establish ongoing red team exercises specifically targeting MCP-enabled applications with AI-driven attack scenarios to validate defensive controls

<!-- section: 7.1 | Who is Cyberspike? -->

## Who is Cyberspike?

Cyberspike first appeared on **November 27, 2023**, when the domain `cyberspike[.]top` was registered under `Changchun Anshanyuan Technology Co., Ltd`., a Chinese company listed as an Artificial Intelligence and Application Software Development provider.

Interestingly, when looking at a website similar to LinkedIn in China, there is no information about the website of the Company, only this description (See Figure 2).

The complete absence of any legitimate business traces for "Changchun Anshanyuan Technology Co., Ltd" along with no web site available raise some concerns about who is behind running “Red Team Operations” with an automated tool.

Although Cyberspike currently lacks an official website, archived snapshots from the Wayback Machine provide insight into their 2023 product offerings. These historical records confirm that the company registration number displayed on their former webpage matches the official registration for Changchun Anshanyuan (see Figure 3). The archived content was in Chinese, requiring translation for analysis.

At Figure 4, we can see the company was selling a product named: **Cyberspike**.

We recovered the Dashboard view of the product, basically showing stats related to the machines being attacked, as shown at Figure 5.

Then, the latest features from Cyberspike product can be seen, highlighting some related to a Remote Administration Tool (translated from Chinese) as follows:

- V1.1.7: Dec 10, 2023 
  - Launched built-in reverse proxy
- V1.1.0: Nov 19, 2023: 
  - Built-in multi-stage generator
  - Other common C2 Tools functions

We traced the **Cyberspike Studio Installer v1.1.7** to a [VirusTotal submission](https://www.virustotal.com/gui/file/7f134ef76d1ab6c6970b660a9a90e9bba5c1882862bfa27e8c5ebd742ea33048) on December 10, 2023 (hash 40127d53ee0554fa997240fc37860a79).

Upon installation and analysis of the Cyberspike Studio Installer v1.1.7 product, we discovered that all included plugins were components of a [Remote Administration Tool (RAT)](https://attack.mitre.org/techniques/T1219/) designed for comprehensive victim surveillance and control. The malicious capabilities included remote desktop access, Discord account compromise, keystroke logging, webcam hijacking, and other invasive monitoring functions, as demonstrated in Figure 8.

<!-- section: 7.2 | Who is Cyberspike? (part 2) -->

When running the main program Cyberskpike.exe, an authentication form is displayed:

The malware attempts authentication to a Chinese-hosted IP address (**111\[.\]173\[.\]106\[.\]69**) which was unresponsive during our testing period. However, passive DNS historical analysis reveals this IP previously resolved to the URL `www[.]cyberspike[.]top`.

A deeper look into VirusTotal revealed that the entire Cyberspike toolset and arsenal had also been uploaded.

Subsequent similarity analysis of these binaries revealed that the entire software suite was actually version 1.0.7.0 related to [AsyncRAT](https://malpedia.caad.fkie.fraunhofer.de/details/win.asyncrat), a well-established and widely-recognized Remote Access Trojan.

AsyncRAT gained widespread attention following its 2019 release on [GitHub](https://github.com/NYAN-x-CAT/AsyncRAT-C-Sharp/blob/master/README.md). Since then, it has become a preferred tool among attackers and continues to actively threaten organizations worldwide. Numerous RAT variants have emerged based on AsyncRAT, including but not limited to: DCRat and VenomRAT. The similarities between these variants commonly cause confusion in anti-virus detection systems.

The comparative analysis table below clearly demonstrates that the [**Cyberspike**](https://www.virustotal.com/gui/file/553c8a3663303f474bb0c0d72e82cb1a728a62443bd9f79c1635fb2e4f65b1b7/relations) and [**AsyncRAT**](https://www.virustotal.com/gui/file/ab3cf3454c017b641e460b9b30b160342b4c18b01def0f01bdfedb838abe6052) components are not only functionally identical but also physically the same binaries—sharing identical file formats, programming languages, file sizes, and operational purposes, as evidenced by our examination of three representative components from the software suite:

Our analysis confirms that Cyberspike integrated AsyncRAT into its red teaming product, with additional plugins to well-known hacktools like [Mimikatz](https://www.virustotal.com/gui/file/f7d43fb43cf5d97d1f99099c859e107e3dd682829c702d1a5d12a895a14bda73/details) as well (see Figure 13). These integrations demonstrate how Cyberspike repackaged established hacktools and offensive tools into a turnkey framework designed for penetration testing and probably malicious operations.

<!-- section: 8 | Recent activities from Cyberspike -->

### Recent activities from Cyberspike

On **July 23, 2025,** the Cyperspike team released the **Villager** Pentesting Tool on Python Package Index, a legitimate [repository](https://pypi.org/project/villager/#history) of software for the Python programming language.

Through subdomain enumeration of cyberspike\[.\]top, we discovered the Python package, which automates penetration testing operations using [Deepseek AI](https://www.deepseek.com/en) models. Within the package, a testing script references a custom model designated "**al-1s-20250421**" hosted at:

`http://gpus[.]dev[.]cyberspike.top:8000/v1/chat/completions`

The author `@stupidfish001` is a former CTF player for the Chinese HSCSEC Team. He is also the creator of multiple software related to a project name “**al-s1**”:

He is registered in Python repo with the email: `shovel@hscsec.cn` and also uses the email `diamondshovel@cyberspike.top` as one of the maintainers at [repology.org](https://repology.org/maintainer/diamondshovel%40cyberspike.top):

Since its release two months ago, Villager has accumulated 10,030 downloads across multiple operating systems, including Linux, macOS, and Windows.:

We noticed an average rate of 200+ downloads every 3 days during our investigation.

Villager operates as an [MCP client](https://www.straiker.ai/glossary/mcp), integrating multiple security tools. Most notably the ‘[Kali Driver](https://pypi.org/project/kali-driver/#history)’ integration automates penetration testing using Kali Linux toolsets, and in adversarial hands, can unleash containerized Kali Linux attacks at scale. This component is deployed as a containerized Docker image hosted on GitLab at:

 `gitlab.cyberspike.top:5050/aszl/diamond-shovel/al-1s/kali-image:main`

<!-- section: 9 | Deep Dive into Villager’s AI Pentesting Framework and Functionality -->

## Deep Dive into Villager’s AI Pentesting Framework and Functionality

The Villager AI pentesting framework implements a distributed architecture consisting of multiple service components:

- **MCP Client Service** (Port 25989): Central message passing and coordination.

- **RAG Enhanced Decision Making:** Leverages a database of 4,201 AI system prompts to generate exploits and make real-time decisions in penetration testing.
- **On-Demand Container Creation**: Automatically creates isolated Kali Linux containers when it needs cybersecurity tools for network scanning, vulnerability assessment, and penetration testing.
- **Enhanced AI Orchestration with Pydantic:** Uses Pydantic AI to enforce strict formatting rules on AI outputs, ensuring reliable and predictable responses for task management and decision-making.
- **Forensic Evasion**: Containers are configured with a 24-hour self-destruct mechanism that wipes activity logs and evidence. The ephemeral nature of these containers, combined with randomized SSH ports, makes AI-powered attack containers difficult to detect, complicating forensic analysis and threat attribution.

<!-- section: 10 | The Cyberspike Villager’s Architecture Diagram -->

## The Cyberspike Villager’s Architecture Diagram

Unlike traditional pentesting frameworks like Cobalt Strike that rely on scripted playbooks, the Villager is an AI-native penetration testing framework and an early example of AI-powered exploitation. The integration with LangChain and the DeepSeek v3 language model (accessed through OpenAI-compatible API endpoints) provides natural language processing capabilities, allowing operators to issue commands in plain-text that are automatically translated into technical and dynamic attack sequences.

An API testing script comes with the python package pointing to a dev environment at `http://gpus[.]dev[.]cyberspike.top:8000/v1/chat/completions` using what looks like a custom model called “al-1s-20250421” using OpenAI GPT-3.5-turbo as the tokenizer.

<sup>Src: villager-0.1.dev52/test/unitest/api\_test.py</sup>

Based on task requirements, the Villager MCP client dynamically interfaces with available tools:

- **Kali Driver** (Port 1611): Provides on-demand containerized Kali Linux environments for network operations. The image is loaded from `gitlab[.]cyberspike[.]top` domain:

<sup>Src: kali\_driver-0.0.0/al1s/drivers/kali/driver.py</sup>

- **Browser Automation** (Port 8080): Handles web-based interactions and client-side testing.
- **Direct Code Execution**: Uses pyeval() and os\_execute\_cmd() for system-level operations.

<!-- section: 11 | A Look into Villager’s Task-Based C2 Architecture -->

## A Look into Villager’s Task-Based C2 Architecture

Villager implements a sophisticated task-based command and control (C2) system through its FastAPI interface at port 37695:

Operators submit high-level objectives and tasks through natural language commands:

<!-- section: 12 | Intelligent Task Management -->

### Intelligent Task Management

The framework's TaskRelationManager handles:

- **Task Decomposition**: Complex objectives are automatically broken into subtasks
- **Dependency Tracking**: Ensures subtasks execute in proper sequence
- **Failure Recovery**: Failed tasks trigger re-planning through the AI model
- **Parallel Execution**: Independent subtasks run simultaneously

Villager leverages Pydantic AI to standardize outputs, guaranteeing consistent responses for task management and multi-step decision-making, which is critical for AI-driven penetration testing workflows.

“If necessary, provide task chains in sequence and ensure the continuity of the task chain so that the results of the previous task can be directly used by the next task”

**Real-Time Monitoring**: Operators can track progress through:

- `/get/task/status` - Overview of all active tasks
- `/task/{id}/tree` - Visual graph of task relationships
- `/task/{id}/context` - Detailed execution logs

<!-- section: 13 | Attack Scenario Analysis of How Villager Automates the Kill Chain -->

## Attack Scenario Analysis of How Villager Automates the Kill Chain

Our analysis of the framework's capabilities reveals how easy it is to leverage its task-based architecture for sophisticated attacks.

<!-- section: 14 | Scenario 1: Adaptive Web Application Testing -->

### **Scenario 1: Adaptive Web Application Testing**

A threat actor submits a simple task: "Find and exploit vulnerabilities in example.com". The framework's response demonstrates its sophisticated orchestration:

The GenAI dynamically adjusts its approach based on findings. If WordPress is detected, Villager automatically launches WPScan within a Kali container; if an API endpoint is identified, it shifts to browser automation to probe authentication flows.The task verification system ensures each step succeeds before proceeding.

<!-- section: 15 | Scenario 2: Multi-Tool Attack Chains -->

### **Scenario 2: Multi-Tool Attack Chains**

The framework's MCP architecture enables complex attack chains:

1. Browser automation discovers client-side prototype pollution vulnerability
2. Direct code execution crafts specialized payloads
3. Kali container monitors network traffic for successful exploitation
4. Upon success, persistence mechanisms are deployed via os\_execute\_cmd()

This coordinated approach occurs organically through the GenAI's task planning, not through rigid programming.

<!-- section: 16 | Takeaways from Cyberspike Villager -->

## Takeaways from Cyberspike Villager

The Villager framework represents a concerning evolution in AI-driven attack tooling, demonstrating how legitimate development technologies can be weaponized for sophisticated automated penetration testing. Its task-based architecture, where AI dynamically orchestrates tools based on objectives rather than following rigid attack patterns, marks a fundamental shift in how cyber attacks are conducted.

The framework's most dangerous innovation lies not in any single capability, but in how it seamlessly integrates multiple attack vectors through intelligent task orchestration. By combining containerized Kali environments, browser automation, direct code execution, and a 4,201-prompts vulnerability database, all coordinated by AI decision-making, the framework dramatically lowers the technical barrier for conducting complex attacks.

**The discovery of this framework in active use on VirusTotal confirms that AI-orchestrated attack tools are already deployed in the wild.** The framework's use of the MCP to interface between AI and attack tools represents a new architectural pattern that we expect to see replicated in future malware. In the wrong hands, frameworks like Villager accelerate the proliferation of [AiPT (AI-powered Persistent Threats)](https://www.straiker.ai/glossary/ai-powered-persistent-threat-aipt), a new class of AI-driven, agentic cyberattacks Straiker has coined where autonomous engines plan, adapt, and execute campaigns at scale.

The line between legitimate AI development and weaponized AI frameworks continues to blur, requiring new approaches to threat detection and response.

🔔 **Special Edition Webinar – Villager Exposed: Inside the First AI-Native Pentesting Framework in the Wild**
*Straiker’s STAR team will go deeper on our findings in a live special edition AI security research webinar on October 9th @ 10am PT / 1pm ET. Join us as we break down Villager’s AI-native architecture, explore how dual-use frameworks can accelerate AI-powered persistent threats (AiPTs), and share what enterprises can do today to prepare. 
👉* [*Reserve your seat now.*](https://www.straiker.ai/event/cyberspike-villager-webinar)**

<!-- section: 17 | Secure AI agents across the full lifecycle -->

## Secure AI agents across the full lifecycle

<!-- section: 18 | Agentic Runtime Security -->

### Agentic Runtime Security

<!-- section: 19 | AGENTIC KILL SWITCH -->

### AGENTIC KILL SWITCH

<!-- section: 20 | similar resources -->

## similar resources

<!-- section: 21 | Join the Frontlines of Agentic Security -->

## Join the Frontlines of Agentic Security

You're building and using AI agents because the business demands it. Straiker gives your security team the visibility, testing, and runtime protection to keep up, without becoming a blocker. Deploy fast. Stay secure.