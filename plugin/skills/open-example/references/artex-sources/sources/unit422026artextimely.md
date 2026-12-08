---
type: cti-source
source_kind: web-clipping
citekey: unit422026artextimely
short_name: "Unit 42 timely threat intel: ARTEX activity (2026)"
title: "2026-10-30 activity using ARTEX agentic AI (Unit 42 Timely Threat Intel): ARTEX Agentic AI Framework Used to Abuse Exposed APIs and Probe Identity Providers"
publisher: "Palo Alto Networks Unit 42"
authors: ["Ben Magee", "Will Cates"]
published: "2026-10-30"
report_type: "incident report"
period_covered: "24 September 2026 to 27 October 2026 (activity described as ongoing)"
source: "https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-10-30-activity-using-ARTEX-agentic-AI.txt"
clipped: "2026-11-06"
clipper_published: "2026-10-30"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["not stated (victims described as multiple targets / different organizations; production web application, development API and consumer identity services named as targets)"]
regions: ["not stated"]
threat_actors: []
malware_tools: ["ARTEX", "Sub2API (Subscription to API Conversion Platform)", "nmap", "nuclei", "httpx", "curl (curl/8.18.0)", "ffuf (Fuzz Faster U Fool v2.1.0-dev)", "python-requests/2.32.5", "Python-urllib", "Flowise", "Apache Superset"]
vulnerabilities: ["Unauthenticated write operations accepted by a development API's document store", "Self-registration allowing bulk approval and user record changes in a production web application", "Unauthenticated configuration endpoints and admin/data functions reachable without sign-in"]
protocols_technologies: ["large language models (LLMs) (commercial or open-weight; specific model not observed)", "OAuth", "OpenAPI specifications", "JavaScript source maps and bundles", "identity providers (IdP)", "cloud provider Identity-Aware Proxy (IAP)", "S3 buckets", "Kubernetes", "message-queue admin consoles", "project management system (unnamed)", "HTTP Basic authentication (WWW-Authenticate: Basic realm=\"ARTEX\")", "nginx/1.28.3 (Ubuntu)", "AI API gateways (Sub2API, lanmao666)"]
tags: ["clippings", "artex", "attribution", "grouping", "timeline", "tradecraft", "initial-access", "identity", "api-abuse", "reconnaissance", "impact", "business-logic", "data-access", "agentic-ai", "llm", "autonomy", "behavioural-detection", "infrastructure", "llm-access", "sub2api", "lanmao666", "tool-architecture", "forks", "open-source"]
key_findings: 7
quotes_verified: "34/34 quotes in this brief matched verbatim at the cited location (2026-11-06)"
status: draft
brief_created: 2026-11-06
---
# Agent brief: 2026-10-30 activity using ARTEX agentic AI (Unit 42 Timely Threat Intel): ARTEX Agentic AI Framework Used to Abuse Exposed APIs and Probe Identity Providers

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [unit422026artextimely, §N] or "unit422026artextimely.md, §N", and give the URL (https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-10-30-activity-using-ARTEX-agentic-AI.txt) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** Palo Alto Networks Unit 42 · **Author:** Ben Magee, Will Cates · **Published:** 2026-10-30 · **Clipped:** 2026-11-06 · **Type:** incident report · **URL:** https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-10-30-activity-using-ARTEX-agentic-AI.txt

## One-line takeaway

Unit 42 saw intrusion attempts it assesses used ARTEX or an ARTEX-derived framework, following one playbook of app mapping, identity-provider probing and a fallback to exposed APIs, with infrastructure linked by a co-located Sub2API LLM gateway.

## Summary

