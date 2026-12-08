---
type: cti-source
source_kind: web-clipping
citekey: aws2026artexmadpot
short_name: "Amazon Threat Intelligence: ARTEX agents in MadPot (2026)"
title: "Amazon Threat Intelligence observes threat actors running cybercrime campaigns with ARTEX AI agents"
publisher: "Amazon Threat Intelligence (AWS Security Blog)"
authors: []
published: "2026-11-13"
report_type: "incident report"
period_covered: "3 October to 5 November 2026 (MadPot observation window)"
source: "https://aws.amazon.com/blogs/security/amazon-threat-intelligence-observes-threat-actors-running-cybercrime-campaigns-with-artex-ai-agents/"
clipped: "2026-11-16"
clipper_published: "2026-11-13"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["AI application platforms and LLM gateways", "cryptocurrency exchanges", "cloud workloads"]
regions: ["not stated (global sensor network; operators assessed as Chinese-nexus)"]
threat_actors: ["disparate Chinese-nexus threat groups using ARTEX (assessed with moderate confidence)"]
malware_tools: ["ARTEX (open-source agentic AI penetration testing framework)", "MadPot (Amazon decoy sensor network; defender tooling)"]
vulnerabilities: ["CVE-2025-3248 (Langflow)", "CVE-2026-28797 (RAGFlow)", "authentication bypass via the isCliRequest header in One API family systems", "LiteLLM default master key", "SSRF through URL-fetch features to cloud metadata services"]
protocols_technologies: ["LLM-compatible chat-completions interfaces", "LLM gateways and proxy platforms (One API, New API, Veloera, Sub2API, LiteLLM)", "AI application builders (Dify, FastGPT, Langflow, RAGFlow, Open WebUI, LobeChat, Ollama)", "persistent knowledge graph", "real-time deepfake video", "KYC liveness checks", "certificate transparency", "proxies"]
tags: ["clippings", "artex", "madpot", "honeypot", "detection", "agent-memory", "llm-api", "telemetry", "architecture", "multi-agent", "knowledge-graph", "planner-worker", "human-in-the-loop", "attribution", "credential-theft", "llm-gateway", "api-keys", "self-funding", "vulnerability-playbook", "campaign-1", "kyc", "deepfake", "liveness", "cryptocurrency", "fraud", "failure-modes", "campaign-2", "parallel-sessions", "multi-objective", "autonomy", "persistence", "defence", "hygiene", "exposure", "speed", "recommendations"]
key_findings: 6
quotes_verified: "25/25 quotes in this brief matched verbatim at the cited location (2026-11-16)"
status: draft
brief_created: 2026-11-16
---
# Agent brief: Amazon Threat Intelligence observes threat actors running cybercrime campaigns with ARTEX AI agents

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [aws2026artexmadpot, §N] or "aws2026artexmadpot.md, §N", and give the URL (https://aws.amazon.com/blogs/security/amazon-threat-intelligence-observes-threat-actors-running-cybercrime-campaigns-with-artex-ai-agents/) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** Amazon Threat Intelligence (AWS Security Blog) · **Author:** not stated · **Published:** 2026-11-13 · **Clipped:** 2026-11-16 · **Type:** incident report · **URL:** https://aws.amazon.com/blogs/security/amazon-threat-intelligence-observes-threat-actors-running-cybercrime-campaigns-with-artex-ai-agents/

## One-line takeaway

Amazon says decoy LLM inference APIs captured ARTEX agents' own campaign records, showing two financially motivated operations (AI credential theft and exchange KYC bypass) run by multi-agent sessions, using no new techniques but at greater speed and persistence.

## Summary

Amazon Threat Intelligence reports that between 3 October and 5 November 2026 its MadPot decoy sensors, configured to look like popular LLM inference APIs, received requests from ARTEX agents that carried the agents' own operating memory: system prompts, tool histories, knowledge-graph state and findings. Amazon assesses with moderate confidence that the actors used ARTEX and were disparate Chinese-nexus groups. Two campaigns stand out. The first was a large-scale theft of AI model credentials, in which stolen keys paid for the inference that powered further key hunting, aimed at LLM gateways and AI application builders. The second tried to defeat identity verification at two cryptocurrency exchanges with real-time deepfakes; the vendor's server-side verdict rejected every recorded attempt. Work was split across planner, worker, verification and compression agents sharing a knowledge graph, with at least four parallel sessions in one campaign. Amazon did not observe the activity itself, cannot verify the outcomes the agents reported, and could not confirm activity against other organisations. It concludes that no technique was new and that basic hygiene remains the best defence.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. MadPot decoys posing as LLM inference APIs received ARTEX agents' requests, which carried the agents' own records of their campaigns.

- **Evidence status:** Partially supported · **Sections:** §2, §4 · **Section:** ARTEX campaigns intro; How MadPot saw inside these campaigns
- **Detail:** Agent frameworks send their full context to the LLM backend, so each captured request can hold a campaign's task context, system prompts, tool histories, knowledge-graph state and findings. Amazon observed this from 3 October to 5 November 2026 without monitoring the target systems themselves.
- **Source's confidence language:** not stated
- **Supporting:**
  - "The ARTEX agents sent these requests to MadPot sensors configured to present as popular large language model (LLM) inference APIs, and the requests carried the agents’ own records of their campaigns." (§2) — how the honeypots captured operating memory
  - "Because agentic frameworks retain the history of past conversations, individual requests often contain the full operational history of a campaign." (§4) — why single requests exposed whole campaigns
- **Contradicting / qualifying:**
  - "Amazon Threat Intelligence did not observe that activity as it happened and cannot verify the outcomes the agents reported, but the records show what the actors were pursuing." (§4) — evidence is agent self-description, not observed activity
  - "Because activity against other organizations could not be confirmed, this post shares the findings and indicators of compromise (IOCs) so that organizations that run the affected technologies can review their own environments." (§2) — harm to other organisations not confirmed
- **Tags:** artex, madpot, honeypot, detection, agent-memory, llm-api, telemetry

### F2. ARTEX operations divided work among planner, worker, verification and compression agents sharing a persistent knowledge graph, under standing human instruction prompts.

- **Evidence status:** Supported · **Sections:** §3, §4 · **Section:** Attribution and instructions; How MadPot saw inside these campaigns
- **Detail:** Operators set mission objectives, targeting rules and constraints (such as red lines and proxy use), and the agents handled the work within them. Amazon attributes the use of ARTEX, and a Chinese-nexus origin of disparate groups, with moderate confidence.
- **Source's confidence language:** "moderate confidence" for both ARTEX use and Chinese-nexus attribution
- **Supporting:**
  - "Most of the activity used ARTEX to divide work among planner, worker, verification, and compression agents sharing a persistent knowledge graph." (§4) — multi-agent role split on shared memory
  - "The knowledge graph acts as the operation’s shared memory: every agent reads from it, and writes its results back, so each agent picks up where the others left off." (§4) — how agents coordinate through the graph
  - "Threat actors instructed ARTEX agents through standing instruction prompts that set the mission objectives, targeting rules, and operational constraints. Within those instructions, the agents handled the work themselves." (§3) — human sets intent, agents execute
- **Contradicting / qualifying:**
  - "Amazon Threat Intelligence assesses with moderate confidence that ARTEX was used for these campaigns due to prompt references to ARTEX tooling and other technical artifacts referencing ARTEX." (§3) — framework attribution is moderate confidence only
- **Tags:** artex, architecture, multi-agent, knowledge-graph, planner-worker, human-in-the-loop, attribution

### F3. Campaign 1 was a self-funding theft of AI model credentials: stolen keys powered the agents that hunted for more keys, aimed at LLM gateways and AI application builders.

- **Evidence status:** Partially supported · **Sections:** §5 · **Section:** Campaign 1: Stealing AI credentials at industrial scale
- **Detail:** Agents fingerprinted exposed products, applied a codified vulnerability playbook, validated keys into a managed pool and graded each credential L1 to L3. Amazon says the actors' purpose was most likely to use models someone else paid for.
- **Source's confidence language:** "most likely" for the motive; not stated otherwise
- **Supporting:**
  - "The agents’ records show stolen keys being fed into the framework’s own model gateway, where they powered the agents searching for more keys." (§5) — the self-funding key loop
  - "The agents focused on applications that aggregate provider keys, because one weak management interface can expose many downstream accounts." (§5) — why gateways and proxies were targeted
  - "graded every credential: L1 for a lead, L2 for a confirmed working API call, and L3 for quantified impact, such as readable data or spendable balance." (§5) — credential grading scheme used by agents
- **Contradicting / qualifying:**
  - "In this campaign, threat actors used AI agents to steal API keys and other credentials that grant access to AI models, most likely so they could use those models while someone else paid for them." (§5) — motive is inferred, not stated by the agents
- **Tags:** artex, credential-theft, llm-gateway, api-keys, self-funding, vulnerability-playbook, campaign-1

### F4. In Campaign 2 the agents built deepfake and forged-document tooling against two cryptocurrency exchanges' KYC checks, but the liveness vendor's server-side verdict rejected every recorded attempt.

- **Evidence status:** Partially supported · **Sections:** §6 · **Section:** Campaign 2: Defeating identity verification with deepfakes
- **Detail:** Agents reverse-engineered one vendor's liveness protocol and reached 11.5 frames per second on a consumer GPU, then crafted camera-like document metadata. Amazon's text reports no recorded KYC success for the liveness check.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Their best recorded attempt completed the full movement sequence with the face positioned within 7 pixels of the target." (§6) — how close the liveness spoof came
  - "By splitting the model and avoiding unnecessary memory copies on the GPU, it reached 11.5 frames per second, close to what a live video check expects." (§6) — real-time deepfake pipeline on one consumer GPU
- **Contradicting / qualifying:**
  - "Even so, the vendor’s server-side verdict rejected the deepfake in every attempt the agents recorded." (§6) — server-side check still defeated every recorded attempt
  - "Amazon Threat Intelligence did not observe that activity as it happened and cannot verify the outcomes the agents reported, but the records show what the actors were pursuing." (§4) — outcomes are the agents' own account
- **Tags:** artex, kyc, deepfake, liveness, cryptocurrency, fraud, failure-modes, campaign-2

### F5. ARTEX ran several parallel workstreams toward one goal, with sessions sharing findings and handing off tasks, which Amazon reads as a shift to sustained, multi-objective operations with minimal human intervention.

- **Evidence status:** Partially supported · **Sections:** §2, §3, §6 · **Section:** Campaign 2; ARTEX campaigns intro
- **Detail:** In the KYC campaign at least four sessions ran at once on cash-out, balance clearing, the deepfake pipeline and the bypass. Amazon's wider claim rests on aggregate agent records, not on observed outcomes.
- **Source's confidence language:** not stated
- **Supporting:**
  - "At least four agent sessions ran at once: one searched for ways to cash out, one worked on clearing account balances, one set up the deepfake video pipeline, and one carried out the verification bypass." (§6) — concrete parallel sessions in one campaign
  - "They shared findings and handed off tasks through cross-session tools." (§6) — coordination between sessions
  - "In aggregate, the agent records show that agentic frameworks have progressed from experimental use to sustained, multi-objective offensive operations that run with minimal human intervention." (§2) — Amazon's overall characterisation
- **Contradicting / qualifying:**
  - "Threat actors instructed ARTEX agents through standing instruction prompts that set the mission objectives, targeting rules, and operational constraints. Within those instructions, the agents handled the work themselves." (§3) — humans still set objectives and constraints
- **Tags:** artex, parallel-sessions, multi-objective, autonomy, human-in-the-loop, persistence

### F6. Amazon found no new techniques: AI agents add speed and persistence, and they succeeded where basic hygiene was missing.

- **Evidence status:** Partially supported · **Sections:** §7 · **Section:** What this means for defenders
- **Detail:** Failures it lists include default or hardcoded credentials, keys in code and public artifacts, unauthenticated interfaces and inference endpoints, and unpatched software. It advises treating AI applications, gateways and inference endpoints like other production systems and watching for unusual AI spend.
- **Source's confidence language:** not stated
- **Supporting:**
  - "None of the techniques in these campaigns were new. What AI agents change is the speed and persistence of the attacker." (§7) — core defender conclusion
  - "The agents succeeded where basic security hygiene was missing, including default or hardcoded credentials, keys left in code and public artifacts, unauthenticated interfaces and inference endpoints, and unpatched software." (§7) — weaknesses the agents exploited
- **Contradicting / qualifying:**
  - "Amazon Threat Intelligence did not observe that activity as it happened and cannot verify the outcomes the agents reported, but the records show what the actors were pursuing." (§4) — reported successes cannot be independently verified
- **Tags:** artex, defence, hygiene, exposure, speed, persistence, recommendations

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Observation window | 3 October to 5 November 2026 | §2 | "From Oct. 3 to Nov. 5, 2026, Amazon’s MadPot, a globally distributed network of decoy threat sensors, captured requests from AI agents" |
| Parallel agent sessions in KYC campaign | at least four | §6 | "At least four agent sessions ran at once: one searched for ways to cash out, one worked on clearing account balances, one set up the deepfake video pipeline, and one carried out the verification bypass." |
| Best liveness spoof accuracy | within 7 pixels of target | §6 | "Their best recorded attempt completed the full movement sequence with the face positioned within 7 pixels of the target." |
| Deepfake pipeline frame rate | 11.5 frames per second | §6 | "By splitting the model and avoiding unnecessary memory copies on the GPU, it reached 11.5 frames per second, close to what a live video check expects." |
| Exposure age treated as low-value | more than 30 days | §5 | "Keys exposed publicly for more than 30 days were treated as low-value inventory." |

## Entities and where they appear

- **Threat actors:** disparate Chinese-nexus threat groups using ARTEX (assessed with moderate confidence) — §3
- **Malware and tools:** ARTEX (open-source agentic AI penetration testing framework) — §2, §3, §4, §6; MadPot (Amazon decoy sensor network; defender tooling) — §2, §4
- **Vulnerabilities:** CVE-2025-3248 (Langflow) — §5; CVE-2026-28797 (RAGFlow) — §5; authentication bypass via the isCliRequest header in One API family systems — §5; LiteLLM default master key — §5; SSRF through URL-fetch features to cloud metadata services — §5
- **Protocols and technologies:** LLM-compatible chat-completions interfaces, LLM gateways and proxy platforms (One API, New API, Veloera, Sub2API, LiteLLM), AI application builders (Dify, FastGPT, Langflow, RAGFlow, Open WebUI, LobeChat, Ollama), persistent knowledge graph, real-time deepfake video, KYC liveness checks, certificate transparency, proxies
- **Sectors:** AI application platforms and LLM gateways, cryptocurrency exchanges, cloud workloads
- **Regions:** not stated (global sensor network; operators assessed as Chinese-nexus)

## Section map

| Section | Heading |
|---|---|
| 2 | Amazon Threat Intelligence observes threat actors running cybercrime campaigns with ARTEX AI agents |
| 3 | Attribution and instructions |
| 4 | How MadPot saw inside these campaigns |
| 5 | Campaign 1: Stealing AI credentials at industrial scale |
| 6 | Campaign 2: Defeating identity verification with deepfakes |
| 7 | What this means for defenders |
| 8 | Indicators of Compromise (IOCs) |

## Limitations stated by the source

- "Amazon Threat Intelligence did not observe that activity as it happened and cannot verify the outcomes the agents reported, but the records show what the actors were pursuing." (§4)
- "Because activity against other organizations could not be confirmed, this post shares the findings and indicators of compromise (IOCs) so that organizations that run the affected technologies can review their own environments." (§2)
- "Amazon Threat Intelligence assesses with moderate confidence that ARTEX was used for these campaigns due to prompt references to ARTEX tooling and other technical artifacts referencing ARTEX." (§3)
- "This post describes how these campaigns operated based on the agents’ own descriptions of the campaigns." (§2)

## Quotes worth keeping

- "In aggregate, the agent records show that agentic frameworks have progressed from experimental use to sustained, multi-objective offensive operations that run with minimal human intervention." (§2)
- "Given the speed and persistence of the attackers, organizations should assume exposed secrets and misconfigurations will be found quickly and remediate accordingly." (§7)
- "The agents’ records described reconnaissance, vulnerability testing, credential theft, cloud-privilege expansion, and cryptocurrency fraud attempts across hundreds of targets spanning AI application platforms and other workloads." (§4)

## Analyst notes (Claude's judgement, not the source's)

My judgement: this is first-party vendor telemetry from a novel vantage point (agents leaking their own context to decoy LLM endpoints), so it is strong on what actors intended and how ARTEX is organised, and weak on outcomes, which Amazon cannot verify. Attribution to ARTEX and to Chinese-nexus groups is moderate confidence, and the post gives no victim counts or confirmed losses. The 'no new techniques' conclusion is Amazon's reading of agent records. The post lists 11 IPv4 IOCs across the two campaigns (table not quoted as evidence). No ATT&CK IDs are printed, so attack_techniques is empty.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1 | AWS Security Blog -->

## AWS Security Blog

<!-- section: 2 | Amazon Threat Intelligence observes threat actors running cybercrime campaigns with ARTEX … -->

# Amazon Threat Intelligence observes threat actors running cybercrime campaigns with ARTEX AI agents

From Oct. 3 to Nov. 5, 2026, Amazon’s MadPot, a globally distributed network of decoy threat sensors, captured requests from AI agents that included operating memory from offensive campaigns that threat actors ran on ARTEX, an open-source agentic AI penetration testing framework. The ARTEX agents sent these requests to MadPot sensors configured to present as popular large language model (LLM) inference APIs, and the requests carried the agents’ own records of their campaigns.

Amazon Threat Intelligence assessed threat activity referencing potentially affected AWS customers and notified them as appropriate. Because activity against other organizations could not be confirmed, this post shares the findings and indicators of compromise (IOCs) so that organizations that run the affected technologies can review their own environments.

The most prominent ARTEX campaign was a large-scale theft of credentials to access AI models, organized as a self-sustaining operation in which stolen keys paid for the LLM inference powering further credential hunting. Another campaign targeted cryptocurrency exchanges for know-your-customer (KYC) verification bypass using real-time deepfake injection. In aggregate, the agent records show that agentic frameworks have progressed from experimental use to sustained, multi-objective offensive operations that run with minimal human intervention. This post describes how these campaigns operated based on the agents’ own descriptions of the campaigns.

<!-- section: 3 | Attribution and instructions -->

## Attribution and instructions

Amazon Threat Intelligence assesses with moderate confidence that ARTEX was used for these campaigns due to prompt references to ARTEX tooling and other technical artifacts referencing ARTEX. Threat actors instructed ARTEX agents through standing instruction prompts that set the mission objectives, targeting rules, and operational constraints. Within those instructions, the agents handled the work themselves. In one credential theft campaign, operators told the agents to work through a fixed sequence of countries, prioritize enterprise production sites over personal projects, and grade every stolen credential by whether it worked and what it could reach. Agents were directed to treat credentials exposed publicly for more than 30 days as low-value inventory.

Amazon Threat Intelligence also assess with moderate confidence these are disparate Chinese-nexus threat groups due to use of simplified Chinese language in prompts, China time-zone configurations, targeting consistent with Chinese interests, and tooling predominantly used by Chinese-nexus threats. Sample instructions included setting red lines, such as excluding mainland China targets and government domains, and required all outbound traffic to go through proxies.

<!-- section: 4 | How MadPot saw inside these campaigns -->

## How MadPot saw inside these campaigns

MadPot presents controlled services to potential attackers and records how they discover, test, and attempt to compromise or abuse them. MadPot telemetry allows Amazon Threat Intelligence to observe attacker behavior without exposing customer workloads. In this case, the MadPot sensors presented popular LLM-compatible chat-completions interfaces on various ports. Agentic frameworks sent prompts to these interfaces as part of their offensive workflows, treating them as LLM inference backends.

The resulting telemetry contained the persistent task context, system prompts, tool histories, knowledge-graph state, and reported findings that these frameworks ordinarily send to an LLM to make operational decisions. Because agentic frameworks retain the history of past conversations, individual requests often contain the full operational history of a campaign. That history described activity that occurred before and between the captured requests, on systems MadPot does not monitor. Amazon Threat Intelligence did not observe that activity as it happened and cannot verify the outcomes the agents reported, but the records show what the actors were pursuing.

Most of the activity used ARTEX to divide work among planner, worker, verification, and compression agents sharing a persistent knowledge graph. The knowledge graph acts as the operation’s shared memory: every agent reads from it, and writes its results back, so each agent picks up where the others left off. The agents’ records described reconnaissance, vulnerability testing, credential theft, cloud-privilege expansion, and cryptocurrency fraud attempts across hundreds of targets spanning AI application platforms and other workloads. These records show how threat actors are organizing persistent, financially motivated offensive operations using agentic AI frameworks.

<!-- section: 5 | Campaign 1: Stealing AI credentials at industrial scale -->

### Campaign 1: Stealing AI credentials at industrial scale

In this campaign, threat actors used AI agents to steal API keys and other credentials that grant access to AI models, most likely so they could use those models while someone else paid for them. The agents’ records show stolen keys being fed into the framework’s own model gateway, where they powered the agents searching for more keys. Beyond AI model access keys, cloud credentials were treated as a doorway to more access. Agents validated identities through each provider’s token and identity services, enumerated storage, assessed permission scope, and went after managed AI model services, secrets and parameter stores, and application identities. They prioritized access to premium frontier models over general cloud permissions.

Agents recorded use of different AI gateways, keys, and models, but they all used a shared method: find internet-exposed AI applications, extract the upstream provider keys they hold, validate those keys, and store them in a managed pool. The agents focused on applications that aggregate provider keys, because one weak management interface can expose many downstream accounts. Targets included LLM gateways and proxy platforms such as One API, New API, Veloera, Sub2API, and LiteLLM, and AI application builders such as Dify, FastGPT, Langflow, RAGFlow, Open WebUI, LobeChat, and Ollama. A codified vulnerability playbook mapped each fingerprinted product to its known attack chain, including uninitialized installs that could be claimed, anonymous management and provider-configuration endpoints, default administrator credentials, such as the LiteLLM default master key, CVE-2025-3248 (Langflow), CVE-2026-28797 (RAGFlow), an authentication bypass via the isCliRequest header in One API family systems, SSRF through URL-fetch features to cloud metadata services, and secrets left in client-side JavaScript, source maps, debug routes, and environment files.

To find those keys, discovery drew on internet scanning services, certificate transparency, and public code and artifact sources: GitHub repositories and event archives (targeting secrets that fell outside automated revocation), npm and PyPI tarballs, container image layers, notebooks, model-hosting spaces, paste sites, and Telegram channels. One parallel operation worked through a fixed country sequence, prioritizing enterprise production sites, and graded every credential: L1 for a lead, L2 for a confirmed working API call, and L3 for quantified impact, such as readable data or spendable balance. Keys exposed publicly for more than 30 days were treated as low-value inventory.

<!-- section: 6 | Campaign 2: Defeating identity verification with deepfakes -->

### Campaign 2: Defeating identity verification with deepfakes

In this campaign, threat actors used AI agents to defeat the identity verification (KYC) checks at two cryptocurrency exchanges with deepfakes. The agents’ records show generating real-time deepfake video to pass live selfie checks and forged ID document photos to pass document checks.

The records describe a methodical approach to the liveness check, which is a security method that confirms a person interacting with a digital system is a real, living human being physically present at the time of capture. The agents reverse-engineered one vendor’s liveness protocol in detail, documenting the face-detection event stream it sends, how it tracks face position during the check, and the coordinate system it uses to tell the user where to move. Their best recorded attempt completed the full movement sequence with the face positioned within 7 pixels of the target. Even so, the vendor’s server-side verdict rejected the deepfake in every attempt the agents recorded. In parallel, a separate session built a real-time deepfake video pipeline on a single consumer-grade GPU using an open-source face animation model. By splitting the model and avoiding unnecessary memory copies on the GPU, it reached 11.5 frames per second, close to what a live video check expects.

The agents worked on the ID document as well. Verification vendors look for signs that a document photo was edited or is a picture of a screen rather than a camera capture. To get past those checks, the agents recorded building synthetic camera metadata whose image dimensions matched the real values inside the JPEG file, and preserving the original camera compression tables that re-saving an edited image would normally replace. The result is an altered image that looks, at the file level, like an untouched camera photo.

This campaign also shows how ARTEX runs several workstreams toward one goal. At least four agent sessions ran at once: one searched for ways to cash out, one worked on clearing account balances, one set up the deepfake video pipeline, and one carried out the verification bypass. They shared findings and handed off tasks through cross-session tools.

<!-- section: 7 | What this means for defenders -->

## What this means for defenders

None of the techniques in these campaigns were new. What AI agents change is the speed and persistence of the attacker. The agents succeeded where basic security hygiene was missing, including default or hardcoded credentials, keys left in code and public artifacts, unauthenticated interfaces and inference endpoints, and unpatched software. Getting those fundamentals right remains the most effective defense.

Given the speed and persistence of the attackers, organizations should assume exposed secrets and misconfigurations will be found quickly and remediate accordingly. They should bring AI applications, model gateways, and inference endpoints under the same controls as other production systems, and they should watch for misuse of AI services through unexpected spend or unusual usage.

<!-- section: 8 | Indicators of Compromise (IOCs) -->

## Indicators of Compromise (IOCs)

| IOC Value | IOC Type | First Seen | Last Seen | Annotation | 
| 104.28.225\[.\]223 | IPv4 | 2026-10-17 | 2026-10-19 | Campaign 1 | 
| 31.22.91\[.\]156 | IPv4 | 2026-10-14 | 2026-10-19 | Campaign 1 | 
| 150.136.38\[.\]110 | IPv4 | 2026-10-31 | 2026-10-31 | Campaign 1 | 
| 128.242.115\[.\]131 | IPv4 | 2026-10-31 | 2026-10-31 | Campaign 1 | 
| 216.176.239\[.\]231 | IPv4 | 2026-11-02 | 2026-11-02 | Campaign 1 | 
| 212.107.28\[.\]51 | IPv4 | 2026-10-14 | 2026-10-14 | Campaign 2 | 
| 103.142.140\[.\]158 | IPv4 | 2026-10-17 | 2026-10-17 | Campaign 2 | 
| 104.28.251\[.\]98 | IPv4 | 2026-10-18 | 2026-10-18 | Campaign 2 | 
| 104.28.251\[.\]99 | IPv4 | 2026-10-18 | 2026-10-18 | Campaign 2 | 
| 104.28.219\[.\]97 | IPv4 | 2026-10-18 | 2026-10-18 | Campaign 2 | 
| 125.103.213\[.\]41 | IPv4 | 2026-10-18 | 2026-10-19 | Campaign 2 | 

If you have questions, start a new thread on AWS re:Post or reach out to AWS Support.