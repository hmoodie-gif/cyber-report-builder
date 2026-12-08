---
type: cti-source
source_kind: web-clipping
citekey: zscaler2026globalaicampaign
short_name: "Zscaler: inside a global AI-assisted hacking campaign (2026)"
title: "Inside a Global AI-Assisted Hacking Campaign"
publisher: "Zscaler ThreatLabz"
authors: []
published: "2026-10-21"
report_type: "vendor research blog"
period_covered: "Prompt history 4 August to 4 October 2026 (UTC); investigation October 2026"
source: "https://www.zscaler.com/blogs/security-research/inside-global-ai-assisted-hacking-campaign"
clipped: "2026-11-06"
clipper_published: "2026-10-21"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["financial services (South Korea)", "social and dating services", "SMS providers", "cryptocurrency and digital assets", "payment platforms", "gift-card portals", "gambling", "retail", "education", "logistics", "legal settlement / claims administration", "investment services"]
regions: ["Canada", "China", "Cuba", "Hong Kong", "India", "Indonesia", "Japan", "Kazakhstan", "Kenya", "Malaysia", "Nigeria", "South Africa", "South Korea", "Taiwan", "Thailand", "United Arab Emirates", "United Kingdom", "United States", "Vietnam"]
threat_actors: ["unnamed Chinese-speaking operator (no tracking name given by Zscaler)"]
malware_tools: ["ARTEX (customised local build, image artex-local:perf2-20261003)", "Claude Code", "Codex", "Grok (native terminal application and via grok2api bridge)", "grok2api", "tools/sync-all.sh", "sync-memory.sh", "tools/sync-cc-users.sh", "tools/project_context_hook.py", "nmap", "sqlmap", "nuclei", "httpx", "jadx", "apktool", "frida-tools", "xcai-shim.py"]
vulnerabilities: []
protocols_technologies: ["Docker Compose", "PostgreSQL 16", "OpenAI-compatible API gateway (xcai.pro)", "DeepSeek API", "DeepSeek (deepseek-v4.1-flash, deepseek-v4-pro)", "GLM (glm-5.3, glm-5.3-flash)", "Grok (grok-4.7-xhigh, grok-4.7-build-fast)", "SSH", "rsync", "SSH tunnels", "SOCKS proxies", "Backblaze B2", "Android application analysis"]
tags: ["clippings", "artex", "tool-architecture", "claude-code", "codex", "grok", "customisation", "models", "deepseek", "glm", "llm-gateway", "harness", "autonomy", "human-in-the-loop", "multi-agent", "context-persistence", "tradecraft", "victimology", "targeting", "geography", "sectors", "opportunistic", "motivation", "financial", "pii", "data-theft", "monetisation", "attribution", "chinese-speaking", "operator-profile", "infrastructure", "iocs", "jump-server", "proxies", "vendor-overlap", "recorded-future", "crowdstrike"]
key_findings: 7
quotes_verified: "32/32 quotes in this brief matched verbatim at the cited location (2026-11-06)"
status: draft
brief_created: 2026-11-06
---
# Agent brief: Inside a Global AI-Assisted Hacking Campaign

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [zscaler2026globalaicampaign, §N] or "zscaler2026globalaicampaign.md, §N", and give the URL (https://www.zscaler.com/blogs/security-research/inside-global-ai-assisted-hacking-campaign) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** Zscaler ThreatLabz · **Author:** not stated · **Published:** 2026-10-21 · **Clipped:** 2026-11-06 · **Type:** vendor research blog · **URL:** https://www.zscaler.com/blogs/security-research/inside-global-ai-assisted-hacking-campaign

## One-line takeaway

Zscaler ThreatLabz found that the ARTEX operator previously reported against South Korean banks ran a multi-model AI workspace (ARTEX, Claude Code, Codex, Grok) against targets in 19 countries and many sectors, apparently for financial gain, and points to a Chinese-speaking operator.

## Summary

Zscaler ThreatLabz says the AI-assisted intrusions first reported against South Korean financial institutions went much wider. Using a recovered ARTEX deployment, its configurations, synchronisation scripts and a Claude Code prompt history covering 4 August to 4 October 2026 (UTC), ThreatLabz describes one operator who ran a customised ARTEX build alongside Claude Code, Codex and Grok workspaces. ARTEX was set to request a DeepSeek model through an OpenAI-compatible gateway (xcai.pro); other workspaces requested GLM and Grok, and the operator had GLM review DeepSeek's work. ThreatLabz stresses that model names are requested IDs only and that some sessions may have used Anthropic's Claude models. The operator kept per-target project files, context hooks and sync scripts so AI sessions could resume each other's work, told the AI that all targets were preauthorised, and allowed some autonomous actions. Prompts reference targets in 19 countries across dating, SMS, crypto, payments, retail, education, logistics and legal settlement sectors. Requests for bulk PII, phone numbers and where to sell Korean data suggest financial motivation. Language and time-zone clues point to a Chinese-speaking operator. The jump server (38.244.50.120) matches earlier Recorded Future reporting.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. The operator combined a customised ARTEX deployment with Claude Code, Codex and Grok workspaces, using custom scripts to share instructions and hand work between AI sessions.

- **Evidence status:** Supported · **Sections:** §3, §7, §8 · **Section:** Key Takeaways; Customized ARTEX deployment
- **Detail:** The recovered build ran ARTEX in Docker with PostgreSQL 16, a custom image tag and added web, network and Android tooling, and replaced the original ARTEX program with the operator's own version. ARTEX's planner-and-worker design breaks an operator goal into AI-executed tasks.
- **Source's confidence language:** not stated
- **Supporting:**
  - "In October 2026, ThreatLabz discovered information about an AI-assisted attack combining a customized ARTEX deployment with Claude Code, Codex, and Grok workspaces." (§3) — Headline statement of the combined toolset
  - "Its planner-and-worker architecture lets an operator define a goal, which AI agents break down into tasks, execute using tools, and document by retaining assets and findings for review." (§8) — Describes ARTEX's architecture
  - "The ARTEX container uses a custom image tagged artex-local:perf2-20261003. The corresponding Dockerfile adds tools including nmap, sqlmap, nuclei, httpx, jadx, apktool, and frida-tools." (§8) — Concrete evidence of a customised local ARTEX build
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** artex, tool-architecture, claude-code, codex, grok, customisation

### F2. ARTEX was configured to request a DeepSeek model through an OpenAI-compatible gateway, while other workspaces requested DeepSeek, GLM and Grok; the underlying models were not verified and some sessions may have used Anthropic's Claude models.

- **Evidence status:** Partially supported · **Sections:** §3, §9.1, §9.2 · **Section:** AI model setup
- **Detail:** The ARTEX config requested deepseek-v4.1-flash via xcai.pro; Codex requested deepseek-v4-pro via api.deepseek.com; Claude Code accounts requested GLM, DeepSeek or Grok (via a grok2api bridge). Account names such as gemini did not match the models configured.
- **Source's confidence language:** not stated (explicit caveat: model names are requested IDs, not independently verified)
- **Supporting:**
  - "ARTEX was configured to use a DeepSeek model through an OpenAI-compatible gateway, but other configurations also specified DeepSeek, GLM, and Grok." (§3) — Summary of model routing
  - "The model field requests deepseek-v4.1-flash, while the base URL routes requests to xcai.pro." (§9.1) — Specific ARTEX model and gateway configuration
  - "For the Claude Code integration, the operator installed a bridge service called grok2api on the jump server." (§9.2) — Shows Claude Code client pointed at Grok
- **Contradicting / qualifying:**
  - "These settings identify the requested model and gateway endpoint, but do not confirm which underlying model the gateway actually served." (§9.1) — Configured model is not proof of served model
  - "However, since the underlying model responding to each session could not be independently verified, it's possible that some sessions used Anthropic’s Claude models." (§9.2) — Leaves open that Claude models were used
  - "The prompt history shows repeated requests to modify this configuration, but the specific setup used for each task could not be confirmed." (§9.2) — Per-task setup unknown
- **Tags:** models, deepseek, glm, grok, claude-code, llm-gateway, harness

### F3. The workflow was designed to let AI sessions continue investigations with reduced approval, but under the operator's direction: models split tasks, reviewed each other's work, and resumed from saved project state.

- **Evidence status:** Supported · **Sections:** §7, §9.1, §10, §14 · **Section:** AI model setup; Persistent project state; Conclusion
- **Detail:** GLM was told to review DeepSeek and its subagents' work; specialist agents handled API discovery, code review and Android analysis; a hook injected project context into every prompt. The AI was told to treat all targets as preauthorised and some settings allowed autonomous actions.
- **Source's confidence language:** not stated
- **Supporting:**
  - "When DeepSeek says it has exhausted all attack surfaces and I say to start a GLM review, GLM should review DeepSeek's previous work and its subagents' work." (§9.1) — Operator prompt setting up cross-model review
  - "The instructions directed the AI to assume that all supplied targets were preauthorized. Some application settings also permitted autonomous actions without requiring explicit operator approval for each step." (§10) — Degree of autonomy granted to AI
  - "This setup divided work between the two servers, with the operator providing oversight and direction." (§7) — Human operator remained in control
- **Contradicting / qualifying:**
  - "...created a workflow designed to continue investigations across AI sessions under the operator’s direction." (§14) — Frames autonomy as operator-directed, not fully autonomous
- **Tags:** autonomy, human-in-the-loop, multi-agent, context-persistence, tradecraft

### F4. Targeting went well beyond South Korean financial institutions, spanning many sectors and organisations in 19 listed countries, which ThreatLabz says suggests an opportunistic approach.

- **Evidence status:** Partially supported · **Sections:** §2, §12 · **Section:** Introduction; Target profile and objectives
- **Detail:** Prompts referenced dating apps, SMS providers, crypto and payment platforms, gift-card portals, gambling, retail, education, logistics and legal settlement systems, across Asia, Africa, the Middle East, Europe and the Americas. Counts of victims or confirmed compromises are not given.
- **Source's confidence language:** suggesting an opportunistic approach
- **Supporting:**
  - "The prompt history showed targeting beyond South Korean financial institutions, including dating applications, SMS providers, cryptocurrency and payment platforms, gift-card portals, gambling sites, retail platforms, educational services, logistics companies, and legal settlement systems." (§12) — Sector breadth from prompt history
  - "The recorded prompts included requests to scan or investigate organizations in Canada, China, Cuba, Hong Kong, India, Indonesia, Japan, Kazakhstan, Kenya, Malaysia, Nigeria, South Africa, South Korea, Taiwan, Thailand, the United Arab Emirates (UAE), the United Kingdom, the United States, and Vietnam." (§12) — Country list (19 entries)
- **Contradicting / qualifying:**
  - "The recorded prompts included requests to scan or investigate organizations in Canada, China, Cuba, Hong Kong" (§12) — Requests to scan or investigate, not confirmed compromises
- **Tags:** victimology, targeting, geography, sectors, opportunistic

### F5. Requests for bulk personal and transaction data and questions about selling stolen data led ThreatLabz to assess the attacks were likely financially motivated.

- **Evidence status:** Supported · **Sections:** §3, §12, §14 · **Section:** Target profile and objectives; Conclusion
- **Detail:** The operator prioritised structured PII and mobile phone numbers, asked AI to decrypt fields, parse transactions and translate schemas into Chinese, and warned the AI not to make direct withdrawals to avoid alerts.
- **Source's confidence language:** suggest the attacks were financially motivated; indicating the attacks were likely financially motivated
- **Supporting:**
  - "In one instance, the operator stated that database dumps lacking phone number fields were of no value and requested alternative injection methods." (§12) — Focus on phone-number data
  - "The threat actor instructed AI models to decrypt encrypted fields, parse transaction histories, translate database schemas into Chinese, and remove irrelevant metadata. These requests suggest an intent to prepare datasets for monetization." (§12) — Data preparation for sale
  - "If hackers compromise Korean data, where do they usually sell it?" (§12) — Operator asking about data marketplaces
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** motivation, financial, pii, data-theft, monetisation

### F6. The recovered records point to a Chinese-speaking operator.

- **Evidence status:** Supported · **Sections:** §13 · **Section:** Threat Attribution
- **Detail:** Clues are linguistic and configuration-based: prompts mainly in Chinese, Chinese as default response language, China Standard Time, Chinese translation of exported fields, Chinese services called 'domestic', and a mainland China-format phone number. Zscaler gives no actor name or state attribution.
- **Source's confidence language:** point to (no formal confidence level stated)
- **Supporting:**
  - "The operator wrote predominantly in Chinese, requested Chinese as the default response language, specified China Standard Time, and instructed the AI to translate exported data fields into Chinese." (§13) — Language and time-zone indicators
  - "In discussions about SMS services and app downloads, the operator referred to Chinese services and applications as “domestic.”" (§13) — Self-referential indicator of Chinese location
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** attribution, chinese-speaking, operator-profile

### F7. The operator used a work server and a jump server (38.244.50.120), per-project proxy exits, SSH tunnels and Backblaze B2 storage; the work/jump server detail matches Recorded Future's earlier reporting and CrowdStrike reported related ARTEX infrastructure.

- **Evidence status:** Supported · **Sections:** §4, §7, §11, §17 · **Section:** Background; Work server and jump server; Proxy exits, tunnels, and cloud backup; Network indicators
- **Detail:** Zscaler lists five work-server IPs (23.248.226.250-254), the jump server, a proxy pool API and two upstream SOCKS proxies as IOCs. The jump server was the default route to targets and also hosted AI sessions.
- **Source's confidence language:** not stated
- **Supporting:**
  - "As Recorded Future detailed in their recent blog post, the operator's work server stored project files, scripts, AI settings, and a local ARTEX deployment. The jump server, 38.244.50.120, served as the default route for connections to targets." (§7) — Infrastructure roles, explicitly relayed from Recorded Future
  - "CrowdStrike separately reported on related ARTEX infrastructure and the targeting of South Korean financial organizations on October 7, 2026." (§4) — Links this cluster to CrowdStrike reporting
  - "Additional proxy configurations provided separate outbound IP addresses for individual projects, helping limit direct connections between the primary work server and target environments." (§11) — Per-project proxy exit tradecraft
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** infrastructure, iocs, jump-server, proxies, vendor-overlap, recorded-future, crowdstrike

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Prompt history time span | 4 August to 4 October 2026 (UTC) | §4 | "The recorded prompts spanned August 4 through October 4, 2026 (UTC)." |
| Countries referenced in prompts | 19 listed | §12 | "The recorded prompts included requests to scan or investigate organizations in Canada, China, Cuba, Hong Kong, India, Indonesia, Japan, Kazakhstan, Kenya, Malaysia, Nigeria, South Africa, South Korea, Taiwan, Thailand, the United Arab Emirates (UAE), the United Kingdom, the United States, and Vietnam." |
| Records returned by one demographic SQL query | approximately 300 | §12 | "In another prompt, the operator questioned why a specific SQL query targeting demographic data for female users over 30 returned only approximately 300 records." |

## Entities and where they appear

- **Threat actors:** unnamed Chinese-speaking operator (no tracking name given by Zscaler) — §2, §4, §13
- **Malware and tools:** ARTEX (customised local build, image artex-local:perf2-20261003) — §3, §8, §9.1, §10; Claude Code — §3, §4, §7, §9.1, §9.2; Codex — §3, §9.1, §10; Grok (native terminal application and via grok2api bridge) — §3, §7, §9.1, §9.2; grok2api — §9.2; tools/sync-all.sh — §7; sync-memory.sh — §7; tools/sync-cc-users.sh — §7; tools/project_context_hook.py — §10; nmap — §8; sqlmap — §8; nuclei — §8; httpx — §8; jadx — §8; apktool — §8; frida-tools — §8; xcai-shim.py — §17
- **Attack techniques named:** AML.T0040 AI Agent Tool Integration; AML.T0043 Autonomous AI Reconnaissance & Exploitation; AML.T0048 Multi-Model LLM Routing & Delegation; AML.T0051 LLM Peer Review & Verification; AML.T0054 AI Guardrail Bypass / System Prompt Engineering; AML.T0052 Persistent AI Context & State Management
- **Protocols and technologies:** Docker Compose, PostgreSQL 16, OpenAI-compatible API gateway (xcai.pro), DeepSeek API, DeepSeek (deepseek-v4.1-flash, deepseek-v4-pro), GLM (glm-5.3, glm-5.3-flash), Grok (grok-4.7-xhigh, grok-4.7-build-fast), SSH, rsync, SSH tunnels, SOCKS proxies, Backblaze B2, Android application analysis
- **Sectors:** financial services (South Korea), social and dating services, SMS providers, cryptocurrency and digital assets, payment platforms, gift-card portals, gambling, retail, education, logistics, legal settlement / claims administration, investment services
- **Regions:** Canada, China, Cuba, Hong Kong, India, Indonesia, Japan, Kazakhstan, Kenya, Malaysia, Nigeria, South Africa, South Korea, Taiwan, Thailand, United Arab Emirates, United Kingdom, United States, Vietnam

## Section map

| Section | Heading |
|---|---|
| 1 | Inside a Global AI-Assisted Hacking Campaign |
| 2 | Introduction |
| 3 | Key Takeaways |
| 4 | Background |
| 5 | Operator Infrastructure |
| 6 | Technical Analysis |
| 7 | Work server and jump server |
| 8 | Customized ARTEX deployment |
| 9.1 | AI model setup |
| 9.2 | AI model setup (part 2) |
| 10 | Persistent project state |
| 11 | Proxy exits, tunnels, and cloud backup |
| 12 | Target profile and objectives |
| 13 | Threat Attribution |
| 14 | Conclusion |
| 15 | Zscaler Coverage |
| 16 | Indicators Of Compromise (IOCs) |
| 17 | Network indicators (also contains the MITRE ATLAS Framework Mapping table under an empty heading) |

## Limitations stated by the source

- "Model names are reproduced as requested IDs and were not independently verified." (§9.1)
- "These settings identify the requested model and gateway endpoint, but do not confirm which underlying model the gateway actually served." (§9.1)
- "However, since the underlying model responding to each session could not be independently verified, it's possible that some sessions used Anthropic’s Claude models." (§9.2)
- "The prompt history shows repeated requests to modify this configuration, but the specific setup used for each task could not be confirmed." (§9.2)

## Quotes worth keeping

- "Initial reporting of the incident identified the targeting of South Korean financial institutions. However, ThreatLabz discovered additional information about the attack, which went far beyond South Korea." (§2)
- "The records establish the use of the Claude Code application, with configurations specifying DeepSeek, GLM, and Grok." (§9.2)
- "To reduce the risk of detection, the threat actor explicitly warned AI models not to initiate direct account withdrawals, noting that unauthorized financial transactions could trigger security alerts or create traceable records." (§12)
- "The recovered records point to a Chinese-speaking operator." (§13)
- "The synchronization scripts were designed to update model references within specialist agent instructions to match the destination account, allowing the workspaces to use shared instructions with different model configurations." (§7)

## Analyst notes (Claude's judgement, not the source's)

My judgement: The core of this source is primary — ThreatLabz analysed a recovered ARTEX deployment, configs, sync scripts and a Claude Code prompt history — so the tool, model-routing and targeting detail is first-hand. The work/jump server roles and 38.244.50.120 are explicitly relayed from Recorded Future, and Zscaler links to CrowdStrike's South Korean finance reporting as 'related ARTEX infrastructure'; the source does not mention Hunt.io or give any vendor tracking name, so treat it as the same operator as the CrowdStrike/Recorded Future South Korea cluster on Zscaler's say-so, not by a stated naming overlap. Targeting comes from prompts ('requests to scan or investigate'), not confirmed victims, so the 19 countries are intent rather than compromise counts. Attribution rests on language and configuration clues only, with no formal confidence level.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1 | Inside a Global AI-Assisted Hacking Campaign -->

# Inside a Global AI-Assisted Hacking Campaign

<!-- section: 2 | Introduction -->

## Introduction

In October 2026, Zscaler ThreatLabz investigated [<u>AI-assisted cyberattacks</u>](/blogs/security-research/threat-actor-abuses-agentic-ai-pentesting-framework-target-south-korean) that combined the ARTEX penetration testing framework with AI coding assistants and custom automation scripts. Initial reporting of the incident identified the targeting of South Korean financial institutions. However, ThreatLabz discovered additional information about the attack, which went far beyond South Korea. The AI-assisted attacks were widespread and targeted organizations around the globe and in multiple industry sectors.

In this blog post, ThreatLabz examines the operator’s working environment, explains the roles assigned to AI models and tools, and analyzes the targeting and objectives reflected in the operator’s prompts.

<!-- section: 3 | Key Takeaways -->

## Key Takeaways

- In October 2026, ThreatLabz discovered information about an AI-assisted attack combining a customized ARTEX deployment with Claude Code, Codex, and Grok workspaces. Custom scripts shared instructions and supported handoffs between AI sessions.
- ARTEX was configured to use a DeepSeek model through an OpenAI-compatible gateway, but other configurations also specified DeepSeek, GLM, and Grok.
- Prompts directed AI models to divide investigation tasks and review one another’s findings, including instructions for GLM to review work performed by DeepSeek and its subagents.
- Saved project records and synchronization scripts were designed to preserve investigation context and progress across accounts, servers, and AI sessions.
- Prompt histories revealed targeting across multiple industries and geographic regions. Requests for bulk personal and transaction data, alongside questions about selling stolen data, suggest the attacks were financially motivated.

<!-- section: 4 | Background -->

## Background

ThreatLabz identified an ARTEX deployment that included AI assistant configurations, synchronization scripts, network routing tools, and a Claude Code prompt history. The recorded prompts spanned August 4 through October 4, 2026 (UTC). [<u>CrowdStrike</u>](https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/) separately reported on related ARTEX infrastructure and the [<u>targeting of South Korean financial organizations on October 7, 2026</u>](/blogs/security-research/threat-actor-abuses-agentic-ai-pentesting-framework-target-south-korean). This blog examines the broader working environment of the attacks and targets.

<!-- section: 5 | Operator Infrastructure -->

## Operator Infrastructure

The figure below illustrates the threat actor’s environment based on saved configurations and instructions.

Figure 1: Architectural diagram of AI-assisted attack environment using ARTEX.

<!-- section: 6 | Technical Analysis -->

## Technical Analysis

The following sections examine the operator’s infrastructure, customized tooling, AI environment configuration, and targeting objectives, offering a closer look at the workflow behind the campaign.

<!-- section: 7 | Work server and jump server -->

### Work server and jump server

As [<u>Recorded Future</u>](https://www.recordedfuture.com/blog/tag-217-artex-south-korean-banks) detailed in their recent blog post, the operator's work server stored project files, scripts, AI settings, and a local ARTEX deployment. The jump server, 38.244.50.120, served as the default route for connections to targets.

The jump server also ran additional AI sessions. The operator delegated research tasks to Grok on that server and instructed a separate AI session to review Grok’s findings. This setup divided work between the two servers, with the operator providing oversight and direction. Three custom scripts synchronized shared AI instructions and supporting files across accounts, which are described in the table below.

| **Script name** | **Purpose** | 
|---|---|
| tools/sync-all.sh | Uses SSH and rsync to copy AI instructions, reusable task guides, saved notes, and tools to the jump server's root, claude, grok, and gemini accounts. | 
| sync-memory.sh | Copies saved AI notes, known as memory files, to locations on the jump server. | 
| tools/sync-cc-users.sh | Copies shared Claude Code instructions and supporting files to the gemini and glm accounts on the work server. | 

Table 1: Custom synchronization scripts and their purposes for AI-assisted attacks.

Each account maintained its own AI service settings. The synchronization scripts were designed to update model references within specialist agent instructions to match the destination account, allowing the workspaces to use shared instructions with different model configurations.

The scripts also incorporated backups and validation checks designed to avoid overwriting modified destination files. These mechanisms indicate that the operator intended to keep configurations consistent across environments.

<!-- section: 8 | Customized ARTEX deployment -->

### Customized ARTEX deployment

ARTEX is an AI-assisted penetration-testing framework. Its planner-and-worker architecture lets an operator define a goal, which AI agents break down into tasks, execute using tools, and document by retaining assets and findings for review. The recovered deployment extends the framework with additional tools for web, network, and Android analysis.

The saved Docker Compose file defines an ARTEX container and a PostgreSQL 16 database. It configured the ARTEX interface to use host port `8890` and mapped PostgreSQL to `127.0.0.1:5435`. The ARTEX container uses a custom image tagged `artex-local:perf2-20261003`. The corresponding Dockerfile adds tools including `nmap`, `sqlmap`, `nuclei`, `httpx`, `jadx`, `apktool`, and `frida-tools`. It also adds Python libraries for web processing and spreadsheet output and replaces the original ARTEX program with the operator’s local version.

<!-- section: 9.1 | AI model setup -->

### AI model setup

The operator changed model routing over time and used account names that did not always match the configured model. To understand this setup, it is important to distinguish the client application, such as Claude Code, from the model service receiving its requests.

For example, the saved ARTEX environment configuration specifies:

```
ARTEX_LLM_PROVIDER=openai
ARTEX_LLM_MODEL=deepseek-v4.1-flash
ARTEX_LLM_BASE_URL=https://xcai.pro/v1
```
Here, `openai` specifies an OpenAI-compatible API format. The model field requests `deepseek-v4.1-flash`, while the base URL routes requests to `xcai.pro`. These settings identify the requested model and gateway endpoint, but do not confirm which underlying model the gateway actually served.

The table below summarizes the model assignments recorded in the collected configurations. Model names are reproduced as requested IDs and were not independently verified.

| **Workspace or component** | **Requested model IDs** | **Role** | 
|---|---|---|
| ARTEX local deployment | deepseek-v4.1-flash | Model backend for ARTEX's task workflow, configured through `https://xcai.pro/v1`. | 
| Codex (.codex/config.toml) | deepseek-v4-pro | Alternative coding-agent interface configured to send requests to `https://api.deepseek.com/v1`. | 
| Local account named `gemini`, running Claude Code | deepseek-v4.1-flash | Workspace using shared instructions and specialist agents. | 
| Local account named `glm`, running Claude Code | glm-5.3 | Workspace configured to request GLM and use the shared workflow. | 
| Jump-host accounts named `root` and `claude` | glm-5.3, glm-5.3-flash | Assigned analyzer and collector roles in the jump-host synchronization script. | 
| Jump-host account named `grok` | grok-4.7-xhigh, grok-4.7-build-fast | Assigned analyzer and collector roles; operator also requested remote research and continued auditing. | 
| Jump-host account named `gemini`  | xcai/deepseek-v4.1-flash | Workspace the operator explicitly requested to reconfigure to use DeepSeek. | 

Table 2: AI model configuration and assigned roles used in the AI-assisted attacks.

In some instances, the threat actor assigned distinct roles to individual AI models. The prompt history includes instructions for DeepSeek to conduct the initial investigation, followed by GLM reviewing the findings for potential gaps. One translated prompt states: "*When DeepSeek says it has exhausted all attack surfaces and I say to start a GLM review, GLM should review DeepSeek's previous work and its subagents' work.*"

<!-- section: 9.2 | AI model setup (part 2) -->

Later prompts assigned GLM additional investigation tasks, extending its intended role beyond reviewing DeepSeek’s findings.

The operator requested both Grok’s native terminal application and a Claude Code setup configured to use Grok as its underlying AI model. For the Claude Code integration, the operator installed a bridge service called `grok2api` on the jump server. Prompts assigned extensive research tasks to Grok on that server and other AI sessions to review its output. The prompt history shows repeated requests to modify this configuration, but the specific setup used for each task could not be confirmed.

The records establish the use of the Claude Code application, with configurations specifying DeepSeek, GLM, and Grok. However, since the underlying model responding to each session could not be independently verified, it's possible that some sessions used Anthropic’s Claude models.

<!-- section: 10 | Persistent project state -->

### Persistent project state

The operator organized each investigation into a separate folder. A script created files to record targets, testing progress, notes, vulnerability reports, and supporting evidence. These records provided context that an AI assistant could read to resume an investigation in a later session.

| **File or folder** | **What it records** | 
|---|---|
| scope.md | Websites, servers, or applications selected for investigation. | 
| surface.md | Discovered pages, APIs, and other entry points, including their testing status. | 
| notes.md | Completed work, decisions, and next steps. | 
| findings/ | Reports on potential or confirmed vulnerabilities. | 
| evidence/ | Supporting files, such as captured responses and tool output. | 

Table 3: AI-assisted attack investigation files and folders and their purposes.

The operator also configured a mechanism to help AI sessions retain context, track progress, divide tasks, and resume work started in other sessions:

- **Provide project context with each prompt:** An automated hook script (`tools/project_context_hook.py`) was configured to execute when a new prompt was received, read the current project files, and attach a brief summary of testing status, recent notes, and paths to relevant memory files. This provided context to help the AI continue previous work.
- **Distribute tasks among specialized AI agents:** The operator created tailored instructions for agents assigned to discover APIs, review source code, or analyze Android applications. The primary AI session was directed to validate their outputs before recording them as confirmed findings.
- **Reduce operator approval requirements:** The instructions directed the AI to assume that all supplied targets were preauthorized. Some application settings also permitted autonomous actions without requiring explicit operator approval for each step.
- **Facilitate cross-session handoffs:** The operator configured Codex to ingest saved instructions and notes, allowing other accounts to access prior conversation histories. A task guide also instructed the AI running under the jump server's `gemini` account on how to take over an ARTEX task and review its results.

<!-- section: 11 | Proxy exits, tunnels, and cloud backup -->

### Proxy exits, tunnels, and cloud backup

The operator instructed the AI tools to connect to targets through the jump server. Additional proxy configurations provided separate outbound IP addresses for individual projects, helping limit direct connections between the primary work server and target environments.

SSH tunnels were configured to support bidirectional communication between the two servers for AI and file services. Background monitoring tasks were configured to restart supporting services and tunnels if they were interrupted.

Investigation assets were archived to Backblaze B2, with reports, supporting evidence, source code, data exports, and backups organized into separate directories. This structure followed the operator's directive to separate each target's operational data from its final analysis report for easier retrieval.

<!-- section: 12 | Target profile and objectives -->

### Target profile and objectives

The prompt history showed targeting beyond South Korean financial institutions, including dating applications, SMS providers, cryptocurrency and payment platforms, gift-card portals, gambling sites, retail platforms, educational services, logistics companies, and legal settlement systems.

The targets also spanned multiple geographic regions, suggesting an opportunistic approach. The recorded prompts included requests to scan or investigate organizations in Canada, China, Cuba, Hong Kong, India, Indonesia, Japan, Kazakhstan, Kenya, Malaysia, Nigeria, South Africa, South Korea, Taiwan, Thailand, the United Arab Emirates (UAE), the United Kingdom, the United States, and Vietnam.

The figure below shows the geographic distribution of targets referenced in the operator’s prompt history.

Figure 2: Geographic distribution of targets referenced in the AI-assisted attacks prompt history.

The table below summarizes representative target categories and the desired outcomes requested in the threat actor's prompts:

| **Target or sector** | **Requested outcome in the prompt history** | 
|---|---|
| Social and dating services | Collect frontend files and subdomains; gain access to user records. | 
| SMS providers | Gain administrative access, obtain SMS-channel credentials, or identify ways to send unlimited messages at no cost. | 
| Retail | Obtain customer order data. | 
| Education | Obtain course-purchase records or user data. | 
| Investment services | Review prior investigation records and obtain current data. | 
| Cryptocurrency and digital assets | Find a vulnerability that would allow NFT gifts to be obtained for free. | 
| Legal claims administration | Review investigation records, analyze claim workflows, and assess opportunities for additional access. | 

Table 4: Representative target sector categories and requested outcomes in AI-assisted attacks prompt history.

Prompt histories indicate an explicit focus on obtaining structured personally identifiable information (PII) and mobile phone numbers. In one instance, the operator stated that database dumps lacking phone number fields were of no value and requested alternative injection methods. In another prompt, the operator questioned why a specific SQL query targeting demographic data for female users over 30 returned only approximately 300 records.

The threat actor instructed AI models to decrypt encrypted fields, parse transaction histories, translate database schemas into Chinese, and remove irrelevant metadata. These requests suggest an intent to prepare datasets for monetization.

Prompts about underground data marketplaces further support this assessment. In one example, the operator asked: "*If hackers compromise Korean data, where do they usually sell it?*"

Additional prompts focused on extracting payment gateway API keys, exploiting NFT minting workflows, and gaining unauthorized administrative privileges.

To reduce the risk of detection, the threat actor explicitly warned AI models not to initiate direct account withdrawals, noting that unauthorized financial transactions could trigger security alerts or create traceable records.

<!-- section: 13 | Threat Attribution -->

## Threat Attribution

The recovered records point to a Chinese-speaking operator. The operator wrote predominantly in Chinese, requested Chinese as the default response language, specified China Standard Time, and instructed the AI to translate exported data fields into Chinese. In discussions about SMS services and app downloads, the operator referred to Chinese services and applications as “domestic.” The operator also supplied the same mobile number in mainland China format for accounts with a Chinese proxy provider and a cloud-phone service.

<!-- section: 14 | Conclusion -->

## Conclusion

This investigation shows how a threat actor combined open source security tools, AI assistants, and custom automation scripts to launch attacks globally. Shared project records, specialized agents, and instructions for reviewing other models’ findings created a workflow designed to continue investigations across AI sessions under the operator’s direction. The prompt history also revealed broad targeting and an emphasis on obtaining personal and financial data, indicating the attacks were likely financially motivated.

To defend against AI-assisted attacks, organizations should adopt a Zero Trust architecture that minimizes internet exposure and enforces least-privilege access. The [<u>Zscaler Zero Trust Exchange</u>](/products-and-solutions/zero-trust-exchange-zte) supports these principles by making applications invisible to the public internet and restricting access to authorized users. [<u>Zscaler Exposure Management</u>](/products-and-solutions/exposure-management), part of [<u>Agentic SecOps</u>](/products-and-solutions/security-operations), helps identify and prioritize exposures for remediation, while [<u>Zscaler Deception</u>](/products-and-solutions/deception-technology) uses decoys to detect unauthorized exploration and divert attacks from legitimate assets.

<!-- section: 15 | Zscaler Coverage -->

## Zscaler Coverage

Zscaler’s multilayered cloud security platform detects indicators related to this campaign at various levels with the following threat name:

<!-- section: 16 | Indicators Of Compromise (IOCs) -->

## Indicators Of Compromise (IOCs)

<!-- section: 17 | Network indicators -->

### Network indicators

| **Indicator** | **Description** | 
|---|---|
| 23.248.226.250 | Work server | 
| 23.248.226.251 | Work server | 
| 23.248.226.252 | Work server | 
| 23.248.226.253 | Work server | 
| 23.248.226.254 | Work server | 
| 38.244.50.120 | Jump server | 
| 154.201.79.246:443 | Proxy pool API | 
| 205.214.59.31:443 | Upstream SOCKS proxy | 
| 161.8.161.140:11005 | Upstream SOCKS proxy | 

## 

MITRE ATLAS Framework Mapping

| **ID** | **Technique Name** | **Annotation** | 
|---|---|---|
| AML.T0040 | AI Agent Tool Integration | Integrated AI coding assistants (Claude Code, Codex, Grok, ARTEX) with execution privileges for system tools (nmap, sqlmap, jadx, custom Python scripts) to autonomously interact with targets. | 
| AML.T0043 | Autonomous AI Reconnaissance & Exploitation | Employed ARTEX planner/worker agents and dedicated role prompts (collector.md, analyzer.md) to break high-level objectives into executable scanning and exploitation steps. | 
| AML.T0048 | Multi-Model LLM Routing & Delegation | Configured distinct model backends (deepseek-v4.1-flash, glm-5.3, grok-4.7) across worker accounts via API gateways (xcai.pro) and custom protocol shims (xcai-shim.py). | 
| AML.T0051 | LLM Peer Review & Verification | Established a multi-agent review workflow where GLM sessions audited DeepSeek's outputs upon completion to identify unexamined attack surfaces and verify findings. | 
| AML.T0054 | AI Guardrail Bypass / System Prompt Engineering | Crafted system prompts instructing AI sessions to treat target environments as pre-authorized and bypass interactive approval prompts for autonomous tool execution. | 
| AML.T0052 | Persistent AI Context & State Management | Implemented context injection hooks (project\_context\_hook.py) and synchronization scripts (sync-memory.sh) to maintain project state and memory across separate AI sessions. |