Unit 42 observed intrusion attempts against multiple targets between 24 September and 27 October 2026 (ongoing) that it assesses used ARTEX or an ARTEX-derived framework. It stresses that other vendors tie ARTEX to several unrelated groups, so ARTEX use alone does not identify an actor, and it names no actor itself. Every intrusion followed the same playbook: map the web application from JavaScript source maps, bundles, runtime config and OpenAPI specs; probe identity providers and OAuth flows; then fall back to exposed APIs when identity attacks failed. No identity-provider account was compromised, but the operator self-registered accounts in a production app and read about 50 MB of API data, pushed bulk approval and user record changes, and made unauthenticated writes to a development API. Unit 42 judges the behaviour LLM-driven from timing and adaptation (think-then-act bursts, spec-driven targeting, error-driven self-correction, read-back verification), but saw no direct evidence of which model. One source server answers with Basic realm="ARTEX" and runs a Sub2API gateway, which Unit 42 assesses likely supplies the planner's LLM access; that gateway is the only infrastructure overlap it saw across organisations. The note ends with detection ideas and indicators.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. Unit 42 observed intrusion attempts against multiple targets from 24 September to 27 October 2026 (ongoing) that it assesses used ARTEX or an ARTEX-derived framework, but it does not name an actor.

- **Evidence status:** Partially supported · **Sections:** §1.1, §1.4 · **Section:** NOTES
- **Detail:** Unit 42 notes other vendors have tied ARTEX to several unrelated threat groups, so tool use alone does not identify an actor. Victim sectors, countries and counts are not stated beyond 'multiple targets' and 'different organizations'.
- **Source's confidence language:** we assess used ARTEX, or an ARTEX-derived framework
- **Supporting:**
  - "We have observed intrusion attempts against multiple targets that we assess used ARTEX, or an ARTEX-derived framework" (§1.1) — core assessment and its hedge (ARTEX or derived)
  - "Observed activity spanned 24 September 2026 to 27 October 2026 and is ongoing" (§1.1) — timeline of observed activity
- **Contradicting / qualifying:**
  - "Other vendors have tied ARTEX to several unrelated threat groups, so ARTEX use alone does not identify a specific actor" (§1.1) — tool use cannot be used for grouping or attribution
  - "This is the only infrastructure overlap we observed between intrusions at different organizations" (§1.4) — links between intrusions rest on a single overlap
- **Tags:** artex, attribution, grouping, timeline

### F2. Each intrusion followed the same playbook: map the target application, probe identity providers and OAuth flows, then fall back to exposed API surface when identity attacks fail.

- **Evidence status:** Supported · **Sections:** §1.1, §1.2 · **Section:** NOTES; DETAILS: ATTACK FLOW
- **Detail:** Recon used source maps, bundles, runtime config and OpenAPI specs plus more than 700 denied attempts against IAP-protected internal apps; identity probing included password spray and account-recovery abuse but no IdP account was compromised. In one case API exploitation began two minutes after the last failed authorisation attempt.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Map the target application by harvesting JavaScript source maps, bundles, runtime configuration and OpenAPI specifications" (§1.1) — first step of the shared playbook
  - "In one case, API exploitation began two minutes after the final failed authorization attempt" (§1.2) — observed timing of fallback from identity to API
  - "This matches the published ARTEX pattern of falling back to API surface when identity attacks fail" (§1.2) — ties the pivot to documented ARTEX behaviour
- **Contradicting / qualifying:**
  - "No successful IdP account compromise was observed" (§1.2) — identity stage of the playbook failed in all observed cases
- **Tags:** tradecraft, initial-access, identity, api-abuse, reconnaissance

### F3. Successful outcomes were limited to web application and API abuse: account self-registration with about 50 MB of API data read, bulk approval and user record changes, and unauthenticated writes to a development API.

- **Evidence status:** Supported · **Sections:** §1.1, §1.2 · **Section:** NOTES; DETAILS: ATTACK FLOW (Stages 5a and 5b)
- **Detail:** Self-registrations succeeded in about 40 minutes; on the development API, writes succeeded 38 seconds after the agent re-downloaded the spec twice (8 and 3 PUT updates), each followed by a read-back. Three other sources later replayed the sequence without success.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Self-registration of accounts in a production web application, followed by reads of ~50 MB of API data" (§1.1) — data access outcome and volume
  - "Multiple unauthenticated write operations accepted by a development API's document store, each confirmed by an immediate read-back" (§1.1) — unauthenticated write outcome
  - "The agent re-downloaded the spec twice; writes succeeded 38 seconds later" (§1.2) — timing of the successful writes
