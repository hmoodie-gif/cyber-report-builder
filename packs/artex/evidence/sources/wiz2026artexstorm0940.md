---
type: cti-source
source_kind: web-clipping
citekey: wiz2026artexstorm0940
short_name: "Wiz: ARTEX in the wild, Storm-0940 (2026)"
title: "ARTEX in the Wild: Storm-0940 Expands Targeting of IT and Software Vendors"
publisher: "Wiz (Wiz Research)"
authors: []
published: "2026-10-22"
report_type: "incident report"
period_covered: "October 2026"
source: "https://www.wiz.io/blog/artex-in-the-wild-storm-0940-expands-targeting-of-it-and-software-vendors"
clipped: "2026-11-06"
clipper_published: "2026-10-22"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["IT vendors", "software vendors", "other software sectors (attempted supply chain compromises; not named)"]
regions: ["not stated"]
threat_actors: ["Storm-0940"]
malware_tools: ["ARTEX", "nmap", "curl", "Impacket", "ReconProbe/1.0 (user-agent string)", "boto and python-urllib (user agents)"]
vulnerabilities: []
protocols_technologies: ["Okta", "Microsoft Entra ID", "AWS Cognito (InitiateAuth, ForgotPassword, ResendConfirmationCode, SignUp)", "Microsoft 365 integrations", "Microsoft OAuth", "SSO", "JWT (unsigned, alg none)", "Swagger/OpenAPI documentation", "JavaScript bundles and source maps", "Wiz Agentless Workload Detection (HTTP access logs)"]
tags: ["clippings", "attribution", "storm-0940", "artex", "software-vendors", "identity", "clustering", "supply-chain", "infrastructure", "tool-architecture", "agentic-ai", "tradecraft", "oauth", "jwt", "cognito", "api-enumeration", "password-spray", "entra", "okta", "victimology", "automation", "autonomy", "infrastructure-rotation"]
key_findings: 6
quotes_verified: "24/24 quotes in this brief matched verbatim at the cited location (2026-11-06)"
status: draft
brief_created: 2026-11-06
---
# Agent brief: ARTEX in the Wild: Storm-0940 Expands Targeting of IT and Software Vendors

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [wiz2026artexstorm0940, §N] or "wiz2026artexstorm0940.md, §N", and give the URL (https://www.wiz.io/blog/artex-in-the-wild-storm-0940-expands-targeting-of-it-and-software-vendors) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** Wiz (Wiz Research) · **Author:** not stated · **Published:** 2026-10-22 · **Clipped:** 2026-11-06 · **Type:** incident report · **URL:** https://www.wiz.io/blog/artex-in-the-wild-storm-0940-expands-targeting-of-it-and-software-vendors

## One-line takeaway

Wiz Research tracked an ARTEX-using actor, which it says overlaps with Storm-0940, running highly automated identity and application attacks against multiple IT and software vendors through October 2026, and pivoting into other software sectors.

## Summary

Wiz Research says an actor using ARTEX-associated tooling, overlapping with Storm-0940, targeted multiple IT and software vendors throughout October 2026, and that the same infrastructure, tooling and patterns hit the wider sector and other software sectors as attempted supply chain compromises. The activity centred on identity providers (Okta, Entra, Cognito) and Microsoft 365 integrations. Wiz describes a repeatable sequence: map the application from JavaScript bundles, source maps and Swagger/OpenAPI docs; probe authentication with forged OAuth callbacks and unsigned JWTs; password-spray Okta and Entra; register throwaway accounts to test cross-tenant access; and rotate IPs and user agents when blocked. The password spray hit hundreds of users, mainly software engineers, in bursts with a one-second median gap. Sessions ran 24 to 30 hours. Wiz links the activity across organisations through more than 15 user-agent strings, consistent patterns and ARTEX-related indicators, and argues the automatic chaining and adaptation show an agent at work. Most attempts failed. The post does not name victims, countries, the model in use, or how it ties the actor to Storm-0940.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. Wiz Research is tracking an ARTEX-using actor, overlapping with Storm-0940, that targeted multiple IT and software vendors throughout October 2026, focusing on identity providers and Microsoft 365 integrations.

- **Evidence status:** Partially supported · **Sections:** §1.1 · **Section:** Intro
- **Detail:** Wiz says it tried to find authentication bypasses, enumerate APIs and reach the vendors' customer data. Victim names, counts and countries are not stated, and the post does not explain the basis for the Storm-0940 overlap.
- **Source's confidence language:** not stated (Wiz says the actor is 'overlapping with Storm-0940' and used 'tooling associated with ARTEX')
- **Supporting:**
  - "Wiz Research is tracking an ARTEX-using actor, overlapping with Storm-0940, across multiple targeted software vendors." (§1.1) — actor naming and the Storm-0940 overlap claim
  - "Throughout October 2026, we identified an actor using tooling associated with ARTEX, an autonomous AI penetration-testing agent, to target multiple IT and software vendors." (§1.1) — timeline, tool and victim sector
  - "The activity focused on identity providers (Okta, Entra, Cognito) and abuse of Microsoft 365 integrations." (§1.1) — targeting focus
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** attribution, storm-0940, artex, software-vendors, identity

### F2. Wiz says the same infrastructure, tooling and attack patterns targeted the IT and software vendor sector as a whole, and that the actor expanded attempted supply chain compromises into other software sectors.

- **Evidence status:** Partially supported · **Sections:** §1.1, §1.3 · **Section:** Intro; Relentless by Design
- **Detail:** Wiz found the wider activity by pivoting on TTPs and IOCs and linked it across organisations using user-agent variety, consistent patterns and ARTEX-related indicators. No indicators, sector names or counts are given in the clipping.
- **Source's confidence language:** not stated
- **Supporting:**
  - "However, we have additionally observed the same infrastructure, tooling, and attack patterns targeting the sector as a whole." (§1.1) — sector-wide targeting with shared infrastructure
  - "Pivoting on identified TTPs and IOCs, we have also identified the same actor expanding their attempted supply chain compromises into other software sectors." (§1.1) — expansion and supply chain intent; pivot method
  - "This variety, combined with the consistent attack patterns and ARTEX-related indicators, helped us connect the activity across multiple organizations." (§1.3) — basis for clustering activity across victims
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** clustering, supply-chain, infrastructure, software-vendors

### F3. Wiz describes ARTEX as an open-source autonomous penetration testing framework published on GitHub by a Chinese developer in July 2026, where a planner agent picks steps and worker agents run tools such as nmap, curl and Impacket.

- **Evidence status:** Asserted only · **Sections:** §1.1 · **Section:** What is ARTEX?
- **Detail:** Wiz adds that ARTEX won Baidu's 'Agent+' red team challenge in September 2026 and that results feed a shared graph of assets and findings. The post does not name the developer, the model used, versions or forks.
- **Source's confidence language:** not stated
- **Supporting:**
  - "ARTEX is an open-source autonomous penetration testing framework. A Chinese developer published it on GitHub in July 2026, and it won Baidu's "Agent+" red team challenge that September." (§1.1) — tool origin, release date and competition win
  - "In practice, an operator supplies a target and an objective. A planner agent then chooses the next step, worker agents run tools like nmap, curl, and Impacket, and every result feeds a shared graph of assets and findings." (§1.1) — tool architecture and operator role
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** artex, tool-architecture, agentic-ai

### F4. Across the investigated environments, Wiz saw a consistent sequence: map the application, probe authentication, attack identity providers and login flows, test tenant isolation, and adapt to defences.

- **Evidence status:** Supported · **Sections:** §1.1, §1.2, §1.3 · **Section:** What is ARTEX?; Targeting Internal Applications; Targeting OAuth Identity Providers
- **Detail:** The agent pulled JavaScript bundles, source maps and Swagger/OpenAPI docs, then called internal API routes found only in those source maps, forged OAuth callbacks and sent unsigned JWTs to more than 60 SSO route variants in two minutes, and abused Cognito account recovery and sign-up.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Map the application: Download JavaScript bundles, exposed source maps, runtime configurations, and Swagger/OpenAPI documentation to discover internal API routes and application functionality." (§1.1) — first stage of the repeatable playbook
  - "Not long after, it started calling internal API routes by name. The only place those route names appear is in the source maps it had just downloaded." (§1.2) — log evidence that recon output fed later steps
  - "The agent bombarded more than 60 variations of SSO routes with this payload in just two minutes." (§1.2) — scale and speed of unsigned JWT probing
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** tradecraft, identity, oauth, jwt, cognito, api-enumeration

### F5. Wiz tracked a massive, IdP-agnostic password spray against Entra and Okta across many targets, hitting hundreds of users in coordinated bursts with a one-second median gap and focusing on software engineers.

- **Evidence status:** Supported · **Sections:** §1.3 · **Section:** Password Spraying
- **Detail:** Each burst used its own user-agent string and lasted 20 to 60 minutes; some users saw more than a dozen attempts. Wiz calls these characteristics AI-driven.
- **Source's confidence language:** not stated
- **Supporting:**
  - "We also tracked a massive password spray campaign across many of the observed targets. The activity was IDP-agnostic, hitting both Entra and Okta, and displayed several unique, AI-driven characteristics." (§1.3) — scope of spray and the AI-driven characterisation
  - "Precise timing: The median gap between authentication attempts was strictly one second." (§1.3) — machine-like timing
  - "Role-based targeting: The agent primarily focused on accounts belonging to software engineers." (§1.3) — victim role selection
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** password-spray, entra, okta, tradecraft, victimology

### F6. Wiz argues the activity was clearly agentic: steps were chained and adapted automatically, sessions ran 24 to 30 hours, and blocked IPs were replaced within minutes, though no individual technique was novel and most attempts failed.

- **Evidence status:** Partially supported · **Sections:** §1.3, §1.4 · **Section:** Relentless by Design; A clearly agentic attack
- **Detail:** Wiz's signals are automatic chaining (sign-up, confirm, request another company's data), outputs feeding next steps, automatic adaptation to rate limits and blocks, and 'illogical' generic payloads a skilled human would skip. It does not say how much, if any, was human-directed.
- **Source's confidence language:** not stated (headed 'A clearly agentic attack')
- **Supporting:**
  - "The activity was persistent and highly automated. Some sessions lasted 24–30 hours, and when IPs were blocked, new addresses appeared within minutes." (§1.3) — duration and automated infrastructure rotation
  - "Steps were chained automatically: when sign-up was open, it registered with a disposable mailbox, confirmed the account, and immediately requested another company's data." (§1.4) — automatic step chaining signal
  - "Not all attacks were logical: a human attacker of this skill level is unlikely to spend their time testing generic payloads on the heavily scrutinized Microsoft OAuth flows." (§1.4) — behavioural reasoning for non-human operation
