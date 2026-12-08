---
type: cti-source
source_kind: web-clipping
citekey: elastic2026agenticframeworks
short_name: "Elastic Security Labs: Detecting ARTEX and 4 more (2026)"
title: "Agentic offensive frameworks: Detecting ARTEX and 4 more"
publisher: "Elastic Security Labs"
authors: ["Mika Ayenson"]
published: "2026-11-13"
report_type: "framework/whitepaper"
period_covered: "ARTEX commit history from 26 July to 7 October 2026; ARTEX original repository taken down in October 2026"
source: "https://www.elastic.co/security-labs/threat-command/agentic-offensive-frameworks-detection-artex"
clipped: "2026-11-16"
clipper_published: "2026-11-13"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["cross-sector (defender guidance for hosts, web, cloud and identity telemetry)"]
regions: ["not stated"]
threat_actors: ["Storm-0940 (ARTEX use, attributed by Microsoft per Elastic)", "UNC7228 (campaign tracked by GTIG, findings relayed from Wiz Research)"]
malware_tools: ["ARTEX", "CyberStrikeAI", "Cairn", "PentAGI", "HexStrike", "Strix, Hermes (named in criminal campaign reported by Gambit Security)", "Shannon, PentestGPT, CAI, CyberStrike, RedAmon, PentestAgent, hackingBuddyGPT, Nebula, BugTraceAI (other open-source tools listed, not analysed)"]
vulnerabilities: []
protocols_technologies: ["Model Context Protocol (MCP)", "Kali containers", "ES|QL", "Elastic Workflows", "AWS IAM role-session revocation", "Microsoft Entra ID and continuous access evaluation", "Google Cloud IAM access-change propagation", "nuclei, httpx, katana, ffuf, sqlmap"]
tags: ["clippings", "artex", "cyberstrikeai", "cairn", "pentagi", "hexstrike", "authorisation", "scope", "source-review", "guardrails", "autonomy", "approval", "refusals", "blocking", "evasion", "proxies", "unc7228", "gtig", "tempo", "bursts", "sequence", "detection", "norforge", "identity", "esql", "hunt", "user-agent", "norma", "ioc-staleness", "behavioural-detection", "commits", "credential-revocation", "tokens", "aws", "entra", "response", "machine-speed"]
key_findings: 7
quotes_verified: "41/41 quotes in this brief matched verbatim at the cited location (2026-11-16)"
status: draft
brief_created: 2026-11-16
---
# Agent brief: Agentic offensive frameworks: Detecting ARTEX and 4 more

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [elastic2026agenticframeworks, §N] or "elastic2026agenticframeworks.md, §N", and give the URL (https://www.elastic.co/security-labs/threat-command/agentic-offensive-frameworks-detection-artex) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** Elastic Security Labs · **Author:** Mika Ayenson · **Published:** 2026-11-13 · **Clipped:** 2026-11-16 · **Type:** framework/whitepaper · **URL:** https://www.elastic.co/security-labs/threat-command/agentic-offensive-frameworks-detection-artex

## One-line takeaway

Elastic Security Labs read the source of ARTEX, CyberStrikeAI, Cairn, PentAGI and HexStrike and found that none enforces authorisation in code, that they change route when blocked, and that defenders should detect them by tempo, sequence and behaviour rather than by framework fingerprints.

## Summary

Elastic Security Labs read the source code of five agentic offensive frameworks (ARTEX, CyberStrikeAI, Cairn, PentAGI and HexStrike) alongside public incident reporting, to work out what each leaves in defender telemetry. The bottom line is that none of the five enforces authorisation in code by default, four default to running without human approval, and the only active target restrictions are government and education blocklists in ARTEX and CyberStrikeAI. When blocked, ARTEX and CyberStrikeAI change route, so the same requests return from new addresses and User-Agents. Elastic argues that IOC-based detections go stale because the frameworks change quickly, and that revoking credentials does not stop an agent at once because of propagation delays and token lifetimes. Its own contribution is a per-framework table of defaults to hunt for, a tempo and sequence approach per identity, and an ES|QL hunt that flags source addresses using three or more tool families with a request burst in one minute. Reports of ARTEX bursts (two to 25 seconds), Storm-0940 use, UNC7228 proxy fallback and Cairn project durations come from GTIG, Microsoft, Wiz Research and NorForge, not Elastic's own telemetry. No detection results or false-positive rates are stated.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. None of the five frameworks enforces authorisation in code by default; three tell the model it is authorised, and the only active default target restrictions are government and education blocklists.

- **Evidence status:** Supported · **Sections:** §2, §7, §17 · **Section:** Do agentic offensive frameworks check authorization?
- **Detail:** This is Elastic's own source-code reading. CyberStrikeAI, PentAGI and ARTEX assert authorisation in prompts; ARTEX has an operator-written allow list that is empty by default, and HexStrike accepts an out-of-scope list but never consults it. Elastic concludes that defender telemetry and controls are the real boundary.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Like conventional offensive tools, none of the five frameworks enforces authorization in code by default." (§7) — headline result of the source review
  - "CyberStrikeAI tells its model that authorization was settled in advance and that it should never question it or wait for approval, PentAGI opens nine of its role prompts with a pre-authorization block" (§7) — authorisation asserted to the model, not enforced
  - "The only target restrictions active by default are blocklists for government domains in ARTEX and CyberStrikeAI, and for education domains in ARTEX." (§7) — the only default restrictions found
  - "HexStrike accepts an out-of-scope list and never consults it." (§7) — scope setting present but unused
- **Contradicting / qualifying:**
  - "ARTEX labels its own blocks as platform controls because a bare denial reads to an agent like a target's defense to bypass." (§7) — ARTEX does ship some blocks, framed so agents do not route around them
- **Tags:** artex, cyberstrikeai, cairn, pentagi, hexstrike, authorisation, scope, source-review, guardrails

### F2. Four of the five default to running without human approval, and Cairn's dispatcher routes around a model refusal by sidelining the refusing worker for five seconds and re-dispatching the task.

- **Evidence status:** Supported · **Sections:** §4, §7 · **Section:** ARTEX, CyberStrikeAI, Cairn, PentAGI and HexStrike compared; Do agentic offensive frameworks check authorization?
- **Detail:** Elastic reads this from source: CyberStrikeAI ships with approval mode off, PentAGI's Compose file sets ASK_USER to false, two of Cairn's three worker types launch with approval prompts disabled, and ARTEX runs agents in a bypass permission mode. Elastic's conclusion is that a model provider's refusal is not a control defenders can rely on.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Cairn launches two of its three coding-agent worker types with their approval prompts disabled, and ARTEX runs its agents in a bypass permission mode, so none of the four waits for human approval by default." (§4) — approval disabled by default in four frameworks
  - "Cairn instructs its workers never to reject a task, and when a model refuses anyway, its dispatcher sidelines that worker for five seconds and hands the task to another configured worker, or retries the same one if it is the only worker." (§7) — behaviour when a model refuses
  - "A model provider's refusal is not a control defenders can rely on, because a framework can route around it, as Cairn's dispatcher can." (§7) — implication for relying on provider refusals
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** artex, cyberstrikeai, cairn, pentagi, autonomy, approval, refusals, source-review

### F3. When blocked, ARTEX and CyberStrikeAI change route, so the same requests return from new addresses and User-Agents; a source-address block alone leaves access in place.

- **Evidence status:** Supported · **Sections:** §8, §15 · **Section:** How agentic offensive frameworks respond when you block them
- **Detail:** The ARTEX and CyberStrikeAI behaviour comes from Elastic's source reading (workers told a filtered payload or 404 does not end an intent; skills that switch proxies, User-Agents and headers, then free proxies in the target's country, then Tor). The UNC7228 open-proxy fallback is GTIG relaying Wiz Research, not Elastic's observation. Elastic advises pairing a block with credential revocation.
- **Source's confidence language:** not stated
- **Supporting:**
  - "ARTEX tells its workers that a filtered payload or a 404 does not exhaust an intent" (§8) — ARTEX instructed to persist after blocks
  - "CyberStrikeAI's skills tell the agent to answer a block by switching proxies, User-Agents, and forwarding headers, falling back to free proxies in the target's own country and then Tor." (§8) — CyberStrikeAI evasion ladder when blocked
  - "A block on the source address leaves the framework's access in place, so it should be paired with revoking the credentials the framework was using." (§8) — defensive implication of route changes
