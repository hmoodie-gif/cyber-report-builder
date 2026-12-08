# Report framework: Rise of AI attack frameworks (ARTEX, Cairn, CyberStrikeAI and others)

**DRAFT 3.** Outline set by the author on 16 November 2026: the four sections below and what each covers. The evidence lists, the list of frameworks and the candidate themes are a first mapping from the 36 extracted sources, for the author to build on. No evidence was changed.

**The report in one sentence:** <author, 16 November 2026, wording to tighten> ARTEX is the best known of a growing set of open-source AI attack frameworks, and the same few themes let defenders deal with all of them.

---

## Goals

1. Show how many AI attack frameworks are in real use, and which.
2. Compare them at a high level: what each brings in capability.
3. Show how many are visible on the internet and how they are hosted.
4. Say what this means for defenders, in operational terms and as themes.

## Reader and the decision they face

- **Reader:** <to confirm> TIA website readers: security leads and threat intelligence analysts who have seen ARTEX, Cairn or CyberStrikeAI named in vendor reports.
- **Decision:** <to write>
- **What stops them today:** <to confirm> each vendor report covers one framework or one campaign, and none sets the frameworks side by side.

## Report shape

One section per part of the outline, then the cards that back it. Use the checked wording (suggested wording) for any qualified finding.

### 1. How many are in the wild
<!-- key: wild -->

- **Covers:** which frameworks have been reported in real intrusions, by whom and since when, and which are named but not shown in use.
  - Reported in real intrusions, with detail: ARTEX, Cairn, Hermes Agent, CyberStrikeAI, Strix
  - Reported in use, with little detail: PentAGI, HexStrike AI, HalberdStrike (built on PentestGPT)
  - Named but not shown in an intrusion: Villager, and the other tools in Unit 42's comparison (source card unit422026redteamingtools)
  - General agents used as the attack tool (Claude Code, Codex, OpenClaw): out of scope (author, 16 November 2026)
- **Claim:** <to write>
- **Evidence:** FW-CAIRN, FW-HERMES, FW-CYBERSTRIKEAI, FW-STRIX, FW-PENTAGI, FW-VILLAGER, FW-MIXED, AS-1, gtig2026artexandfriends F1, gtig2026artexandfriends F4, unit422026redteamingtools F1, jpcert2026at260030 F1, gambit2026retailers F2, norforge2026insidecairn F2, trendai2026japanattackbases F2, unit422026hermesdeepseek F1, acronis2026bossai F1, straiker2025villager F5, CL-A, CL-B, CL-C, CL-D, CL-E
- **Reader takeaway:** <to write>

### 2. Comparison table: what each framework brings
<!-- key: compare -->

- **Covers:** one table across every framework in the corpus, kept high level: what each brings in capability.
  - Rows: ARTEX, Cairn, CyberStrikeAI, PentAGI: only the frameworks the Censys queries can count (author, 16 November 2026)
  - Columns: design; what the operator has to supply (author, 16 November 2026)
- **Claim:** <to write>
- **Evidence:** FW-CAIRN, FW-HERMES, FW-CYBERSTRIKEAI, FW-STRIX, FW-PENTAGI, FW-VILLAGER, FW-MIXED, censys2026artex F1, gtig2026artexandfriends F2, nextron2026beyondsignatures F2, ahnlab2026artexevolution F4, asec2026artexautonomouspentest F4, norforge2026insidecairn F1, unit422026hermesdeepseek F1, acronis2026bossai F2, trendai2026japanattackbases F2, gambit2026retailers F2, straiker2025villager F2, straiker2025villager F3, unit422026redteamingtools F2, unit422026redteamingtools F3, rstcloud2026aiharnesses F4
- **Gaps:** filled from each project's own repo and labelled "per the project's documentation", not as observed attacker use (author, 16 November 2026). So far: CyberStrikeAI's design and operator input, from its README.
- **Reader takeaway:** <to write>