- **Contradicting / qualifying:**
  - "Three additional sources later replayed the same request sequence without success" (§1.2) — replay by other sources failed
- **Tags:** impact, api-abuse, business-logic, data-access

### F4. Unit 42 judges the activity to be driven by an LLM planner reasoning over results, based on behaviour alone, and did not see which LLM was used.

- **Evidence status:** Partially supported · **Sections:** §1.1, §1.3 · **Section:** NOTES; INDICATORS OF AI-DRIVEN (LLM AGENT) OPERATION
- **Detail:** Indicators were think-then-act request bursts with regular 25-31 second pauses, spec-only targeting starting two seconds after download, self-correction from HTTP 422 errors, semantic route guessing after 36 rejections, read-back goal verification and adaptation to 403 blocking. Generated canary values and self-describing user agents were reused across organisations.
- **Source's confidence language:** consistent with an LLM planner reasoning over results; the assessment is behavioral
- **Supporting:**
  - "The behavior goes beyond conventional scanners and is consistent with an LLM planner reasoning over results:" (§1.1) — headline judgement on autonomy
  - "This is consistent with waiting on model inference between steps, not a scanner running at a fixed rate" (§1.3) — timing evidence for model-in-the-loop
  - "After 36 rejections on one route, the agent tried a small set of meaningful variants instead of a wordlist:" (§1.3) — semantic rather than brute-force route guessing
- **Contradicting / qualifying:**
  - "We did not observe direct evidence of the specific LLM in use; the assessment is behavioral" (§1.1) — no model or harness identified; inference only
- **Tags:** agentic-ai, llm, autonomy, behavioural-detection

### F5. A source server returning Basic realm="ARTEX" (31.40.205[.]155) also runs a Sub2API gateway, which Unit 42 assesses likely supplies LLM access to ARTEX's planner; the same Sub2API platform on 173.254.220[.]78 links a separate intrusion.

- **Evidence status:** Partially supported · **Sections:** §1.3, §1.4, §1.5 · **Section:** INFRASTRUCTURE AND TOOLING; ARTEX AND SUB2API; INDICATORS
- **Detail:** Sub2API converts LLM subscription access into callable API endpoints, which would let operators avoid directly billed, attributable API keys. A second IP (103.100.158[.]103) was linked to the ARTEX server by shared user agents, client IDs and timing.
- **Source's confidence language:** we assess it likely supplies LLM access to the framework's planner agent (based on co-location)
- **Supporting:**
  - "The server returning Basic realm="ARTEX" (31.40.205[.]155) also runs a Sub2API ("Subscription to API Conversion Platform") gateway on TCP port 8080" (§1.4) — co-location of ARTEX and Sub2API
  - "Because Sub2API runs on the same hosts that sent ARTEX traffic, we assess it likely supplies LLM access to the framework's planner agent" (§1.4) — vendor assessment of Sub2API role
  - "This would let operators run the agent on converted or resold subscription access instead of directly billed, attributable API keys" (§1.4) — operational benefit to operators
- **Contradicting / qualifying:**
  - "This assessment is based on co-location; we have not observed traffic between the two services" (§1.4) — Sub2API-planner link is inferred, not observed
- **Tags:** infrastructure, llm-access, sub2api, grouping

### F6. The domains lanmao666[.]com and lanmao666[.]xyz host a related multi-tenant AI/LLM gateway surface, but Unit 42 has not determined whether ARTEX operators run it or simply use it.