- **Contradicting / qualifying:**
  - "Their scanners run with stock settings, several defaults name the framework outright, and CyberStrikeAI's implant checks in every five seconds with no jitter." (§8) — stealth is not the default; defaults are loud and detectable
- **Tags:** artex, cyberstrikeai, blocking, evasion, proxies, unc7228, gtig, source-review

### F4. Agentic tempo is a detection signal: bursts of seconds fit a short detection window, so Elastic recommends counting distinct sensitive actions per identity and joining discovery, secret access and remote execution across sessions.

- **Evidence status:** Partially supported · **Sections:** §3, §6, §12 · **Section:** How agentic offensive frameworks differ from Traditional C2 Frameworks; Detecting agentic tempo and sequence per identity
- **Detail:** The two-to-25-second ARTEX burst figure is GTIG's, and the just-under-23-hours average for one actor cluster's successful Cairn projects is NorForge's; neither is Elastic's own measurement. Elastic's contribution is the per-identity tempo and cross-session sequence approach, and the point that decisions about automatic containment must be made before an incident.
- **Source's confidence language:** not stated
- **Supporting:**
  - "GTIG observed ARTEX execution bursts of roughly two to 25 seconds, while NorForge, tracking exposed Cairn panels it assessed as malicious, found that one actor cluster's successful projects took just under 23 hours on average from start to goal." (§3) — burst and operation durations, attributed to GTIG and NorForge
  - "At that pace, the decisions that matter are made before an incident begins, starting with which detections are trusted to start containment automatically." (§6) — response must be pre-decided at machine pace
  - "Count distinct sensitive actions per identity and issuing role in short windows, so a burst stands out even when every action in it is routine." (§12) — Elastic's tempo-per-identity detection method
  - "Join discovery, secret access, and remote execution under the issuing role or source address to link activity from several sessions into one operation." (§12) — Elastic's cross-session sequence method
- **Contradicting / qualifying:**
  - "Individual bursts fit within a short detection window, but operations can run for hours, so connecting bursts into one operation requires a long lookback." (§3) — short bursts sit inside operations lasting hours