### 3. How many we see on the internet, and how they are hosted
<!-- key: hosting -->

- **Covers:** how many consoles each framework exposes to the internet, where they are hosted, what else runs on the same hosts, and why the counts differ.
  - ARTEX: 394 to 1,608 live consoles depending on vendor, method and date (AS-2)
  - Cairn 56, ARTEX 834, PentAGI 459 on 2 November 2026 (rstcloud2026aiharnesses F1)
  - CyberStrikeAI 1,323 and ARTEX 609 as of October 2026 (unit422026redteamingtools F2)
  - More than 20 exposed Cairn panels judged likely malicious (norforge2026insidecairn F2)
- **Claim:** <to write>
- **Evidence:** AS-2, rstcloud2026aiharnesses F1, rstcloud2026aiharnesses F2, rstcloud2026aiharnesses F7, censys2026artex F4, censys2026artex F5, censys2026artex F6, checkpoint2026artexcybercrime F1, asec2026artexautonomouspentest F1, asec2026artexautonomouspentest F6, ahnlab2026artexevolution F2, ahnlab2026artexevolution F3, unit422026redteamingtools F2, norforge2026insidecairn F2, norforge2026insidecairn F6, norforge2026cairnsubversion F1, unit422026artextimely F6
- **Gaps:** what the corpus cannot say yet.
  - No exposure count for Hermes Agent, Strix, HexStrike AI or Villager
  - Counts come from different fingerprints and dates, so they are not comparable without a note on method
  - Hosting country is not operator location
  - The model gateways and relays operators use are only touched on; Team Cymru's relay research (C136) is not extracted
- **Reader takeaway:** <to write>

### 4. What this means: operations and themes
<!-- key: meaning -->

- **Covers:** what the three sections above mean for a defender's operations, drawn out as themes.
  - Candidate themes from the evidence, for the author to choose and word:
  - The cost of attempting an intrusion has dropped (AS-6)
  - Results follow the target's basic controls, not the agent's skill (AS-6, AS-7)
  - The activity is fast and loud, so it can be detected on tempo and sequence (AS-7)
  - Operators mix frameworks, so a name is neither a detection nor an attribution (FW-MIXED, AS-2)
  - A human still chooses the targets or supplies the access (AS-3)
  - The operator's own tooling is exposed, leaks and can be turned (AS-7)
  - The Cobalt Strike comparison, and where it stops (AS-8)
- **Claim:** <to write>
- **Evidence:** AS-6, AS-7, AS-8, AS-2, AS-3, FW-MIXED, trendai2026japanattackbases F7, acronis2026bossai F6, jpcert2026at260030 F5, unit422026redteamingtools F5, unit422026redteamingtools F6, tracebit2026contextbombs F2, gtig2026artexandfriends F7, nextron2026beyondsignatures F3, nextron2026beyondsignatures F5, roth2026tippingpoint F5
- **Ask:** <to write: what a defender should do first>

## What the evidence does and doesn't show

- 120 of 224 findings were qualified by a single-pass check; none was refuted. See L-1.
- ATT&CK IDs are not validated, so the report carries none. See L-2.
- Scope is 36 sources; 181 candidates are untriaged. See L-3.
- Much of the evidence comes from attackers' exposed servers, which shows what was tried and recorded, not always what succeeded.

## Where TIA fits

<to confirm>

## Title options

1. Rise of AI attack frameworks
2. <option>

## Open decisions

1. The report in one sentence, and the claim for each section (author).
2. Decided 16 November 2026 (author): general agents used as the attack tool are left out of the report.
3. Decided 16 November 2026 (author) for the comparison table: fill gaps from project repos, labelled; C141, C133 and C135 are not extracted for it. Still open for hosting: whether to extract C136 (Team Cymru, relays).
4. Whether the Cobalt Strike comparison stays as a theme in section 4. The corpus has no Cobalt Strike history source (author).