- **Contradicting / qualifying:**
  - "None of the individual techniques observed are novel. However, together the agent behind this attack is illuminated." (§1.4) — techniques are commonplace; agentic call rests on the combination
  - "Although most of these attempts failed, the true threat lies in the methodology." (§1.3) — most attempts were unsuccessful
- **Tags:** agentic-ai, automation, autonomy, infrastructure-rotation

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| SSO route variations hit with unsigned JWT | more than 60 in two minutes | §1.2 | "The agent bombarded more than 60 variations of SSO routes with this payload in just two minutes." |
| Password spray median gap | one second | §1.3 | "Precise timing: The median gap between authentication attempts was strictly one second." |
| Password spray burst length | 20 to 60 minutes | §1.3 | "Sustained execution: Individual bursts lasted anywhere from 20 to 60 minutes." |
| Users targeted by password spray | hundreds | §1.3 | "The attacks targeted hundreds of users and were executed in highly coordinated bursts." |
| Session length | 24–30 hours (some sessions) | §1.3 | "The activity was persistent and highly automated. Some sessions lasted 24–30 hours, and when IPs were blocked, new addresses appeared within minutes." |
| User-agent strings observed | more than 15 | §1.3 | "We observed more than 15 different user-agent strings across the victims" |

## Entities and where they appear