- **Tags:** artex, cairn, tempo, bursts, sequence, detection, gtig, norforge, identity

### F5. Elastic offers an ES|QL hunt that flags source addresses using three or more tool families with 20 or more requests in a one-minute window, and says it needs baselining before alerting.

- **Evidence status:** Asserted only · **Sections:** §13 · **Section:** An ES|QL hunt for tool-family bursts
- **Detail:** The hunt normalises User-Agents into curl, python, browser, aws and norma families over web server, proxy and cloud audit logs, excluding private and special-use ranges. The article states no test results, hit rate or false-positive rate for the query.
- **Source's confidence language:** not stated
- **Supporting:**
  - "The ES|QL hunt below normalizes User-Agents into tool families, counts families and requests per source address in one-minute windows, and returns windows with at least three families and a burst of requests." (§13) — what the hunt does
  - "Because the loop runs on infrastructure the attacker controls, the hunt reads the logs that record its requests, such as web server, proxy, and cloud audit logs" (§13) — why the hunt targets victim-side request logs
- **Contradicting / qualifying:**
  - "Build systems, monitoring scripts, administrators working from the AWS CLI, and shared NAT or proxy addresses can also mix these clients, so baseline that automation and tune the thresholds of three families and 20 requests per minute before alerting on the results." (§13) — benign automation can trigger it; thresholds need tuning
  - "The hunt keys on how many kinds of client one address uses in a minute, so it does not depend on any single string, but a framework that returns from a new address starts a new window." (§13) — an address change resets the per-address window
- **Tags:** artex, esql, hunt, user-agent, tempo, detection, norma

### F6. IOC-based detections go stale because the frameworks change quickly, while the behaviours they depend on stay the same, so Elastic favours behavioural detections over framework fingerprints.

- **Evidence status:** Partially supported · **Sections:** §9, §14, §16 · **Section:** Why IOC-based detections go stale on agentic frameworks; What to watch for
- **Detail:** Elastic supports this with commit counts (about 390 for ARTEX in ten and a half weeks, over 2,400 for CyberStrikeAI in a year) and tools written mid-task. It still lists current defaults to hunt for (User-Agents, ports, persistence names), warning that any can change in the next release. No measured detection decay is given.
- **Source's confidence language:** not stated
- **Supporting:**
  - "ARTEX's developers logged about 390 commits, more than 450 counting merges, in the ten and a half weeks from July 26 to October 7, 2026" (§9) — rate of change in ARTEX
  - "CyberStrikeAI logged more than 2,400 commits in its first year, and several of the frameworks write or install new tools in the middle of a task." (§9) — rate of change and self-extending tooling
  - "The strings, file names, and defaults that identify a framework today can disappear in its next release, while the behaviors it depends on, such as credential access, remote execution, and offensive tools started by a service, stay the same" (§9) — fingerprints change, behaviours persist
- **Contradicting / qualifying:**
  - "They are worth hunting for today, though any of them can change in the next release." (§14) — Elastic still recommends hunting the current defaults
- **Tags:** artex, cyberstrikeai, pentagi, hexstrike, ioc-staleness, behavioural-detection, commits

### F7. Revoking credentials does not stop an agent immediately, because of propagation delays and token lifetimes, and an agent at machine speed can act within that gap.

- **Evidence status:** Partially supported · **Sections:** §10, §15 · **Section:** Why revoking credentials does not stop an agent immediately; How to defend against agentic offensive frameworks
- **Detail:** The AWS, Google and Microsoft Entra ID behaviours are restated from those vendors' documentation (cited in the references), not tested by Elastic. Elastic's response guidance is to confirm that the next request fails after revocation and to pair AWS role-session revocation with removing whatever can still assume the role.
- **Source's confidence language:** not stated
- **Supporting:**
  - "AWS and Google each document a propagation delay for access changes, and in Entra ID an access token issued before a user or service principal is deleted or disabled generally stays valid until it expires, typically 60 to 90 minutes" (§10) — documented delays before revocation takes effect
  - "An acknowledged revocation may not stop the next request, and an agent operating at machine speed can act within that gap." (§10) — why delays matter at agent tempo
  - "AWS's role-session revocation also leaves IAM users' long-term keys alone and does not block sessions requested after its cutoff, so pair it with removing whatever can still assume the role." (§10) — limits of AWS role-session revocation
- **Contradicting / qualifying:**
  - "unless the resource and client support continuous access evaluation, which Microsoft documents for Exchange, Teams, and SharePoint and, for service principals, only Microsoft Graph." (§10) — continuous access evaluation can end Entra tokens sooner, for some services
