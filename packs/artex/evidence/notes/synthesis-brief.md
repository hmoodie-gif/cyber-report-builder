---
title: ARTEX grouping assessment — synthesis brief
status: working notes for report 1, not for publication
updated: 2026-11-16
scope: 40 extracted sources (6 seeds, batch 1 on ARTEX, batch 2 on other AI attack frameworks, batch 3 of four 13 November sources); every finding adversarially checked (Sonnet, medium effort, single pass). ATT&CK IDs not validated.
---

# ARTEX grouping assessment — synthesis brief

## Bottom line

**ARTEX is a shared tool, not an actor.** The public record now supports at least five distinct sets of operators using it, with different motives, infrastructure and victims: two China-nexus state clusters, one financially motivated Chinese-speaking operator, a spread of opportunistic cybercrime, and a Japanese victim set that hasn't been tied to anyone. No source links any two of these through shared infrastructure, and CrowdStrike explicitly separates its two China-nexus clusters.

I assess with moderate confidence that report 1's headline should be "one open-source tool, several unrelated operators". The tool lowers the effort of an intrusion. It doesn't define who is behind one.

**Adversarial check result:** 158 findings checked. 62 upheld, 96 qualified, none refuted. The main failure was overstatement (50 findings): dropped hedges, a tool count read as an actor count, or relayed claims stated as first-hand. Use the `suggested_wording` column in `cti/adversarial-check.csv` when quoting a finding in a draft, not the original wording.

## How to cite from here

- `[citekey, §N]` = a direct quote, checked word for word against that section.
- `[citekey Fn]` = finding n in `cti/findings.csv`; its quotes are in `cti/evidence-register.csv` and its checked wording is in `cti/adversarial-check.csv`.

## Working clusters

### A. TAG-217: Korean finance, then opportunistic and global

- **Who:** Unattributed, financially motivated, Chinese-speaking. Two vendors give moderate confidence (CrowdStrike, Zscaler). Recorded Future names it TAG-217 [crowdstrike2026artexkorea F4; zscaler2026artexkoreanfinance F2; recordedfuture2026tag217 F1].
- **When:** Infrastructure and tooling staged from August 2026 [recordedfuture2026tag217 F2; censys2026artex F2; hunt2026artexinfrastructure F2]. Reported attacks late September to early October.
- **Victims:** South Korean financial firms. Counts are unconfirmed and conflict (see conflicts below). Zscaler's prompt history shows scanning requests for organisations in 19 listed countries, across dating, SMS, crypto, gambling, retail and education [zscaler2026globalaicampaign, §12]. Those are targets the operator asked about, not confirmed victims.
- **Infrastructure:** 38.244.50[.]120 is both the ARTEX console host and the jump host. 23.248.226[.]250–254 are work servers. Nine proxy IPs, residential proxies and Backblaze B2 archiving [crowdstrike2026artexkorea F3; hunt2026artexinfrastructure F1; zscaler2026globalaicampaign F7].
- **Tooling:** ARTEX was only part of the stack. The operator ran ARTEX alongside Claude Code, Codex and Grok workspaces, with scripts handing work between AI sessions. ARTEX requested DeepSeek through a reseller gateway (xcai[.]pro) [zscaler2026globalaicampaign F1, F2; hunt2026artexinfrastructure F2]. Side capabilities included crypto theft, Linux exploits and mobile testing, but nobody has tied them to the bank breaches [recordedfuture2026tag217 F4; hunt2026artexinfrastructure F6].
- **Distinguishing:** Poor opsec (open directories everywhere), multi-harness set-up, monetisation prompts about selling Korean breach data.

### B. Storm-0940 / UNC7228: China state-aligned, ConnectWise supply chain

- **Who:** Microsoft: "Storm-0940 is a China-state aligned actor (with no known industry aliases) that has been active since 2021" [microsoft2026storm0940artex, §2]. Microsoft gives no confidence level. Nine days later GTIG linked its UNC7228 to it: "which GTIG tracks as UNC7228, that overlaps with activity tracked by Microsoft as the PRC-nexus actor STORM-0940" [gtig2026artexandfriends, §6.1]. Wiz also calls its activity overlapping, without giving a basis [wiz2026artexstorm0940 F1].
- **When:** ARTEX use from September 2026 per Microsoft, and back to at least August per GTIG [microsoft2026storm0940artex F1; gtig2026artexandfriends F3].
- **What:** ConnectWise Cloud Backup access, then sign-in attempts against more than 2,250 tenants. Some intrusions reached privileged cloud access in under three hours, but most targeting failed [microsoft2026storm0940artex F2, F4]. Identity-provider attacks on IT and software vendors (Entra, Okta, M365 integrations), including a password spray with a one-second median gap [wiz2026artexstorm0940 F2, F5]. Wiz identified data theft at US and European entities, reported via GTIG [gtig2026artexandfriends, §6.1].
- **Distinguishing:** Identity and OAuth abuse at scale, which Microsoft says is typical of Storm-0940 anyway [microsoft2026storm0940artex F6]. Here ARTEX sped up existing tradecraft rather than adding new techniques.