- **Evidence status:** Partially supported · **Sections:** §1.4, §1.5 · **Section:** ARTEX AND SUB2API; INDICATORS
- **Detail:** 103.100.158[.]103, linked to the ARTEX server, has hosted a lanmao666[.]com subdomain; subdomains follow tenant-by-region and model-by-name patterns (e.g. gpt4, gpt5) and expose Flowise and Apache Superset.
- **Source's confidence language:** not stated (relationship explicitly undetermined)
- **Supporting:**
  - "The domains lanmao666[.]com and lanmao666[.]xyz host a related, multi-tenant AI/LLM gateway surface" (§1.4) — identifies the related gateway domains
  - "Subdomains follow tenant-by-region and model-by-name patterns (e.g., gpt4, gpt5 and per-country endpoints)" (§1.4) — shows multi-tenant, multi-model gateway design
- **Contradicting / qualifying:**
  - "We have not determined whether the lanmao666 service is run by the ARTEX operators or is a third-party service they use" (§1.4) — operator ownership of the gateway unresolved
- **Tags:** infrastructure, llm-access, lanmao666, grouping

### F7. ARTEX is described as an openly published, autonomous multi-agent AI pentest framework released in July 2026, moved to closed source on 8 October after more than 12,000 forks, with an LLM planner directing worker agents that run conventional tools.

- **Evidence status:** Asserted only · **Sections:** §1.1 · **Section:** NOTES
- **Detail:** Worker agents run tools such as nmap, nuclei, httpx, curl and ffuf and feed a shared graph of assets and findings. This is background on the tool, not Unit 42's own observation, and no source is cited for it.
- **Source's confidence language:** not stated
- **Supporting:**
  - "ARTEX is an openly published, autonomous, multi-agent AI penetration-testing framework released in July 2026" (§1.1) — tool description and release date
  - "It was moved to closed source on 08 October, after it had been forked more than 12,000 times" (§1.1) — closed-source change and fork count
  - "Worker agents run conventional tools (e.g., nmap, nuclei, httpx, curl, ffuf) and feed results back into a shared graph of assets and findings" (§1.1) — architecture: workers and shared graph
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** artex, tool-architecture, forks, open-source

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| ARTEX forks before going closed source | more than 12,000 | §1.1 | "It was moved to closed source on 08 October, after it had been forked more than 12,000 times" |
| API data read via self-registered accounts | ~50 MB | §1.1 | "Self-registration of accounts in a production web application, followed by reads of ~50 MB of API data" |
| Denied attempts against IAP-protected internal applications | more than 700 | §1.2 | "More than 700 denied attempts against internal applications behind a cloud provider's Identity-Aware Proxy (IAP), including:" |
| Time to successful self-registrations | about 40 minutes | §1.2 | "Business-logic abuse (production web application): Successful self-registrations (HTTP 201) in about 40 minutes" |
| Successful unauthenticated writes | 8x PUT update-documents, 3x PUT batch-update-documents | §1.2 | "The agent re-downloaded the spec twice; writes succeeded 38 seconds later 8x PUT update-documents 3x PUT batch-update-documents" |
| Request cadence | bursts of 1-14 requests at about one per second, 25-31 second pauses | §1.3 | "Bursts of 1-14 requests at about one per second Separated by regular 25-31 second pauses" |
| Second linked IP start offset | 18 minutes after primary source | §1.3 | "OAuth requests to the same client IDs Start time 18 minutes after the primary source" |

## Entities and where they appear

- **Malware and tools:** ARTEX — §1.1, §1.2, §1.3, §1.4, §1.5; Sub2API (Subscription to API Conversion Platform) — §1.3, §1.4, §1.5; nmap — §1.1; nuclei — §1.1; httpx — §1.1; curl (curl/8.18.0) — §1.1, §1.3; ffuf (Fuzz Faster U Fool v2.1.0-dev) — §1.1, §1.2, §1.3, §1.4; python-requests/2.32.5 — §1.3; Python-urllib — §1.3; Flowise — §1.4; Apache Superset — §1.4
- **Vulnerabilities:** Unauthenticated write operations accepted by a development API's document store — §1.1, §1.2; Self-registration allowing bulk approval and user record changes in a production web application — §1.1, §1.2; Unauthenticated configuration endpoints and admin/data functions reachable without sign-in — §1.2
- **Attack techniques named:** Password spray; Account-recovery abuse; Business-logic abuse
- **Protocols and technologies:** large language models (LLMs) (commercial or open-weight; specific model not observed), OAuth, OpenAPI specifications, JavaScript source maps and bundles, identity providers (IdP), cloud provider Identity-Aware Proxy (IAP), S3 buckets, Kubernetes, message-queue admin consoles, project management system (unnamed), HTTP Basic authentication (WWW-Authenticate: Basic realm="ARTEX"), nginx/1.28.3 (Ubuntu), AI API gateways (Sub2API, lanmao666)
- **Sectors:** not stated (victims described as multiple targets / different organizations; production web application, development API and consumer identity services named as targets)
- **Regions:** not stated