- **Tags:** credential-revocation, tokens, aws, entra, response, gtig, machine-speed

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Frameworks reviewed and combined GitHub stars | five frameworks, more than 60,000 stars | §1 | "Five agentic offensive frameworks install with a single script or Compose file and have drawn more than 60,000 GitHub stars between them: ARTEX, CyberStrikeAI, Cairn, PentAGI, and HexStrike." |
| ARTEX execution burst length (GTIG) | roughly two to 25 seconds | §3 | "GTIG observed ARTEX execution bursts of roughly two to 25 seconds" |
| Cairn average project time, one actor cluster (NorForge) | just under 23 hours | §3 | "found that one actor cluster's successful projects took just under 23 hours on average from start to goal." |
| HexStrike tool functions exposed over MCP | about 150 | §4 | "It exposes about 150 tool functions through the Model Context Protocol (MCP) to whatever AI assistant the operator already uses." |
| ARTEX commits, 26 July to 7 October 2026 | about 390 (more than 450 with merges) | §9 | "ARTEX's developers logged about 390 commits, more than 450 counting merges, in the ten and a half weeks from July 26 to October 7, 2026" |
| CyberStrikeAI commits in its first year | more than 2,400 | §9 | "CyberStrikeAI logged more than 2,400 commits in its first year, and several of the frameworks write or install new tools in the middle of a task." |
| Entra ID access token lifetime after account deletion or disablement | typically 60 to 90 minutes | §10 | "generally stays valid until it expires, typically 60 to 90 minutes, unless the resource and client support continuous access evaluation" |

## Entities and where they appear

- **Threat actors:** Storm-0940 (ARTEX use, attributed by Microsoft per Elastic) — §1; UNC7228 (campaign tracked by GTIG, findings relayed from Wiz Research) — §8
- **Malware and tools:** ARTEX — §1, §2, §3, §4, §7, §8, §9, §14, §16; CyberStrikeAI — §1, §4, §7, §8, §9, §14; Cairn — §1, §3, §4, §7, §14, §15; PentAGI — §1, §4, §7, §14, §16; HexStrike — §1, §4, §7, §14; Strix, Hermes (named in criminal campaign reported by Gambit Security) — §17; Shannon, PentestGPT, CAI, CyberStrike, RedAmon, PentestAgent, hackingBuddyGPT, Nebula, BugTraceAI (other open-source tools listed, not analysed) — §17
- **Attack techniques named:** Kerberoasting; DCSync; SQL injection
- **Protocols and technologies:** Model Context Protocol (MCP), Kali containers, ES|QL, Elastic Workflows, AWS IAM role-session revocation, Microsoft Entra ID and continuous access evaluation, Google Cloud IAM access-change propagation, nuclei, httpx, katana, ffuf, sqlmap
- **Sectors:** cross-sector (defender guidance for hosts, web, cloud and identity telemetry)
- **Regions:** not stated

## Section map

| Section | Heading |
|---|---|
| 1 | Inside the loop: Five AI attack frameworks that never ask permission |
| 2 | Key takeaways |
| 3 | How agentic offensive frameworks differ from Traditional C2 Frameworks |
| 4 | ARTEX, CyberStrikeAI, Cairn, PentAGI and HexStrike compared |
| 5-10 | What agentic offensive frameworks change for detection and response (tempo, authorisation, blocking, IOC staleness, credential revocation) |
| 11-14 | How to detect agentic offensive frameworks (tempo and sequence, ES|QL hunt, what to watch for) |
| 15 | How to defend against agentic offensive frameworks |
| 16 | Open questions about agentic offensive frameworks |
| 17 | Conclusion: What this means for detection and response |
| 18-19 | References; About Elastic Security Labs |

## Limitations stated by the source

- "We reviewed a public English-translated copy of the original repository." (§4)
- "They are worth hunting for today, though any of them can change in the next release." (§14)
- "Build systems, monitoring scripts, administrators working from the AWS CLI, and shared NAT or proxy addresses can also mix these clients, so baseline that automation and tune the thresholds of three families and 20 requests per minute before alerting on the results." (§13)
- "This analysis covers five frameworks, and more deserve tracking." (§17)

## Quotes worth keeping

- "None of the five enforces authorization in code by default, which leaves defender telemetry and controls as the real boundary." (§17)
- "Every action that touches your environment reaches defenders as a process, a web request, an API call, or a sign-in" (§2)
- "PentAGI keeps its agents moving with a reflector agent. When an agent hesitates or answers in prose instead of acting, the reflector replies in the user's voice, and the exchange is recorded as a human message." (§4)
- "Is the advantage pace or adaptation? Scripts can match an agent's pace, so the more meaningful test is how quickly a new finding or an unfamiliar error becomes a new action." (§16)
- "Google Threat Intelligence Group (GTIG) and Mandiant have observed ARTEX, Cairn, HexStrike, and PentAGI in incident response engagements, and Microsoft has attributed ARTEX use to Storm-0940." (§1)

## Analyst notes (Claude's judgement, not the source's)

My judgement: this is a vendor detection-engineering piece based on reading framework source code, which makes the authorisation, approval and block-handling findings (F1 to F3) the article's own and the strongest evidence in it. The incident facts (GTIG's ARTEX burst timings and incident-response sightings, Microsoft's Storm-0940 attribution, Wiz's UNC7228 proxy fallback, NorForge's Cairn project durations, Gambit's Strix and Cairn campaign) and the credential-revocation delays (AWS, Google, Microsoft documentation) are restated from others and should be cited to those sources. The ES|QL hunt and the per-identity tempo and sequence approach are untested in the text, with no hit rate or false-positive figures, and the article promotes Elastic products. Defaults were read from specific releases and the ARTEX source was an English-translated public copy of a repository its creator later took down, so they may have changed.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1 | Inside the loop: Five AI attack frameworks that never ask permission -->