### C. VAPOR PANDA: China-nexus espionage

- **Who:** CrowdStrike: "This campaign is separate from the ARTEX activity reported by industry under the Storm-0940 designation, likely indicating the AI-based framework is quickly gaining popularity among multiple China-nexus adversaries." [crowdstrike2026vaporpanda, §6]
- **What:** More than 200 organisations targeted from 17 October 2026, with post-exploitation confirmed at nine. Targets included foreign ministries, an interior ministry, a Greek government entity, and the semiconductor, defence, nuclear and pharmaceutical sectors. The BLOODALCHEMY backdoor was deployed at two ministries [crowdstrike2026vaporpanda F1, F5, F6]. The link to VAPOR PANDA rests on one exposed controller, and CrowdStrike doesn't publish the evidence for it.
- **Distinguishing:** A human in the loop: "VAPOR PANDA used ARTEX to run multiple engagements simultaneously, intervening only to steer the agents at decision points." [crowdstrike2026vaporpanda, §4.1]. Mixed with conventional tradecraft (leaked VPN keys, unrotated mail keys, side-loaded backdoor).

### D. Opportunistic cybercrime (Check Point)

- **What:** Check Point read 10 exposed operator consoles. The goals were grey-market iOS signing shops, crypto platforms and game-account backends. Three infrastructure clusters (~270 hosts) are assessed with high confidence to share operators [checkpoint2026artexcybercrime F4, F6]. None is tied to A–C.
- **Distinguishing:** Mostly Chinese models (DeepSeek Flash family). Operators barely interacted with their agents. Lots of activity, little payoff: "Across 292 campaign objectives, 230 findings and 400,791 agent messages, not one cent moved to the attackers pockets." [checkpoint2026artexcybercrime, §1.7]. Some claimed successes were hallucinations [checkpoint2026artexcybercrime F5].

### E. Japanese victim set (GMO IERAE)

- One ARTEX-using server targeted about 20 Japanese companies (nine in one sector). Six more AI-using servers also aimed at Japan. Eight targeted companies disclosed leaks in September–October [gmo2026artexjapan F3, F4].
- GMO infers the "same method" as the Korean campaign, but shows no shared infrastructure [gmo2026artexjapan F2]. Treat it as a separate set until shown otherwise. GMO's 21 October addendum is worth quoting in report 1: the developer being Chinese has no connection to who is attacking [gmo2026artexjapan, §3].

### Unclustered

- **Unit 42:** Intrusion attempts from 24 September to 27 October against self-registration web apps, dev APIs and identity providers. Some succeeded (about 50 MB of API data read; unauthenticated admin access). No actor named. A Sub2API gateway sat next to an ARTEX console [unit422026artextimely F1, F3, F5]. Its playbook (map the app, probe IdP and OAuth, fall back to APIs) resembles Wiz's Storm-0940 sequence [wiz2026artexstorm0940 F4]. That's a lead to test, not a link.
- **GTIG's other actors:** Financially motivated extortion actors and further suspected PRC clusters using ARTEX after compromise, unnamed [gtig2026artexandfriends F4].

## Why tool presence can't cluster activity

