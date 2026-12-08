---
type: cti-source
source_kind: web-clipping
citekey: asec2026artexcopycat
short_name: "AhnLab ASEC: ARTEX copycats and forks #4 (2026)"
title: "Analysis of the Infrastructure of ARTEX, a Chinese AI Penetration Testing Tool #4 – The Birth of Copy Cat"
publisher: "AhnLab Security Intelligence Center (ASEC)"
authors: []
published: "2026-10-15"
report_type: "vendor research blog"
period_covered: "not stated (activity after the original ARTEX GitHub repository disappeared)"
source: "https://asec.ahnlab.com/en/95875/"
clipped: "2026-11-06"
clipper_published: "2026-10-15"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["e-commerce (Magento/Adobe Commerce targets, implied by exploited CVE)"]
regions: ["not stated"]
threat_actors: ["Bob Research Labs"]
malware_tools: ["ARTEX", "ScopeWeaver", "Tangora PTaaS", "Horda", "Meze", "AegisLoop", "REAPER (reaper-full; ARTEX/REAPER build)", "StyleSmuggler (public PoC for CVE-2026-75650)", "irc.Php (IRC C2 implant)", "cache.Php payload", "translate_go.Py"]
vulnerabilities: ["CVE-2026-75650"]
protocols_technologies: ["Go", "PostgreSQL", "IRC", "PHP", "cron", "Magento/Adobe Commerce", "DeepSeek", "GLM", "Kimi", "Claude", "SMTP", "HTTP", "TCP 3001", "TCP 443"]
tags: ["clippings", "artex", "forks", "takedown", "tool-reuse", "grouping", "rebrand", "tool-facts", "localisation", "korean", "chinese", "reaper", "bob-research-labs", "architecture", "llm-backends", "skills", "infrastructure", "cve-2026-75650", "magento", "exploitation", "c2", "irc", "persistence", "opsec", "exposed-infrastructure"]
key_findings: 6
quotes_verified: "18/18 quotes in this brief matched verbatim at the cited location (2026-11-06)"
status: draft
brief_created: 2026-11-06
---
# Agent brief: Analysis of the Infrastructure of ARTEX, a Chinese AI Penetration Testing Tool #4 – The Birth of Copy Cat

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [asec2026artexcopycat, §N] or "asec2026artexcopycat.md, §N", and give the URL (https://asec.ahnlab.com/en/95875/) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** AhnLab Security Intelligence Center (ASEC) · **Author:** not stated · **Published:** 2026-10-15 · **Clipped:** 2026-11-06 · **Type:** vendor research blog · **URL:** https://asec.ahnlab.com/en/95875/

## One-line takeaway

After the original ARTEX repository disappeared, multiple operators kept reusing, rebranding, localising and redistributing the codebase, so a single 'ARTEX' tool no longer maps to a single operator.

## Summary

AhnLab ASEC's fourth ARTEX post says the tool has fragmented since its original GitHub repository disappeared. Independent distributions and customised instances have multiplied, renamed and reworked but still carrying ARTEX traces. ASEC names rebrands including ScopeWeaver, Tangora PTaaS, Horda, Meze, AegisLoop and Bob Research Labs, and says some forks were turned into security assessment, code audit or general-purpose agent tools. It also found Korean strings in Go code, a translation script mapping Korean and Chinese strings to English, and an 'artex-ko' directory. The main case study, Bob Research Labs ('THE GRIM REAPER'), ran a build renamed 'reaper-full' that kept ARTEX's Planner-plus-Workers orchestration and had LLM profiles for DeepSeek, GLM, Kimi and Claude. That environment held a working copy of the public StyleSmuggler exploit for CVE-2026-75650 (Magento/Adobe Commerce RCE), signs it was run, and a PHP IRC command-and-control implant. ASEC concludes ARTEX is now reused by multiple operators with poor OPSEC. For grouping, the bottom line is that ARTEX use alone does not identify one actor. The post gives no victim counts, countries or confidence statements.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. Since the original ARTEX GitHub repository disappeared, independent distributions and customised instances built on the ARTEX codebase have increased, and ARTEX is now reused, modified, localised and redistributed by multiple operators.

- **Evidence status:** Partially supported · **Sections:** §2, §7 · **Section:** Key Summary; Overall Assessment
- **Detail:** The forks change the product name, UI, filesystem layout, agent settings and language but still carry ARTEX traces. For grouping, this means ARTEX use on its own no longer points to one operator.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Since the original ARTEX GitHub repository disappeared, there has been an increase in independent distributions and customized instances based on the existing ARTEX codebase." (§2) — Ties fork growth to the repository's disappearance
  - "These distributions are being redistributed with the product name, UI, filesystem structure, agent settings, and language modified, while retaining traces of ARTEX." (§2) — Lists what forks change and that ARTEX traces remain
  - "ARTEX is not a single project but is being reused, modified, localized, and redistributed by multiple operators." (§7) — ASEC's overall judgement: multiple operators, not one project
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** artex, forks, takedown, tool-reuse, grouping

### F2. ARTEX was kept as-is or rebranded under names such as ScopeWeaver, Tangora PTaaS, Horda, Meze, AegisLoop and Bob Research Labs, and some distributions were re-engineered into other kinds of tools.

- **Evidence status:** Asserted only · **Sections:** §3 · **Section:** Key Observations
- **Detail:** Re-engineered forks include autonomous penetration testing tools, security assessment tools, code audit tools and general-purpose agent systems. The post names the rebrands but does not describe each one or say who runs them.
- **Source's confidence language:** not stated
- **Supporting:**
  - "In several instances, ARTEX was retained as-is or rebranded under different names such as ScopeWeaver, Tangora PTaaS, Horda, Meze, AegisLoop, and Bob Research Labs." (§3) — Names the observed rebrands
  - "Some distributions were reengineered as autonomous penetration testing tools, security assessment tools, code audit tools, or general-purpose agent systems." (§3) — Shows forks repurposed beyond offensive testing
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** artex, forks, rebrand, tool-facts

### F3. Fork source code contained Korean strings in Go code, a translate_go.Py script mapping Korean and Chinese strings to English, an 'artex-ko' directory and numerous Korean localisation artefacts.

- **Evidence status:** Supported · **Sections:** §3 · **Section:** Key Observations
- **Detail:** The Korean strings sit in Go code for SMTP, Notes and HTTP processing. ASEC's own title calls ARTEX a Chinese tool, so the Korean material appears as localisation in forks rather than an origin claim; the post does not explain it.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Source code artifacts contained Korean strings within Go code related to SMTP, Notes, and HTTP processing, and translate_go.Py contained mappings that replaced Korean and Chinese strings with English." (§3) — Korean strings in code and Korean/Chinese-to-English translation mapping
  - "An “artex-ko” directory and numerous Korean localization artifacts were also identified." (§3) — Shows a Korean-localised ARTEX variant
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** artex, localisation, korean, chinese, tool-facts, grouping

### F4. The Bob Research Labs ('THE GRIM REAPER') environment ran a customised ARTEX build renamed 'reaper-full' that kept ARTEX's Planner-plus-up-to-three-Workers orchestration and had LLM profiles for DeepSeek, GLM, Kimi and Claude.

- **Evidence status:** Supported · **Sections:** §4, §6 · **Section:** Case Study: Bob Research Labs / THE GRIM REAPER; Skills and Operational Characteristics
- **Detail:** Internal paths referenced artex-linux-amd64, task state was restored from PostgreSQL, and different frontends were exposed on TCP 3001 and 443. The build carried a broad, translated and repackaged set of Agent Skills plus a 'bobresearch' agent profile.
- **Source's confidence language:** not stated
- **Supporting:**
  - "A reference to artex-linux-amd64 was found in internal paths, and the project name had been changed to reaper-full." (§4) — Links REAPER directly to an ARTEX binary
  - "The REAPER distribution retained ARTEX’s multi-agent orchestration structure, restoring task states from PostgreSQL and distributing tasks among the Planner and up to three Workers." (§4) — Architecture retained from ARTEX: Planner, Workers, PostgreSQL
  - "LLM profiles based on DeepSeek, GLM, Kimi, and Claude, as well as the bobresearch agent profile, were identified." (§4) — Multiple LLM backends configured, including Claude
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** artex, reaper, bob-research-labs, architecture, llm-backends, skills, infrastructure

### F5. The Bob Research Labs environment held a working copy of StyleSmuggler, the public PoC for CVE-2026-75650 (unauthenticated Magento/Adobe Commerce RCE), with signs its steps were performed, followed by deployment of a PHP IRC C2 implant.

- **Evidence status:** Partially supported · **Sections:** §5, §7 · **Section:** Exploitation of CVE-2026-75650 and Follow-up Execution
- **Detail:** Follow-up artefacts include an 'IRC BOT DEPLOYED' message, a cache.Php payload and irc.Php, which connects to a password-protected IRC channel and persists via an @reboot cron job. The post gives no victim names, counts, sectors or countries.
- **Source's confidence language:** not stated
- **Supporting:**
  - "A working copy of StyleSmuggler—the publicly available PoC for CVE-2026-75650 (a Magento/Adobe Commerce remote code execution vulnerability exploitable without authentication)—was exposed in the Bob Research Labs environment." (§5) — Exploit for the named CVE found in operator environment
  - "There were signs that the same steps as in the public PoC had been performed: creating a Guest Cart, manipulating billing information, triggering the vulnerable checkout flow, and extracting the Magento Report Identifier." (§5) — Evidence the PoC steps were run, hedged as 'signs'
  - "Irc.Php operates as a persistence-based IRC C2 (remote control channel) implant that connects to the password-protected #mg_master, and included features such as an @reboot cron job, copying of hidden paths..." (§5) — Describes the follow-on persistence and C2 implant
- **Contradicting / qualifying:**
  - "There were signs that the same steps as in the public PoC had been performed" (§5) — Hedged: signs of execution, not confirmed successful exploitation
- **Tags:** cve-2026-75650, magento, exploitation, c2, irc, persistence, bob-research-labs

### F6. ASEC says source code, credentials, development artefacts, runtime logs and attack tools of these ARTEX operators are widely exposed on the internet, indicating poor OPSEC.

- **Evidence status:** Partially supported · **Sections:** §7 · **Section:** Overall Assessment
- **Detail:** This exposure is how ASEC saw the forks' internals, which suggests the visibility depends on operator mistakes. The post does not say how many exposed hosts it found.
- **Source's confidence language:** not stated
- **Supporting:**
  - "At the same time, source code, credentials, development artifacts, runtime logs, and attack tools are widely exposed on the internet, indicating poor OPSEC practices." (§7) — ASEC's OPSEC judgement
  - "In the Bob Research Labs environment, different frontends were exposed on TCP ports 3001 and 443." (§4) — Concrete example of exposed operator infrastructure
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** opsec, exposed-infrastructure, artex, infrastructure

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Named rebrands of ARTEX | 6 (ScopeWeaver, Tangora PTaaS, Horda, Meze, AegisLoop, Bob Research Labs) | §3 | "In several instances, ARTEX was retained as-is or rebranded under different names such as ScopeWeaver, Tangora PTaaS, Horda, Meze, AegisLoop, and Bob Research Labs." |
| REAPER worker agents | Planner and up to three Workers | §4 | "The REAPER distribution retained ARTEX’s multi-agent orchestration structure, restoring task states from PostgreSQL and distributing tasks among the Planner and up to three Workers." |
| Exposed frontend ports (Bob Research Labs) | TCP 3001 and 443 | §4 | "In the Bob Research Labs environment, different frontends were exposed on TCP ports 3001 and 443." |

## Entities and where they appear

- **Threat actors:** Bob Research Labs — §3, §4, §5, §6, §7
- **Malware and tools:** ARTEX — §1, §2, §3, §4, §7; ScopeWeaver — §3; Tangora PTaaS — §3; Horda — §3; Meze — §3; AegisLoop — §3; REAPER (reaper-full; ARTEX/REAPER build) — §4, §7; StyleSmuggler (public PoC for CVE-2026-75650) — §5; irc.Php (IRC C2 implant) — §5; cache.Php payload — §5; translate_go.Py — §3
- **Vulnerabilities:** CVE-2026-75650 — §5, §7
- **Protocols and technologies:** Go, PostgreSQL, IRC, PHP, cron, Magento/Adobe Commerce, DeepSeek, GLM, Kimi, Claude, SMTP, HTTP, TCP 3001, TCP 443
- **Sectors:** e-commerce (Magento/Adobe Commerce targets, implied by exploited CVE)
- **Regions:** not stated

## Section map

| Section | Heading |
|---|---|
| 1 | Analysis of the Infrastructure of ARTEX, a Chinese AI Penetration Testing Tool #4 – The Birth of Copy Cat |
| 2 | Key Summary |
| 3 | Key Observations |
| 4 | Case Study: Bob Research Labs / THE GRIM REAPER |
| 5 | Exploitation of CVE-2026-75650 and Follow-up Execution |
| 6 | Skills and Operational Characteristics |
| 7 | Overall Assessment |

## Quotes worth keeping

- "ARTEX is not a single project but is being reused, modified, localized, and redistributed by multiple operators." (§7)
- "In the Bob Research Labs attack case, a customized ARTEX/REAPER build, additional Skills, multiple LLM backends, exploit development artifacts, and a follow-up attack flow based on CVE-2026-75650 were identified." (§7)
- "Artifacts such as skills-en-keep, skills-backup, skills-translated-en.Zip, and bob-research-skills-en.Zip demonstrate that Skills have been collected, translated, curated, and repackaged." (§6)

## Analyst notes (Claude's judgement, not the source's)

My judgement: this is primary ASEC observation of exposed operator infrastructure and code, not relayed from other vendors; it cites no other vendor and maps no overlaps with other vendors' clusters. It is the key source against clustering on tool use alone: the 'such as' list of rebrands is open-ended, and the post never says whether Bob Research Labs, the other rebrands or the Korean-localised builds are different operators or one group, so treat each as a separate candidate cluster until other evidence links them. The post makes no confidence statements, gives no victim counts, sectors, countries or dates for the activity, and prints no ATT&CK IDs; Claude appears only as one of several LLM profiles in the REAPER build, not as evidence of Claude Code use. Note the tension between the title calling ARTEX a 'Chinese' tool and the Korean localisation findings, which ASEC does not reconcile.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1 | Analysis of the Infrastructure of ARTEX, a Chinese AI Penetration Testing Tool 4 – The Bir… -->

# Analysis of the Infrastructure of ARTEX, a Chinese AI Penetration Testing Tool #4 – The Birth of Copy Cat

<!-- section: 2 | Key Summary -->

### Key Summary

Since the original ARTEX GitHub repository disappeared, there has been an increase in independent distributions and customized instances based on the existing ARTEX codebase. These distributions are being redistributed with the product name, UI, filesystem structure, agent settings, and language modified, while retaining traces of ARTEX.

<!-- section: 3 | Key Observations -->

### Key Observations

- In several instances, ARTEX was retained as-is or rebranded under different names such as ScopeWeaver, Tangora PTaaS, Horda, Meze, AegisLoop, and Bob Research Labs.
- Some distributions were reengineered as autonomous penetration testing tools, security assessment tools, code audit tools, or general-purpose agent systems.
- Source code artifacts contained Korean strings within Go code related to SMTP, Notes, and HTTP processing, and `translate_go.Py` contained mappings that replaced Korean and Chinese strings with English.
- An “artex-ko” directory and numerous Korean localization artifacts were also identified.

<!-- section: 4 | Case Study: Bob Research Labs / THE GRIM REAPER -->

### Case Study: Bob Research Labs / THE GRIM REAPER

- In the Bob Research Labs environment, different frontends were exposed on TCP ports 3001 and 443.
- A reference to `artex-linux-amd64` was found in internal paths, and the project name had been changed to `reaper-full`.
- The REAPER distribution retained ARTEX’s multi-agent orchestration structure, restoring task states from PostgreSQL and distributing tasks among the Planner and up to three Workers.
- LLM profiles based on DeepSeek, GLM, Kimi, and Claude, as well as the bobresearch agent profile, were identified.

<!-- section: 5 | Exploitation of CVE-2026-75650 and Follow-up Execution -->

### Exploitation of CVE-2026-75650 and Follow-up Execution

- A working copy of StyleSmuggler—the publicly available PoC for CVE-2026-75650 (a Magento/Adobe Commerce remote code execution vulnerability exploitable without authentication)—was exposed in the Bob Research Labs environment.
- There were signs that the same steps as in the public PoC had been performed: creating a Guest Cart, manipulating billing information, triggering the vulnerable checkout flow, and extracting the Magento Report Identifier.
- Additionally, an “IRC BOT DEPLOYED” message, the generation of a cache.Php payload, and the files test*new*bot.Php and irc.Php were identified.
- Irc.Php operates as a persistence-based IRC C2 (remote control channel) implant that connects to the password-protected #mg\_master, and included features such as an @reboot cron job, copying of hidden paths, support for various PHP execution functions, and the ability to receive !Cmd@ and !Cmd@all commands.

<!-- section: 6 | Skills and Operational Characteristics -->

### Skills and Operational Characteristics

- A wide range of Agent Skills were identified, including API reconnaissance and testing, SQL injection, SSRF, XSS, XXE, IDOR, command injection, file upload testing, cloud and container security, mobile application testing, network penetration testing, secure code reviews, incident response, and vulnerability assessments.
- Artifacts such as `skills-en-keep`, `skills-backup`, `skills-translated-en.Zip`, and `bob-research-skills-en.Zip` demonstrate that Skills have been collected, translated, curated, and repackaged.

<!-- section: 7 | Overall Assessment -->

### Overall Assessment

ARTEX is not a single project but is being reused, modified, localized, and redistributed by multiple operators. In the Bob Research Labs attack case, a customized ARTEX/REAPER build, additional Skills, multiple LLM backends, exploit development artifacts, and a follow-up attack flow based on CVE-2026-75650 were identified. At the same time, source code, credentials, development artifacts, runtime logs, and attack tools are widely exposed on the internet, indicating poor OPSEC practices.