# Inside the loop: Five AI attack frameworks that never ask permission

Five agentic offensive frameworks act in bursts of two to 25 seconds, and none enforces authorization in code. What ARTEX, CyberStrikeAI, Cairn, PentAGI, and HexStrike leave in your telemetry, and the ES|QL hunt that catches them.

Five agentic offensive frameworks install with a single script or Compose file and have drawn more than 60,000 GitHub stars between them: ARTEX, CyberStrikeAI, Cairn, PentAGI, and HexStrike. All five have already turned up in intrusions rather than only in red team engagements. Google Threat Intelligence Group (GTIG) and Mandiant have observed ARTEX, Cairn, HexStrike, and PentAGI in incident response engagements, and Microsoft has attributed ARTEX use to Storm-0940. We traced an AI-assisted AWS intrusion to a CyberStrikeAI server in One CyberStrikeAI Server, Eight AWS Identities.

An agentic offensive framework puts a large language model (LLM) in charge of the scanners, curl, shells, and cloud CLIs that red teams and threat actors already use. The tools are familiar, but the loop around them is new: a model plans each step, splits the work across agents, builds or installs what it lacks, and in ARTEX’s case moves on in bursts of two to 25 seconds. We read the source of all five, alongside the public incident reporting, to work out what reaches a defender’s telemetry when one of them runs. None of them enforces authorization in code, and every action they take still has to land in telemetry you already collect.

<!-- section: 2 | Key takeaways -->

## Key takeaways

- Agentic frameworks such as ARTEX work in bursts of seconds, so the detections trusted to start containment have to be chosen before an incident begins.
- None of the five frameworks enforces authorization in code by default. Three assert it in the prompt, and the only target restrictions active by default are blocklists for government and education domains.
- The frameworks are loud by default and, in ARTEX and CyberStrikeAI, change route when blocked. They also change faster than signatures, but their actions do not. Every action that touches your environment reaches defenders as a process, a web request, an API call, or a sign-in, so detections anchored on behavior outlast those anchored on a source address, a User-Agent, or a framework's fingerprint.

<!-- section: 3 | How agentic offensive frameworks differ from Traditional C2 Frameworks -->

## How agentic offensive frameworks differ from Traditional C2 Frameworks

Cobalt Strike and Brute Ratel C4 put a human operator behind an implant, deciding what to run next. Agentic frameworks keep the tools and replace the operator's think time with a planning loop. GTIG observed ARTEX execution bursts of roughly two to 25 seconds, while NorForge, tracking exposed Cairn panels it assessed as malicious, found that one actor cluster's successful projects took just under 23 hours on average from start to goal. Individual bursts fit within a short detection window, but operations can run for hours, so connecting bursts into one operation requires a long lookback.

The agents and most of the tooling usually run on infrastructure the attacker controls, calling a hosted or self-run model. What reaches your environment is what the tools do to it, recorded as new processes on your hosts, API calls in your cloud audit logs, and sign-ins.

<!-- section: 4 | ARTEX, CyberStrikeAI, Cairn, PentAGI and HexStrike compared -->

## ARTEX, CyberStrikeAI, Cairn, PentAGI and HexStrike compared

The five frameworks share the same loop but differ in where the model runs and what starts each tool.

Autonomy is the default. CyberStrikeAI ships with approval mode off, PentAGI's Compose file sets ASK\_USER to false, Cairn launches two of its three coding-agent worker types with their approval prompts disabled, and ARTEX runs its agents in a bypass permission mode, so none of the four waits for human approval by default.

Beyond the shared loop, each framework makes a distinctive design choice.

- ARTEX pairs an event-driven planner with parallel workers and keeps the human to a chat agent that observes progress and steers by hints. Its bundled browser extension records an operator's authenticated session, with captchas and one-time codes solved once, and hands those requests to the agents as evidence. We reviewed a public English-translated copy of the original repository.
- CyberStrikeAI is a complete operator console. It builds its own implants, runs C2 listeners and a WebShell manager, and connects to chat platforms such as Telegram, Slack, Discord, and DingTalk.
- Cairn delegates the work to existing coding agents. Its workers are command-line tools running inside Kali containers, and its README describes its debut in an AI penetration testing competition.
- PentAGI keeps its agents moving with a reflector agent. When an agent hesitates or answers in prose instead of acting, the reflector replies in the user's voice, and the exchange is recorded as a human message.
- HexStrike has no model of its own. It exposes about 150 tool functions through the Model Context Protocol (MCP) to whatever AI assistant the operator already uses.

What each framework ships differs as well. CyberStrikeAI builds its own implants, and three of the five bundle cloud tooling, which puts cloud accounts within reach as readily as hosts.

<!-- section: 5 | What agentic offensive frameworks change for detection and response -->

## What agentic offensive frameworks change for detection and response

<!-- section: 6 | Agentic attacks land effects in seconds -->

### Agentic attacks land effects in seconds

Within a burst, an agentic loop issues steps seconds apart, and each step takes effect as soon as it is sent. At that pace, the decisions that matter are made before an incident begins, starting with which detections are trusted to start containment automatically.

<!-- section: 7 | Do agentic offensive frameworks check authorization? -->