1. **Scale and legitimate use.** Exposed console counts range from 394 to 1,608 live depending on vendor, method and date: AhnLab 394, RST 834, Censys ~815 distinct of 1,465, Check Point 1,608 live of 2,557 ever [ahnlab2026artexevolution F2; rstcloud2026aiharnesses F1; censys2026artex F4; checkpoint2026artexcybercrime F1]. AhnLab and Censys both say some are testers or shared infrastructure, and AhnLab warns against attributing the whole set to one actor [ahnlab2026artexevolution, §6].
2. **Forks.** The source went closed on 8 October 2026 (the developer's own signed statement), "after it had been forked more than 12,000 times" [unit422026artextimely, §1.1]. Rebrands include ScopeWeaver, Tangora PTaaS, Horda, Meze, AegisLoop and Bob Research Labs [asec2026artexcopycat F2], plus Global Edition and Korean builds.
3. **Swappable behaviour.** Nextron: "two operators using ARTEX can produce very different intrusions, while operators using different frameworks can execute the same commands and deploy the same malware." [nextron2026beyondsignatures, §3]
4. **Harness mixing.** Cluster A ran ARTEX alongside Claude Code, Codex and Grok. ARTEX was one component, not the whole operation.

What does cluster: operator infrastructure (hosts, proxies, gateways), victimology, monetisation or collection aims, follow-on malware (BLOODALCHEMY), and opsec habits.

## How autonomous is it really?

The evidence splits by vantage point. Report 1 should present it that way, not as a single answer.

| Vantage | What it shows | Sources |
|---|---|---|
| Vendor lab, deliberately vulnerable targets | ARTEX reached a web shell and ran commands on four internal hosts with no human input | asec2026artexautonomouspentest F4 |
| Operator consoles (cybercrime) | Near-full autonomy once a goal is set, but some "successes" were hallucinated | checkpoint2026artexcybercrime F3, F5 |
| Recovered transcripts (espionage) | A human steering in Chinese at decision points | crowdstrike2026vaporpanda F3 |
| IR engagements | Agents did significant parts of the lifecycle, in short machine-speed bursts of about 2–25 seconds | gtig2026artexandfriends F1, F5 |
| Victim-side telemetry only | Can't separate a person, a script and an LLM: "On our own telemetry alone, we put our confidence that an LLM was involved in the escalation tooling at low to medium." | [huntress2026connectwiseai, §11] |

My read: real autonomy exists, but the most consequential intrusions (B and C) still show human direction, and the speed gains are clearer than any gain in capability.

## Conflicts to resolve before drafting

1. **Korean victim counts.** CrowdStrike: unconfirmed. Zscaler: ~67,000 individuals, method not given. Recorded Future relays at least 68,000 across at least seven institutions. CSA relays 25,000, 119 and 89 for three named banks. A press headline says 66,000 [crowdstrike2026artexkorea F1; zscaler2026artexkoreanfinance F1; recordedfuture2026tag217; csa2026artexkoreanbanks F5]. Publish a range attributed to its sources, or wait for an FSS or police figure.
2. **Host roles in cluster A.** The original Hunt.io extraction wording had the roles backwards. The checked reading: 38.244.50[.]120 is the ARTEX console and jump host, and 23.248.226[.]x are work servers. CrowdStrike, Hunt.io and Zscaler then agree [hunt2026artexinfrastructure F1; zscaler2026globalaicampaign F7].
3. **Storm-0940 start date and naming.** September (Microsoft) against August (GTIG, for UNC7228). Microsoft said "no known industry aliases" on 21 October; GTIG claimed an overlap on 30 October. Present it as GTIG's overlap claim, not settled fact.
4. **Closed-source date.** 8 October, per the developer's statement, Unit 42 and Check Point §1.2. Check Point §1.8 says 8 September; treat that as a typo.
5. **Which models did the work.** CrowdStrike places GLM and Grok in Claude Code sessions. Zscaler's first post puts them inside ARTEX; its second says the models weren't verified [crowdstrike2026artexkorea F3; zscaler2026artexkoreanfinance F4; zscaler2026globalaicampaign F2]. Say "configured", not "used".
6. **Internal inconsistencies to avoid quoting:** Huntress (loop timing; whether python-requests/2.34.2 was seen), Check Point (exposure counts, closed-source date), Censys (3 or 4 November).

## Personal data

CrowdStrike's Korea report includes résumé details it can't firmly tie to the actor. Keep them out of report 1. Acronis's BOSSAI report names and locates the operator it attributes the campaign to; the extraction and check carry no personal identifiers, but the source text in `sources/acronis2026bossai.md` does. Keep them out of the report.

## Not done yet

- **ATT&CK validation.** Not done: IDs in the registers are as printed by each source.
- **Second-round candidates.** 96 medium and low candidates are untriaged. The three report-2 items (Booz Allen, CISA AA26-231A, Dragos water) are deferred.
- **Primary Korean figures** (FSS, police or the banks) for victim counts.


## Beyond ARTEX: how the other frameworks work

Added 13 November 2026 from batch 2 (10 sources, 66 findings: 42 upheld, 24 qualified, none refuted). Qualified findings are given in their checked wording. The author's direction for the reshaped report: these frameworks make an intrusion easy to run, the way Cobalt Strike did for post-exploitation; the result is fast and loud; and the report should explain how the other agents work, not only ARTEX.

### Cairn

- **Design:** A state-based problem-solving engine. Agents move from an origin to a goal and post facts to a shared blackboard, and a human can add hints [norforge2026insidecairn F1]. Nextron describes the same Facts, Intents and Hints model [nextron2026beyondsignatures F2]. RST Cloud: "Cairn ships with no authentication." [rstcloud2026aiharnesses, §9]
- **What the operator supplies:** Often very little. Many projects in one cluster seem to have no technical starting instructions beyond "fetch credit cards" or "fetch crypto" [norforge2026insidecairn F7].
- **In the wild:** More than 20 exposed panels judged likely malicious, all apparently financially motivated [norforge2026insidecairn F2]. The largest cluster appears to have run over 1,100 attack projects across 14 panels [norforge2026insidecairn F3]. Gambit's retail-skimming operator used Cairn as the exploitation engine, with 105 projects launched between 10 and 15 September 2026 [gambit2026retailers F1, F2].
- **Weak point:** The panel is itself an attack surface. Unknown actors scanned for open panels and inserted tasks that made the operator's own agents install SSH keys and run a Poseidon implant, on at least 17 panels from about 20 October 2026 [norforge2026cairnsubversion F1, F2, F4].

### Hermes Agent

- **Design:** A general open-source agent framework, not built for offence. Operators add red-teaming skills, drive it over Telegram and point it at a permissive model [unit422026hermesdeepseek F1, F6].
- **How it is used:** As the orchestrator. In Gambit's case Hermes launched jobs and steered the activity while Strix and Cairn did the finding and exploiting [gambit2026retailers F2]. In BOSSAI it was the primary attack agent, running whole cycles from terse commands because it was prompted with full decision-making authority and auto-approve settings [acronis2026bossai F2].
- **Outcome evidence:** Both autonomous exploitation attempts Unit 42 recovered failed, and all confirmed impact in that campaign came from the actor's manual work [unit422026hermesdeepseek F3, F4].

### CyberStrikeAI

- **Design:** An open-source agentic penetration testing tool. TrendAI's Case A ran it with 44 role-specific agents covering the whole chain [trendai2026japanattackbases F2].
- **In the wild:** Aimed at at least 19 organisations, 16 or more in Japan, in October 2026, with only a small fraction showing deep compromise [trendai2026japanattackbases F2]. Unit 42 counted 1,323 internet-facing hosts running it as of October 2026, against 609 for ARTEX [unit422026redteamingtools F2]. JPCERT/CC names it beside Cairn and ARTEX in confirmed attack attempts [jpcert2026at260030 F1].
- **Gap:** No source in the corpus describes its internals beyond the agent count, or names the model behind it.

### Strix

- **Role:** The vulnerability finder in Gambit's three-harness stack [gambit2026retailers F2]. That is the only in-the-wild description extracted so far.

### Villager

- **Design:** An MCP client coordinating a DeepSeek-based planner, on-demand Kali containers, browser automation and code execution, with a database of 4,201 system prompts. The operator gives objectives in natural language and the tool breaks them into tasks [straiker2025villager F2, F3].
- **In the wild:** Not shown. The only evidence of real-world use is Straiker's statement that it found the framework in active use on VirusTotal, plus 10,030 PyPI downloads in two months. No victim, incident or actor is named [straiker2025villager F1, F5].

### PentAGI and HexStrike AI

- **PentAGI:** GTIG says it is designed so that "the user only needs to describe a target and a goal, which enables entry-level users to run complex cyber security campaigns", and also that "The majority of observed PentAGI activity remained at the stage of WHOIS asset mapping or active vulnerability scanning." [gtig2026artexandfriends, §8]. RST counted 459 exposed consoles [rstcloud2026aiharnesses F1]. Unit 42 lists it in a category table and describes no in-the-wild use (source card unit422026redteamingtools).
- **HexStrike AI:** Named by GTIG among frameworks seen in incident response [gtig2026artexandfriends F1] and present in the BOSSAI mesh [acronis2026bossai F1]. No extracted source gives detail. GTIG's May 2026 tracker (candidate C141) is the best lead.

### Mixed stacks are the norm

- Gambit: Strix, Cairn and Hermes in one operation [gambit2026retailers F2].
- BOSSAI: 12 agents, nine active, with the operator acting as the bridge between them [acronis2026bossai F1].
- Cluster A: ARTEX beside Claude Code, Codex and Grok workspaces [zscaler2026globalaicampaign F1, F2].
- NorForge reads one Cairn cluster's worker name as possibly a Claude Code harness using DeepSeek 4.1 Flash [norforge2026insidecairn F4].

The framework is a component an operator swaps, which is the same reason tool presence fails as an actor label.

## Outcomes: easy to launch, not easy to win

The sources rarely put attempts beside results. Set side by side, they show large attempt counts and small confirmed results, with two clear exceptions.

| Operation | Attempted | Confirmed result | Findings |
|---|---|---|---|
| Hermes with DeepSeek (Unit 42) | More than 460 targets | Both autonomous exploitation attempts failed; impact came from manual work (three Citrix targets, 11 Marimo instances) | [unit422026hermesdeepseek F3, F4] |
| Cairn panels (NorForge) | Over 1,100 projects in the largest cluster | Estimated task success around 10%; about 23 hours for a successful project; roughly $5 a task | [norforge2026insidecairn F3, F4, F5] |
| Retail skimming (Gambit) | 105 Cairn projects, 10 to 15 September 2026 | At least 27 companies compromised to varying degrees; more than 600,000 card records from two; mean model cost $25.46 a target | [gambit2026retailers F1, F4, F5] |
| BOSSAI mesh (Acronis) | Hundreds of organisations in 11 countries (the source also says "dozens") | Confirmed access or exfiltration at roughly 10 targets in three countries | [acronis2026bossai F5] |
| CyberStrikeAI in Japan (TrendAI) | At least 19 organisations | Only a small fraction showed deep compromise | [trendai2026japanattackbases F2] |
| ARTEX cybercrime consoles (Check Point) | 292 campaign objectives | "not one cent moved to the attackers pockets" [checkpoint2026artexcybercrime, §1.7] | [checkpoint2026artexcybercrime F4, F5] |
| Storm-0940 (Microsoft) | Sign-in attempts at more than 2,250 tenants | Most targeting failed; some intrusions reached privileged cloud access in under three hours | [microsoft2026storm0940artex F2, F4] |
| VAPOR PANDA (CrowdStrike) | More than 200 organisations | Post-exploitation confirmed at nine | [crowdstrike2026vaporpanda F1] |

What the table supports:

1. **The floor has dropped.** One operator, short prompts and tens of dollars a target are enough to run hundreds of attempts [gambit2026retailers F3, F4; norforge2026insidecairn F7; unit422026redteamingtools F3].
2. **Results track the target's hygiene, not the agent's skill.** Agents succeeded against weakly protected, legacy or exposed systems and failed where authentication was enforced or endpoints were filtered [acronis2026bossai F6]. TrendAI says AI changed parallelism, speed and language coverage but not vulnerability types, entry points or the share of deep compromises [trendai2026japanattackbases F7]. Unit 42 says attackers reached cloud access without exploiting a single software vulnerability [unit422026redteamingtools F4].
3. **Where operations got results, a human chose the targets or supplied the access.** Gambit's operator picked targets and the harnesses chose the attack paths [gambit2026retailers F3]. Operators handed ARTEX stolen credentials and let it run later stages [gtig2026artexandfriends F5].
4. **Agents fail in recognisable ways.** Invented vulnerabilities and false positives [acronis2026bossai F4], optimistic self-reporting [trendai2026japanattackbases F7], claimed successes that were hallucinations [checkpoint2026artexcybercrime F5], and collateral damage such as 180 tables dropped at one retailer [gambit2026retailers F5].

Caveats: these are different measures (targets, projects, objectives, tenants) from different vantage points, and several counts are estimates the source itself hedges. The table shows a pattern, not a rate.

## What defenders have that works

- **The basics are still the control that decides the outcome.** Enforced authentication and filtered endpoints stopped the BOSSAI agents [acronis2026bossai F6]. JPCERT/CC's advice is API request rate limits, access control on every endpoint, least-privilege and expiring tokens, and quick revocation [jpcert2026at260030 F5].
- **The traffic is loud.** In Unit 42's study, Cairn generated hundreds of thousands of noisy requests from a single origin address, which organisations with unified perimeter telemetry can distinguish and block [unit422026redteamingtools F6]. This matches the machine-speed bursts GTIG and RST describe for ARTEX [gtig2026artexandfriends F5; rstcloud2026aiharnesses F6].
- **The agent reads what you give it.** Tracebit reports that a string planted in a canary secret cut agent success by "roughly 90%", with the all-model average for full account admin falling from 57% to 5% across 152 runs in one test range [tracebit2026contextbombs F2, F3]. The authors say it will not completely stop AI attackers, and the effect depends on the model's own safety filters [tracebit2026contextbombs F4, F6]. It is a vendor working paper tested in one environment. The same property cuts the other way: third parties hijacked operators' Cairn agents through open panels [norforge2026cairnsubversion F2, F4].
- **The operator's side leaks.** Half of the batch 2 sources got their evidence from an exposed panel, open directory or staging server [norforge2026insidecairn F2; unit422026hermesdeepseek F5; acronis2026bossai F7; gambit2026retailers F7; trendai2026japanattackbases F1]. Exposed Cairn panels held hundreds of secrets, 11% verified valid [norforge2026insidecairn F6].

Not found in any source: a post-incident review naming the control that stopped an agent-driven intrusion in progress.

## Testing the Cobalt Strike comparison

The comparison is already in print. RST Cloud: "The AI harnesses are following the same path, faster." [rstcloud2026aiharnesses, §4]. Straiker titled its Villager post around it, but compares mainly on architecture and precedent, without usage or market data to support the word "successor" [straiker2025villager F4]. GTIG notes in passing that actors have long abused testing platforms "such as Cobalt Strike or Metasploit" [gtig2026artexandfriends, §5]. Restating it adds nothing. Testing it might.

Where it holds, on corpus evidence:

- Built for testers, used by attackers, and forked beyond recall [rstcloud2026aiharnesses F5; asec2026artexcopycat F2].
- It lowers the skill needed to run an intrusion [unit422026redteamingtools F3], and PentAGI is designed for entry-level users (GTIG, quoted above).
- Its presence says nothing reliable about who is behind an intrusion [nextron2026beyondsignatures F3].

Where it breaks, on corpus evidence:

- **Nothing lands on the victim.** The framework runs on the attacker's side and what reaches the victim is ordinary activity [nextron2026beyondsignatures F1]. Detection has to come from behaviour and from the operator's infrastructure, not from an implant.
- **It takes decisions, and takes them badly as well as fast.** See the failure modes above.
- **Ease of launch has not meant ease of success.** See the outcomes table.

Not yet sourced: anything about Cobalt Strike itself (how long its spread took, how defenders learned to fingerprint team servers, what licensing and takedown action achieved). The corpus holds no Cobalt Strike history source, so the report cannot yet say which of those lessons carry over. Two or three sources are needed before that section is written.

## What the 13 November reporting adds

Four sources published on 13 November 2026 (batch 3, extracted 16 November): the FBI FLASH on ARTEX, Elastic Security Labs' source-code reading of five frameworks, Amazon Threat Intelligence's MadPot honeypot capture, and Cisco Talos's overview. 26 findings, 131 quotes matched word for word; adversarial check 8 upheld, 18 qualified, none refuted. The main failure was again overstatement and relayed claims stated as first-hand.

**Bottom line: the new sources change the defender story and the comparison table more than the actor picture.** They add one new vantage point (honeypots posing as LLM APIs), the first code-level evidence on how the frameworks are built to behave, and the first government advisory. They add little new about who is behind the intrusions.

1. **Government recognition, not new evidence.** The FBI FLASH puts ARTEX on an official footing, but nearly every claim is footnoted to the vendor reporting already in this corpus [fbi2026artexflash F1, F5]. Where it restates figures it drifts from the originals: it says the ConnectWise compromise "enabled access to" more than 2,250 tenants where Microsoft says ARTEX was used to attempt sign-ins [fbi2026artexflash F5; microsoft2026storm0940artex F2], generalises Microsoft's under-three-hours figure to ARTEX as a whole [fbi2026artexflash F2], and gives "over 1,600" exposed consoles against Censys's own 1,465 [fbi2026artexflash F4; censys2026artex F4]. Cite the FLASH for the fact of the advisory and its mitigations [fbi2026artexflash F7], and cite the original vendors for the numbers.
2. **The guardrails are not in the code.** Elastic read the source of ARTEX, CyberStrikeAI, Cairn, PentAGI and HexStrike: none enforces authorisation in code by default, three only tell the model it is authorised, and the only active default limits are government and education blocklists [elastic2026agenticframeworks F1]. Most ship with human approval off, and Cairn's dispatcher routes around a model's refusal by sidelining the refusing worker [elastic2026agenticframeworks F2]. This is the design evidence the comparison table needed for its "design and operator input" column, and it fits Check Point's and Acronis's finding that operators switch models when one refuses [checkpoint2026artexcybercrime F2; acronis2026bossai F3].
3. **A new way to see inside operations.** Amazon's MadPot sensors posed as LLM inference APIs, and the agents sent them their whole working context: task, prompts, tool history and findings [aws2026artexmadpot F1]. This joins exposed panels and open directories as a third operator-side leak (see "What defenders have that works"). The caveat matters: everything Amazon describes is the agents' own record, which Amazon says it cannot verify, and the ARTEX attribution is moderate confidence.
4. **New objectives, same outcome pattern.** Two campaigns not seen before: a self-funding theft of AI model credentials, in which stolen keys paid for the agents hunting more keys, aimed at LLM gateways and AI app builders [aws2026artexmadpot F3]; and a deepfake attack on two crypto exchanges' identity checks that the liveness vendor's server-side check rejected every time [aws2026artexmadpot F4]. The second belongs in the outcomes table: elaborate effort, at least four parallel agent sessions [aws2026artexmadpot F5], no recorded success. Amazon's own conclusion is that no technique was new and the agents won where basic hygiene was missing [aws2026artexmadpot F6], matching TrendAI and Acronis [trendai2026japanattackbases F7; acronis2026bossai F6].
5. **More frameworks, more operators, more exposure.** Talos names Hephaestus, a Telegram-controlled framework not elsewhere in the corpus, and counts more than 700 reachable PentAGI instances [talos2026artexandbeyond F2]. It adds Storm-3358 (Microsoft's name, targeting Southeast Asian finance) as an ARTEX user, a set not in the working clusters; the claim is relayed, so it sits with unclustered activity until a primary source is in [talos2026artexandbeyond F3]. It counts more than 2,500 ARTEX-associated C2 addresses carrying 16 other tools, but says co-location does not show ARTEX ran them [talos2026artexandbeyond F5].
6. **Detection advice gets concrete, and revocation is not instant.** Elastic's case: count sensitive actions per identity and join discovery, secret access and remote execution across sessions, because bursts of seconds fit inside a short window [elastic2026agenticframeworks F4]. It gives a hunt query, untested on real data [elastic2026agenticframeworks F5], and argues behaviour outlasts fingerprints [elastic2026agenticframeworks F6]. New to the corpus: revoking a credential may not stop the next request because of token lifetimes, so responders should confirm that the next request fails [elastic2026agenticframeworks F7]. When blocked, CyberStrikeAI is built to switch address and User-Agent, so a block needs a credential revocation beside it [elastic2026agenticframeworks F3]. Talos and the FBI both put fundamentals and fast containment first [talos2026artexandbeyond F6; fbi2026artexflash F7].

**Exposure counts now disagree.** For ARTEX the corpus holds 834 (RST Cloud, 2 November), 1,465 (Censys, 3 to 4 November), "over 1,600" (FBI, relaying Censys) and 2,500+ C2 addresses (Talos, a different measure). For PentAGI it holds "more than 700 reachable" (Talos) [rstcloud2026aiharnesses F1; censys2026artex F4; fbi2026artexflash F4; talos2026artexandbeyond F2, F5]. TIA's own Censys run on 16 November (`artex/data/censys-2026-11-16`, not yet a cited source) gives 1,731 ARTEX hosts on the title fingerprint, 669 on port 8787 once the two templated netblocks are taken out, and 484 PentAGI hosts. The report should state the method behind each number and not average them.

## Suggested shape for report 1

1. Bottom line: one tool, several operators.
2. What ARTEX is (architecture, release, closure, forks).
3. The clusters (A–E plus unclustered), each with confidence and sources.
4. Why tool-based attribution fails, and what to cluster on instead.
5. Autonomy: what each vantage point can and can't show.
6. TIA's initial assessment and what would change it.
7. Defender takeaways (hunting operator infrastructure and LLM gateways; behaviour over brand).