- **Threat actors:** Storm-0940 — §1.1
- **Malware and tools:** ARTEX — §1.1, §1.3; nmap — §1.1; curl — §1.1, §1.3; Impacket — §1.1; ReconProbe/1.0 (user-agent string) — §1.3; boto and python-urllib (user agents) — §1.2
- **Attack techniques named:** Password spray; Account recovery abuse; Unsigned JWT authentication bypass attempts; Cross-tenant access testing (broken access controls)
- **Protocols and technologies:** Okta, Microsoft Entra ID, AWS Cognito (InitiateAuth, ForgotPassword, ResendConfirmationCode, SignUp), Microsoft 365 integrations, Microsoft OAuth, SSO, JWT (unsigned, alg none), Swagger/OpenAPI documentation, JavaScript bundles and source maps, Wiz Agentless Workload Detection (HTTP access logs)
- **Sectors:** IT vendors, software vendors, other software sectors (attempted supply chain compromises; not named)
- **Regions:** not stated

## Section map

| Section | Heading |
|---|---|
| 1.1 | Intro, What is ARTEX?, attack sequence (map the application, probe authentication) |
| 1.2 | Attack sequence (continued); What it looked like in the logs; Targeting Internal Applications; Targeting OAuth Identity Providers |
| 1.3 | Cognito sign-up; Password Spraying; Relentless by Design |
| 1.4 | A clearly agentic attack |