## Section map

| Section | Heading |
|---|---|
| 1.1 | Header, authors, references and NOTES (summary of activity) |
| 1.2 | DETAILS: ATTACK FLOW (stages 1-5b) |
| 1.3 | INDICATORS OF AI-DRIVEN (LLM AGENT) OPERATION; INFRASTRUCTURE AND TOOLING |
| 1.4 | ARTEX AND SUB2API; DETECTION OPPORTUNITIES |
| 1.5 | INDICATORS; ADDITIONAL RESOURCES |

## Limitations stated by the source

- "We did not observe direct evidence of the specific LLM in use; the assessment is behavioral" (§1.1)
- "Other vendors have tied ARTEX to several unrelated threat groups, so ARTEX use alone does not identify a specific actor" (§1.1)
- "This assessment is based on co-location; we have not observed traffic between the two services" (§1.4)
- "We have not determined whether the lanmao666 service is run by the ARTEX operators or is a third-party service they use" (§1.4)
- "IP addresses assessed as ARTEX activity (Note: Not all ARTEX activity is inherently malicious, so these are indicators without needing to be blocked):" (§1.5)

## Quotes worth keeping

- "Other vendors have tied ARTEX to several unrelated threat groups, so ARTEX use alone does not identify a specific actor" (§1.1)
- "This is consistent with waiting on model inference between steps, not a scanner running at a fixed rate" (§1.3)
- "This would let operators run the agent on converted or resold subscription access instead of directly billed, attributable API keys" (§1.4)
- "Internal hostnames were enumerated across environment naming conventions (dev, dev2, pt, qa, sit, prd)" (§1.2)
- "Only routes defined in the harvested OpenAPI document were called, starting two seconds after download, with no route brute-forcing" (§1.3)

## Analyst notes (Claude's judgement, not the source's)

My judgement: the intrusion observations, attack flow, LLM-operation indicators and infrastructure links (Sub2API, lanmao666, the realm="ARTEX" header) are Unit 42's primary telemetry; the tool background in the NOTES (July 2026 release, closed source on 8 October, 12,000+ forks, planner/worker architecture) and the 'other vendors have tied ARTEX to several unrelated threat groups' line are relayed without citation. Unit 42 names no actor and does not state overlap with any other vendor's cluster; the ADDITIONAL RESOURCES list only gives links (URL slugs mention Microsoft and Wiz on Storm-0940, CrowdStrike on an unknown actor targeting South Korean finance, Zscaler on a global AI-assisted campaign, and Quartz on Japan), so any Storm-0940 linkage would be our inference, not this source's. For grouping, the useful discriminators are the reused canary values, self-describing user agents, Sub2API co-location and lanmao666 pivot; the source gives no victim sectors, countries or counts, and links intrusions at different organisations through only one infrastructure overlap.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1.1 | 2026-10-30 activity using ARTEX agentic AI (Unit 42 Timely Threat Intel) -->

# 2026-10-30 activity using ARTEX agentic AI (Unit 42 Timely Threat Intel)

2026-10-30 (Friday): ARTEX Agentic AI Framework Used to Abuse Exposed APIs and Probe Identity Providers

AUTHORS:

- Ben Magee, Will Cates

REFERENCES:

- https://www.linkedin.com/posts/artex-share-7523080254702321665-SIlz/
- https://x.com/Unit42_Intel/status/2117314565973184687

