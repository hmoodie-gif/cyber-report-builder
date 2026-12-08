<!-- The framework as edited in the live builder, saved 16 November 2026 before it was replaced by DRAFT 3 (framework.md). Last edited in the page 9 November 2026. Not used by the build. -->

# Report framework: ARTEX grouping assessment

**The report in one sentence:** ARTEX is one open-source tool used by at least five unrelated sets of operators, so its presence in an intrusion says how the attack was run, not who ran it.

 Jira [RES-26](RES-26).

---

## Goals

1. Show readers that tool-based attribution fails for ARTEX, and what to cluster on instead.
2. Group the public reporting into activity clusters, each with its sources and a stated confidence.
3. Give a fair account of how autonomous the tool really is, by vantage point.

## Why this report

- **Why this topic, now:** ARTEX went from open source to real intrusions within weeks (September to November 2026), and vendor reports are being read as if they describe one actor.
- **Why this approach:** 26 sources have been extracted and every finding adversarially checked, so the grouping can rest on quoted evidence with stated qualifications.
- **What we learned from earlier reports:** state conflicts and unknowns plainly (victim counts, dates, host roles) instead of picking a side.

## Reader and the decision they face

- **Reader:** TIA website readers: threat intelligence analysts and security leads who have seen ARTEX named in vendor reports.
- **Decision:** whether to track ARTEX as an actor or as a capability, and what to hunt for.
- **What stops them today:** reports use different names, counts and confidence levels, and none sets the others side by side.

## Report shape

One section per claim, then the cards that back it. Use the checked wording (suggested wording) for any qualified finding.

### 1. One tool, several operators
<!-- key: 1 -->

- **Claim:** the public record supports at least five distinct sets of operators using ARTEX, and no source links any two of them through shared infrastructure.
- **Evidence:** AS-1, CL-A, CL-B, CL-C, CL-D, CL-E
- **Reader takeaway:** do not treat ARTEX as an actor name.

### 2. What ARTEX is
<!-- key: 2 -->

- **Claim:** ARTEX is an open-source Planner and Worker agent framework released in July 2026, closed on 8 October 2026 and since forked and rebranded.
- **Evidence:** censys2026artex F1, censys2026artex F4, CF-4
- **Reader takeaway:** exposed consoles and forks make console counts unreliable as an actor count.

### 3. The clusters
<!-- key: 3 -->

- **Claim:** the activity splits into TAG-217 (Korean finance), Storm-0940 (ConnectWise supply chain), VAPOR PANDA (espionage), opportunistic cybercrime and a Japanese victim set, plus unclustered activity.
- **Evidence:** CL-A, CL-B, CL-C, CL-D, CL-E, CL-U, CF-1, CF-3
- **Reader takeaway:** each cluster has its own aims, infrastructure and confidence.

### 4. Why tool-based attribution fails
<!-- key: 4 -->

- **Claim:** scale, forks, swappable behaviour and mixed harnesses mean tool presence cannot cluster activity; infrastructure, victimology, aims, follow-on malware and opsec habits can.
- **Evidence:** AS-2, nextron2026beyondsignatures F1
- **Reader takeaway:** cluster on operator behaviour, not the brand of tool.

### 5. How autonomous it really is
<!-- key: 5 -->

- **Claim:** autonomy evidence depends on vantage point; real autonomy exists, but the most consequential intrusions still show human direction.
- **Evidence:** AS-3, asec2026artexautonomouspentest F4, checkpoint2026artexcybercrime F3, crowdstrike2026vaporpanda F3, gtig2026artexandfriends F1
- **Reader takeaway:** the speed gain is clearer than any gain in capability.

### 6. TIA's assessment and what would change it
<!-- key: 6 -->

- **Claim:** TIA's initial assessment, with moderate confidence, is "one open-source tool, several unrelated operators", and shared infrastructure between clusters would change it.
- **Evidence:** AS-1, CF-1, CF-2, CF-5
- **Reader takeaway:** the assessment is open to revision, and the conflicts are named.

### 7. Defender takeaways
<!-- key: 7 -->

- **Ask:** hunt operator infrastructure and LLM gateways, and track behaviour over brand.

## What the evidence does and doesn't show

- 96 of 158 findings were qualified by a single-pass check; none was refuted. See L-1.
- ATT&CK IDs are not validated. See L-2.
- 96 candidate sources are untriaged and Korean primary figures are missing. See L-3.

## Where TIA fits

<to confirm: whether the digital twin or runbooks work connects to this report>

## Title options

1. <option>
2. <option>

## Open decisions

1. Victim counts for the Korean campaign: publish a range attributed to its sources, or wait for a primary figure (Heath).
2. Treat the Storm-0940 and UNC7228 overlap as GTIG's claim, not settled fact (Heath).
3. Which of the untriaged candidates to extract before drafting (Heath).