## Quotes worth keeping

- "Wiz Research is tracking an ARTEX-using actor, overlapping with Storm-0940, across multiple targeted software vendors." (§1.1)
- "Pivoting on identified TTPs and IOCs, we have also identified the same actor expanding their attempted supply chain compromises into other software sectors." (§1.1)
- "While a human attacker is bound by time constraints and fatigue, an autonomous agent does not give up. It simply continues to iterate until it finds a single weak point." (§1.3)
- "Adaptation was automatic: when a login page started rate-limiting, the agent moved to a different endpoint on the same host." (§1.4)

## Analyst notes (Claude's judgement, not the source's)

My judgement: the log observations (application mapping, OAuth/JWT probing, Cognito abuse, password spray metrics, user-agent rotation) are Wiz's primary telemetry from its own and identity-provider logs. The Storm-0940 name appears only in the title and intro with no stated basis or confidence; Storm-0940 is a Microsoft-style tracking name, so the overlap is likely relayed or analyst-matched rather than Wiz's own cluster, but the post does not say which vendor it comes from. The ARTEX background (Chinese developer, July 2026 GitHub release, Baidu 'Agent+' win, planner/worker design) is unsourced context, and the post never names the model or harness, so it gives no evidence on ARTEX versus Claude Code or other agents. Treat it as a strong behavioural description of one cluster's tradecraft and a weak attribution source; no indicators, victim names or countries survive in the clipping.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1.1 | ARTEX in the Wild: Storm-0940 Expands Targeting of IT and Software Vendors -->

# ARTEX in the Wild: Storm-0940 Expands Targeting of IT and Software Vendors

ARTEX in the Wild: Storm-0940 Expands Targeting of IT and Software Vendors

Wiz Research is tracking an ARTEX-using actor, overlapping with Storm-0940, across multiple targeted software vendors. Learn how the AI agent attacks Okta, Entra, and Cognito, and what it left behind in the logs.

Throughout October 2026, we identified an actor using tooling associated with ARTEX, an autonomous AI penetration-testing agent, to target multiple IT and software vendors. The activity focused on identity providers (Okta, Entra, Cognito) and abuse of Microsoft 365 integrations. We observed repeated attempts to uncover authentication bypasses, enumerate APIs, and access customer data (of the targeted vendors) across multiple environments.

However, we have additionally observed the same infrastructure, tooling, and attack patterns targeting the sector as a whole. Pivoting on identified TTPs and IOCs, we have also identified the same actor expanding their attempted supply chain compromises into other software sectors.

In this blog, we will describe the repeatable patterns and methodologies the ARTEX-using actor applied across multiple environments and cloud providers, with examples taken from real world attacks.

What is ARTEX?

ARTEX is an open-source autonomous penetration testing framework. A Chinese developer published it on GitHub in July 2026, and it won Baidu's "Agent+" red team challenge that September. In practice, an operator supplies a target and an objective. A planner agent then chooses the next step, worker agents run tools like nmap, curl, and Impacket, and every result feeds a shared graph of assets and findings.

Across the investigated environments, we observed a consistent sequence of reconnaissance and attack attempts:

Map the application: Download JavaScript bundles, exposed source maps, runtime configurations, and Swagger/OpenAPI documentation to discover internal API routes and application functionality.

Probe authentication: Repeatedly initiate sign-in flows, manipulate OAuth callbacks and state parameters, test unsigned JWTs, and probe SSO and Microsoft 365-specific endpoints.

<!-- section: 1.2 | ARTEX in the Wild: Storm-0940 Expands Targeting of IT and Software Vendors (part 2) -->

Attack identity providers and login flows: Password-spray corporate Okta and Entra ID environments, and target internal and proprietary application login pages.

Test tenant isolation: Register accounts using disposable email addresses where possible, then manipulate predictable identifiers to probe for broken access controls and unauthorized cross-tenant data access.

Adapt to defense mechanisms: Rotate IP addresses when blocked, and constantly circulate user agents.

What it looked like in the logs

We analyzed these attack patterns using HTTP access logs collected via Wiz Agentless Workload Detection, alongside identity provider logs such as AWS Cognito events, Entra sign-in activity, and Okta authentication logs.

Targeting Internal Applications