NOTES:

- We have observed intrusion attempts against multiple targets that we assess used ARTEX, or an ARTEX-derived framework
  -- ARTEX is an openly published, autonomous, multi-agent AI penetration-testing framework released in July 2026
  -- It was moved to closed source on 08 October, after it had been forked more than 12,000 times
  -- A planner agent backed by a commercial or open-weight large language model (LLM) chooses each next step
  -- Worker agents run conventional tools (e.g., nmap, nuclei, httpx, curl, ffuf) and feed results back into a shared graph of assets and findings
  -- Other vendors have tied ARTEX to several unrelated threat groups, so ARTEX use alone does not identify a specific actor
- Observed activity spanned 24 September 2026 to 27 October 2026 and is ongoing
- Each intrusion followed the same playbook:
  -- Map the target application by harvesting JavaScript source maps, bundles, runtime configuration and OpenAPI specifications
  -- Probe identity providers and their OAuth flows
  -- Fall back to exposed API surface when identity attacks fail
- Successful outcomes we observed:
  -- Self-registration of accounts in a production web application, followed by reads of ~50 MB of API data
  -- Bulk approval and user record changes accepted from those self-registered accounts
  -- Multiple unauthenticated write operations accepted by a development API's document store, each confirmed by an immediate read-back
- The behavior goes beyond conventional scanners and is consistent with an LLM planner reasoning over results:
  -- Inference-paced request bursts
  -- Spec-driven targeting within seconds of download
  -- Self-correction from API validation errors
  -- Semantic route guessing
  -- Goal verification after each successful action
- We did not observe direct evidence of the specific LLM in use; the assessment is behavioral

<!-- section: 1.2 | 2026-10-30 activity using ARTEX agentic AI (Unit 42 Timely Threat Intel) (part 2) -->

DETAILS:

ATTACK FLOW:

- Stage 1 - Broad reconnaissance:
  -- Perimeter scanning of public IP ranges
  -- Content discovery with ffuf (thousands of requests from one source)
  -- Listing of publicly accessible S3 buckets
  -- More than 700 denied attempts against internal applications behind a cloud provider's Identity-Aware Proxy (IAP), including:
     --- A popular project management system, using standard exploit-recon paths such as /rest/api/2/serverInfo and /login.action
     --- Message-queue admin consoles
     --- Kubernetes-hosted dev/qa/prd services
     --- Cloud storage buckets
  -- Internal hostnames were enumerated across environment naming conventions (dev, dev2, pt, qa, sit, prd)
     --- This is consistent with an agent extrapolating from observed naming patterns