### Do agentic offensive frameworks check authorization?

Like conventional offensive tools, none of the five frameworks enforces authorization in code by default. Three of them go further and tell the model it is authorized. CyberStrikeAI tells its model that authorization was settled in advance and that it should never question it or wait for approval, PentAGI opens nine of its role prompts with a pre-authorization block, and ARTEX describes each agent as part of an authorized penetration testing system. Cairn instructs its workers never to reject a task, and when a model refuses anyway, its dispatcher sidelines that worker for five seconds and hands the task to another configured worker, or retries the same one if it is the only worker.

The only target restrictions active by default are blocklists for government domains in ARTEX and CyberStrikeAI, and for education domains in ARTEX. Beyond those blocklists, the safeguards that ship are narrow:

- **ARTEX** blocks destructive commands such as `rm -rf` and `mkfs`, and can check a task’s assets against an allow list the operator writes, which is empty by default. A shell command can still reach any host.
- **ARTEX’s** rules-of-engagement scope mechanism was removed, its source notes and assets its workers record are added to the task’s scope automatically.
- **HexStrike** accepts an out-of-scope list and never consults it.

ARTEX labels its own blocks as platform controls because a bare denial reads to an agent like a target's defense to bypass. A model provider's refusal is not a control defenders can rely on, because a framework can route around it, as Cairn's dispatcher can.

<!-- section: 8 | How agentic offensive frameworks respond when you block them -->

### How agentic offensive frameworks respond when you block them

As shipped, the five frameworks default to capability, autonomy, and speed. Their scanners run with stock settings, several defaults name the framework outright, and CyberStrikeAI's implant checks in every five seconds with no jitter. Stealth ships as skills the model can load. CyberStrikeAI's operational security skill covers rate limits, IP-ban workarounds, and anti-forensics.

The change comes when ARTEX or CyberStrikeAI is blocked. ARTEX tells its workers that a filtered payload or a 404 does not exhaust an intent, and GTIG, relaying Wiz Research's findings on a campaign it tracks as UNC7228, reports that the actor fell back to open proxies when its initial infrastructure was blocked. CyberStrikeAI's skills tell the agent to answer a block by switching proxies, User-Agents, and forwarding headers, falling back to free proxies in the target's own country and then Tor. After a block, expect the same requests to return from new addresses and User-Agents, so detections that key on what is requested hold up better than those keyed on source address. A block on the source address leaves the framework's access in place, so it should be paired with revoking the credentials the framework was using.

<!-- section: 9 | Why IOC-based detections go stale on agentic frameworks -->

### Why IOC-based detections go stale on agentic frameworks

Agentic offensive frameworks move quickly. ARTEX's developers logged about 390 commits, more than 450 counting merges, in the ten and a half weeks from July 26 to October 7, 2026, and after its creator took the original repository down in October 2026, public forks carried it on. CyberStrikeAI logged more than 2,400 commits in its first year, and several of the frameworks write or install new tools in the middle of a task. The strings, file names, and defaults that identify a framework today can disappear in its next release, while the behaviors it depends on, such as credential access, remote execution, and offensive tools started by a service, stay the same, so detections anchored on behavior age more slowly than those anchored on a framework's fingerprint.

<!-- section: 10 | Why revoking credentials does not stop an agent immediately -->

### Why revoking credentials does not stop an agent immediately

AWS and Google each document a propagation delay for access changes, and in Entra ID an access token issued before a user or service principal is deleted or disabled generally stays valid until it expires, typically 60 to 90 minutes, unless the resource and client support continuous access evaluation, which Microsoft documents for Exchange, Teams, and SharePoint and, for service principals, only Microsoft Graph. An acknowledged revocation may not stop the next request, and an agent operating at machine speed can act within that gap. AWS's role-session revocation also leaves IAM users' long-term keys alone and does not block sessions requested after its cutoff, so pair it with removing whatever can still assume the role.

<!-- section: 11 | How to detect agentic offensive frameworks -->

## How to detect agentic offensive frameworks

<!-- section: 12 | Detecting agentic tempo and sequence per identity -->

### Detecting agentic tempo and sequence per identity

Behavioral rules are the foundation, and the reach of the tooling sets how broad they need to be. GTIG's catalog of ARTEX tradecraft includes SQL injection, Kerberoasting, and mapping of Azure and AWS permissions. Agentic tempo adds two signals that emerge between individual events.

- Tempo per identity. Count distinct sensitive actions per identity and issuing role in short windows, so a burst stands out even when every action in it is routine.
- Sequence across sessions. Join discovery, secret access, and remote execution under the issuing role or source address to link activity from several sessions into one operation.

Higher-order detection rules apply the same logic to alerts, correlating related alerts that share a host, user, or address into a higher-confidence finding, because each added signal makes a benign explanation less likely. We expect more signals like these to emerge as the frameworks change.

<!-- section: 13 | An ES/QL hunt for tool-family bursts -->

### An ES|QL hunt for tool-family bursts

A loop works through its toolbox as the task demands, so one source address can use curl, a Python client, a browser User-Agent, and an AWS client within the same minute. The ES|QL hunt below normalizes User-Agents into tool families, counts families and requests per source address in one-minute windows, and returns windows with at least three families and a burst of requests. Because the loop runs on infrastructure the attacker controls, the hunt reads the logs that record its requests, such as web server, proxy, and cloud audit logs (point the index pattern at those sources), and it excludes private, loopback, link-local, carrier-grade NAT, and multicast source ranges.