The agent's first move across all observed instances of the attack was always to read the application itself. Requests like these showed up minutes after first contact:

GET /packs/js/main-3a9f...js.mapGET /assets/config.jsonGET /env.jsGET /swagger/?format=openapi

Not long after, it started calling internal API routes by name. The only place those route names appear is in the source maps it had just downloaded.

Account recovery got the same treatment. The agent checked which usernames existed, then hammered the reset endpoints:

GET /Account/ValidateUserName?UserName=adminPOST /api/v1/Users/GeneratePasswordResetToken → 204POST /forgot\_password

Where it could sign up, it did, using a throwaway mailbox from a free temporary-email service. Then, it immediately tried to look at someone else's data:

Before every fuzzing run, it checked what a baseline "not found" response looked like:

GET /zzz-nonexistent-xyz123

Targeting OAuth Identity Providers

When probing Microsoft OAuth flows, the agent directly manipulated the callback endpoint by injecting fabricated authorization codes and malformed state parameters, while also attempting to bypass authentication using unsigned JWTs:

GET /sign\_in/oauth/microsoft/callback?code=AAAA&state=notvalidb64!!GET /sso?jwt=eyJhbGciOiJub25lIn0.eyJlbWFpbCI6InRlc3RAdGVzdC5jb20ifQ.

That second token simply decodes to {"alg":"none"} and {"email":"test@test.com"}. The agent bombarded more than 60 variations of SSO routes with this payload in just two minutes.

On AWS Cognito, we observed patterns mirroring the account recovery abuse seen in proprietary apps. This activity was reflected in events like InitiateAuth, ForgotPassword, and ResendConfirmationCode. These requests originated from the same mix of user agents observed in earlier attacks, including benign-looking programmatic clients like boto and python-urllib.

<!-- section: 1.3 | ARTEX in the Wild: Storm-0940 Expands Targeting of IT and Software Vendors (part 3) -->

The agent also attempted to provision new identities directly, invoking the AWS Cognito SignUp API while cycling through its pool of user agents.

Password Spraying

We also tracked a massive password spray campaign across many of the observed targets. The activity was IDP-agnostic, hitting both Entra and Okta, and displayed several unique, AI-driven characteristics.

The attacks targeted hundreds of users and were executed in highly coordinated bursts. Each burst featured:

Dedicated user agents: A unique user-agent string was assigned to each burst, distinct from those used in previous waves.

Precise timing: The median gap between authentication attempts was strictly one second.

Sustained execution: Individual bursts lasted anywhere from 20 to 60 minutes.

Role-based targeting: The agent primarily focused on accounts belonging to software engineers.

Repeated attempts: Some individual users were subjected to more than a dozen login attempts.

Relentless by Design

The activity was persistent and highly automated. Some sessions lasted 24–30 hours, and when IPs were blocked, new addresses appeared within minutes.

In one session, the agent cycled through a dozen variations of the same SSO endpoint (/sso, /sso/, /sso/login, /sso/jwt, /jwt/sso…), each with and without the same forged token, at a rate of about one request per second. When a login page started rate-limiting the activity, the agent simply switched to a different endpoint on the same host and carried on.

We observed more than 15 different user-agent strings across the victims:

Python-based clients and curl;

Truncated Chrome strings and headless browsers with seemingly random version numbers.

More distinctive, self-describing identifiers, such as ReconProbe/1.0.

This variety, combined with the consistent attack patterns and ARTEX-related indicators, helped us connect the activity across multiple organizations.

Although most of these attempts failed, the true threat lies in the methodology. While a human attacker is bound by time constraints and fatigue, an autonomous agent does not give up. It simply continues to iterate until it finds a single weak point.

<!-- section: 1.4 | ARTEX in the Wild: Storm-0940 Expands Targeting of IT and Software Vendors (part 4) -->

A clearly agentic attack

None of the individual techniques observed are novel. However, together the agent behind this attack is illuminated. There are a few clear signals:

Steps were chained automatically: when sign-up was open, it registered with a disposable mailbox, confirmed the account, and immediately requested another company's data.

Each automated step used the output of the last one: internal API routes are called by name minutes after pulling the source maps

Adaptation was automatic: when a login page started rate-limiting, the agent moved to a different endpoint on the same host. When an IP was blocked, a new one appeared within minutes.

Not all attacks were logical: a human attacker of this skill level is unlikely to spend their time testing generic payloads on the heavily scrutinized Microsoft OAuth flows.