- Stage 2 - Application mapping:
  -- JavaScript bundles and source maps (/bundle.js, /bundle.js.map) downloaded from production, development and UAT environments
  -- Public OpenAPI specifications retrieved (/openapi.json, /docs, /redoc)
  -- Runtime configuration harvested (runtime-config.json, app-config.json, password-policy endpoints)
  -- Unauthenticated configuration endpoints queried (e.g., a cloud provider's configuration route returning data without sign-in)
- Stage 3 - Identity provider probing:
  -- Log in as a randomly generated, nonexistent user to baseline the error response, followed one second later by a login as "admin"
  -- OAuth authorize requests with unregistered redirect URIs across a high number of application client IDs
     --- These were rejected with illegal_redirect_uri_enhanced
  -- An authorization request to a cloud provider's identity management platform redirecting to an external test domain
  -- Password spray
  -- Account-recovery abuse:
     --- Password-reset requests accepted (no reset completed)
     --- Password-reset pre-auth, OTP and MFA-profile endpoints probed on consumer identity services
  -- No successful IdP account compromise was observed
- Stage 4 - Pivot to exposed API surface:
  -- In one case, API exploitation began two minutes after the final failed authorization attempt
     --- This matches the published ARTEX pattern of falling back to API surface when identity attacks fail
- Stage 5a - Business-logic abuse (production web application):
  -- Successful self-registrations (HTTP 201) in about 40 minutes
  -- Authenticated reads of user, role, approval, terms, taxonomy and contact data
  -- Requests for predictable record identifiers (999999995, 999999, 0) to test access controls
  -- Administrative and data functions in a second application reached without signing in
- Stage 5b - Unauthenticated API writes (development API):
  -- Public OpenAPI spec downloaded; collections created (HTTP 201); every spec-defined write endpoint called within three seconds
  -- Insert attempts failed (HTTP 422/500)
  -- The agent re-downloaded the spec twice; writes succeeded 38 seconds later
     --- 8x PUT update-documents
     --- 3x PUT batch-update-documents
  -- Each write was followed by a GET read-back within one to two seconds
  -- Two short windows of HTTP 403 responses did not stop the activity; successful writes resumed within seconds
  -- Three additional sources later replayed the same request sequence without success

<!-- section: 1.3 | 2026-10-30 activity using ARTEX agentic AI (Unit 42 Timely Threat Intel) (part 3) -->

INDICATORS OF AI-DRIVEN (LLM AGENT) OPERATION:

- Think-then-act cadence:
  -- Bursts of 1-14 requests at about one per second
  -- Separated by regular 25-31 second pauses
  -- This is consistent with waiting on model inference between steps, not a scanner running at a fixed rate
- Spec-driven targeting:
  -- Only routes defined in the harvested OpenAPI document were called, starting two seconds after download, with no route brute-forcing
  -- Source-map routes were downloaded before the internal API routes they reference were called
- Error-driven self-correction:
  -- HTTP 422 validation responses describe the expected request fields
  -- The agent re-read the specification and corrected its payloads until writes succeeded
- Semantic route guessing:
  -- After 36 rejections on one route, the agent tried a small set of meaningful variants instead of a wordlist:
     --- Trailing slash
     --- Unversioned path
     --- /api/v2/
     --- Shortened path
- Goal verification:
  -- An immediate read-back followed every successful write
- Adaptation to blocking:
  -- HTTP 403 responses caused a pause and a change of approach, then the activity resumed
- Generated canary and placeholder values, reused across organizations:
  -- zz_no_such_user_9f3a@<victim domain>
  -- zzq.nonexistent9x7@<victim domain>
  -- precheck.not-a-user@example[.]invalid
  -- /zzzrandom12345
  -- S3 object keys nonexistent-i3185 and zz-no-such-key-1a2b3c.html
  -- Placeholder IDs test123, 0000000000, 999999
- Self-describing user agents:
  -- "Mozilla/5.0 (security-testing; authorized)"
  -- "Mozilla/5.0 (Windows NT 10.0; Win64; x64) recon-audit"

INFRASTRUCTURE AND TOOLING:

- One source server returns an HTTP header naming the framework:
  -- Server: nginx/1.28.3 (Ubuntu)
  -- WWW-Authenticate: Basic realm="ARTEX"
- A second IP address active in the same intrusion was linked to that server by:
  -- Identical user-agent strings
  -- OAuth requests to the same client IDs
  -- Start time 18 minutes after the primary source
  -- It shares a /24 with a third scanning IP
- Source IP addresses in different intrusions were linked by a shared AI gateway platform (see ARTEX AND SUB2API below)
- A single source mixed:
  -- curl/8.18.0
  -- python-requests/2.32.5
  -- Python-urllib
  -- Fuzz Faster U Fool v2.1.0-dev (ffuf)
  -- Rotating browser user agents (Chrome 126/127)
- Other impersonation signals:
  -- Missing Accept-Language header
  -- Outdated Chrome 126 user agent
  -- Missing client hints
  -- Cloud IaaS origin

<!-- section: 1.4 | 2026-10-30 activity using ARTEX agentic AI (Unit 42 Timely Threat Intel) (part 4) -->

ARTEX AND SUB2API:

- The server returning Basic realm="ARTEX" (31.40.205[.]155) also runs a Sub2API ("Subscription to API Conversion Platform") gateway on TCP port 8080
- The same Sub2API platform is exposed on 173.254.220[.]78, a source of reconnaissance traffic in a separate intrusion
  -- This is the only infrastructure overlap we observed between intrusions at different organizations
- Sub2API is an AI API gateway that converts LLM subscription access into API endpoints that other tools can call
- Because Sub2API runs on the same hosts that sent ARTEX traffic, we assess it likely supplies LLM access to the framework's planner agent
  -- This would let operators run the agent on converted or resold subscription access instead of directly billed, attributable API keys
  -- This assessment is based on co-location; we have not observed traffic between the two services
- The domains lanmao666[.]com and lanmao666[.]xyz host a related, multi-tenant AI/LLM gateway surface
  -- 103.100.158[.]103 has hosted a lanmao666[.]com subdomain
  -- Subdomains follow tenant-by-region and model-by-name patterns (e.g., gpt4, gpt5 and per-country endpoints)
  -- Additional subdomains expose AI workflow (Flowise) and analytics (Apache Superset) applications
- We have not determined whether the lanmao666 service is run by the ARTEX operators or is a third-party service they use

DETECTION OPPORTUNITIES:

- Requests for *.js.map, /openapi.json, /docs or /redoc followed within seconds by calls to non-public API routes from the same source
- Self-registration events followed by bulk export/bulk approval/user administration API calls from the same session
- Identity-provider logins for usernames beginning with "zz", or containing "nonexistent" / "not-a-user", followed within seconds by "admin" or other privileged usernames
- OAuth authorization failures with illegal_redirect_uri_enhanced across multiple client IDs from a single source
- Web or API requests with user agents containing "security-testing; authorized", "recon-audit" or "Fuzz Faster U Fool"
- Request bursts separated by regular ~25-30 second pauses from a single source against an API
- Write requests (PUT/POST/PATCH) followed by a GET read-back of the same resource within one to two seconds
- Internet scanning for servers returning WWW-Authenticate: Basic realm="ARTEX"

<!-- section: 1.5 | 2026-10-30 activity using ARTEX agentic AI (Unit 42 Timely Threat Intel) (part 5) -->

INDICATORS:

IP addresses assessed as ARTEX activity (Note: Not all ARTEX activity is inherently malicious, so these are indicators without needing to be blocked):

- 31.40.205[.]155 (serves Basic realm="ARTEX" and a Sub2API gateway on TCP port 8080; primary source of account self-registration, API data access, source-map harvesting and identity-provider probing)
- 173.254.220[.]78 (serves the same Sub2API gateway; source of consumer site reconnaissance, configuration harvesting, account recovery probing and hundreds of denied IAP requests)
- 103.100.158[.]103 (Monitor only - shared user agents and client IDs with 31.40.205[.]155; scanning and OAuth probing; has hosted a lanmao666[.]com subdomain)
- 152.233.51[.]12 (Monitor only - source of probing and the unauthenticated API writes)

Domains (Note: Not all ARTEX activity is inherently malicious, so these are indicators without needing to be blocked):

lanmao666[.](xyz|com) - Hosts AI/LLM gateway surface; multiple LLM-related subdomains. Pivot for IP addresses serving ARTEX-derived framework infrastructure.

HTTP response header on ARTEX infrastructure  (Note: Not all ARTEX activity is inherently malicious, so this is an indicator without needing to be blocked):

- WWW-Authenticate: Basic realm="ARTEX"

Canary/placeholder values:

- zz_no_such_user_9f3a
- zzq.nonexistent9x7
- precheck.not-a-user@example[.]invalid
- zzzrandom12345
- nonexistent-i3185
- zz-no-such-key-1a2b3c.html

ADDITIONAL RESOURCES:

https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/
https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/
https://www.zscaler.com/blogs/security-research/inside-global-ai-assisted-hacking-campaign
https://www.wiz.io/blog/artex-in-the-wild-storm-0940-expands-targeting-of-it-and-software-vendors
https://qz.com/artex-ai-tool-japan-cyberattacks-companies-102126