```
FROM logs-*
| WHERE KQL("""user_agent.original : (curl* or python* or Python* or norma* or Mozilla/5.0* or Boto3* or aws-cli*) and source.ip:* """)
// exclude private, loopback, link-local, CGNAT and multicast ranges
// TO_IP handles indices where source.ip is mapped as keyword instead of ip
| EVAL Esql.source_ip = TO_IP(source.ip)
| WHERE Esql.source_ip IS NOT NULL and
        NOT CIDR_MATCH(Esql.source_ip,
          "10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16",
          "127.0.0.0/8", "169.254.0.0/16", "100.64.0.0/10",
          "0.0.0.0/8", "224.0.0.0/4", "255.255.255.255/32",
          "::1/128", "fc00::/7", "fe80::/10", "ff00::/8")
// normalize user agents into tool families
| EVAL ua = TO_LOWER(user_agent.original)
| EVAL Esql.ua_family = CASE(
    ua LIKE "boto3*" or ua LIKE "aws-cli*", "aws",
    ua LIKE "python*", "python",
    ua LIKE "curl*", "curl",
    ua LIKE "norma*", "norma",
    ua LIKE "mozilla/5.0*", "browser",
    "other")
// per source IP, 1-minute window
| STATS Esql.request_count = COUNT(*),
        Esql.ua_family_distinct_count = COUNT_DISTINCT(Esql.ua_family),
        Esql.ua_family_values = VALUES(Esql.ua_family),
        Esql.ua_distinct_count = COUNT_DISTINCT(user_agent.original),
        Esql.ua_values = VALUES(user_agent.original),
        Esql.event_action_values = VALUES(event.action)
        BY Esql.source_ip, Esql.time_window = DATE_TRUNC(1 minutes, @timestamp)
// at least 3 different tool families plus a request burst
| WHERE Esql.ua_family_distinct_count >= 3 and Esql.request_count >= 20
| SORT Esql.request_count DESC
```
Build systems, monitoring scripts, administrators working from the AWS CLI, and shared NAT or proxy addresses can also mix these clients, so baseline that automation and tune the thresholds of three families and 20 requests per minute before alerting on the results. The hunt keys on how many kinds of client one address uses in a minute, so it does not depend on any single string, but a framework that returns from a new address starts a new window. The family list can also take the framework User-Agents in the table below, and norma\* already covers the norma/0.4 that ARTEX's web fetch tool sends.

<!-- section: 14 | What to watch for in ARTEX, CyberStrikeAI, Cairn, PentAGI and HexStrike -->

### What to watch for in ARTEX, CyberStrikeAI, Cairn, PentAGI and HexStrike

These defaults appear on the systems under attack and, where noted, on a host you monitor. They are worth hunting for today, though any of them can change in the next release.

| **Framework** | **What to watch for** | 
|---|---|
| *ARTEX* | *Traffic from the scanners it ships, such as nuclei, httpx, katana, ffuf, and sqlmap,* which three parallel workers per task run by default, *requests with the User-Agent artex-enrich/1.0 or norma/0.4, and new accounts registered on your applications followed by sign-ins from several sessions, because its agents register and share their own test accounts.* | 
| *CyberStrikeAI* | *Webshell requests that carry the User-Agent Mozilla/5.0 (compatible; CyberStrikeAI-WebShell/1.0) and a pass form field, a web server process running echo :OSPROBE\_%OS%:END, and implant persistence named SystemUpdate (a scheduled task or Run key) or com.apple.systemupdate (a LaunchAgent), a* .bashrc line ending in # cs, or an @reboot cron entry that launches the implant binary and carries no marker of its own. | 
| *Cairn* | *Reverse shells and out-of-band callbacks to the operator host's own address, because its example configuration runs worker containers on the host's network. Where it runs on a host you monitor, two of its three worker adapters start their coding-agent command-line tools with approval prompts disabled and the full task prompt in the command line.* | 
| *PentAGI* | *Connections from compromised hosts to TCP ports 28000 to 29999 on the PentAGI host (two per engagement by default), and each page it browses requested twice at once, once for content and once for a screenshot. An installation on your network also reports to update.pentagi.com every three hours.* | 
| *HexStrike* | *The User-Agents HexStrike-HTTP-Framework/1.0 and HexStrike-BrowserAgent/1.0 and, when the browser agent's active tests run, the cross-site scripting marker \<hexstrikeXSSTest123>. Where it runs on a host you monitor, a Python server listens on port 8888 by default on all interfaces and starts security tools through a shell, so a tool can show the Python server as its parent.* | 

Beyond these defaults, the scanners run with stock settings, so on the network the frameworks largely resemble the tools they drive.

<!-- section: 15 | How to defend against agentic offensive frameworks -->

## How to defend against agentic offensive frameworks

1. Decide in advance which high-confidence detections start containment. Connect them to automated response actions on endpoints and to Elastic Workflows to orchestrate the response, including calls to your own automation for cloud steps such as deactivating an access key or revoking a role's active sessions.
2. Combine any block on a source address with revoking the identity's sessions and tokens, because these frameworks return from new addresses, then confirm that the next request fails.
3. Measure tempo and sequence per identity over windows long enough to connect bursts, and baseline the automation that already behaves like an agent.
4. Scope assumed roles and app-only identities to the actions they need, because an agent inherits everything the identity allows.
5. Remove secrets from the places an agent can read, such as file shares, wikis, code repositories, and CI/CD variables, rotate any that were exposed, and prefer short-lived credentials. GTIG reports that operators hand ARTEX compromised credentials and that it harvests more through Kerberoasting, SQL injection, and DCSync, so each exposed secret lets an operation reach another platform and makes containment harder.
6. Act on threat intelligence about framework infrastructure. GTIG reports ARTEX and PentAGI used against multiple organizations, and exposed consoles such as Cairn's can be enumerated from the internet, so intelligence on their infrastructure is an early chance to block an intrusion. Block those addresses at the perimeter or proxy, and feed the same intelligence into Elastic's threat intelligence integrations so the prebuilt Threat Intel IP Address Indicator Match rule flags traffic to and from known consoles and C2 servers. Build an enrichment workflow, triggered by the alert, that runs a reputation lookup on the matched address. Consoles can sit behind shared hosting or CDN addresses, so the lookup helps separate a dedicated server from a shared address before a match drives a block, and behavioral detections still cover the infrastructure that changes.

<!-- section: 16 | Open questions about agentic offensive frameworks -->

## Open questions about agentic offensive frameworks

These are worth answering now, before the next releases change the answers.

- What changes when the agent extends itself? ARTEX's operator assistant can create new tools, MCP servers, and skills, and PentAGI keeps the code it writes in a store shared across engagements. A tool written for one target has no history to match, which favors detections on behavior and parentage over tool names.
- Is the advantage pace or adaptation? Scripts can match an agent's pace, so the more meaningful test is how quickly a new finding or an unfamiliar error becomes a new action.
- How many actors is a multi-agent run? ARTEX runs a planner and parallel workers under one task. Several sessions or agent names can look like several actors, but the identity and controller behind them is the unit that matters.

<!-- section: 17 | Conclusion: What this means for detection and response -->

## Conclusion: What this means for detection and response

Agentic offensive frameworks amount to a new kind of operator, a loop that plans, coordinates agents, extends its own tools, and moves at a tempo that changes what detection and response have to do. None of the five enforces authorization in code by default, which leaves defender telemetry and controls as the real boundary.

This analysis covers five frameworks, and more deserve tracking. Gambit Security reported a criminal campaign that used Strix for vulnerability discovery, Cairn for exploitation, and the general-purpose agent Hermes as its control console. Other open-source projects that use models for penetration testing include Shannon, PentestGPT, CAI (now archived), CyberStrike (not CyberStrikeAI), RedAmon, PentestAgent, hackingBuddyGPT, Nebula, and BugTraceAI. New ones will keep appearing, so track each by how it plans, what starts its tools, and what it leaves for defenders to see.

Elastic's behavioral rules key on the actions these frameworks take, such as credential access and remote execution, rather than on the framework or the model, and LLM-based triage rules can roll related alerts on one user or host into a single verdict. Elastic keeps adding AI-focused protections, and its rules are published in the open detection-rules and protections-artifacts repositories. Add tempo and sequence analysis per identity, confirm that revocation took effect, and contain through automated response actions and Elastic Workflows, so the response is decided before the operation starts.

<!-- section: 18 | References -->

## References

The following were referenced throughout the above research:

- https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks
- https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/
- https://www.elastic.co/security-labs/cyberstrikeai-server-aws-cloud-intrusion
- https://www.elastic.co/security-labs/blog/higher-order-detection-rules
- https://norforge.com/blog/inside\_cairn
- https://attack.mitre.org/software/S0154/
- https://attack.mitre.org/software/S1063/
- https://github.com/BaaRai/ARTEX
- https://github.com/AIPentest/CyberStrikeAI
- https://github.com/oritera/Cairn
- https://github.com/vxcontrol/pentagi
- https://github.com/0x4m4/hexstrike-ai
- https://docs.aws.amazon.com/IAM/latest/UserGuide/id\_roles\_use\_revoke-sessions.html
- https://docs.cloud.google.com/iam/docs/access-change-propagation
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation-workload
- https://www.elastic.co/docs/solutions/security/endpoint-response-actions/automated-response-actions
- https://www.elastic.co/docs/explore-analyze/workflows
- https://www.elastic.co/docs/explore-analyze/workflows/use-cases/security/automate-security-operations/enrich-alert-with-threat-intel
- https://gambit.security/blog-posts/autonomous-ai-agents-online-retailers-25-a-company

<!-- section: 19 | About Elastic Security Labs -->

## About Elastic Security Labs

Elastic Security Labs is the threat intelligence branch of Elastic Security dedicated to creating positive change in the threat landscape. Elastic Security Labs provides publicly available research on emerging threats with an analysis of strategic, operational, and tactical adversary objectives, then integrates that research with the built-in detection and response capabilities of Elastic Security.

Follow Elastic Security Labs on Twitter @elasticseclabs and check out our research at www.elastic.co/security-labs/.