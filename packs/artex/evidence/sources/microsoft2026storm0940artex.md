---
type: cti-source
source_kind: web-clipping
citekey: microsoft2026storm0940artex
short_name: "Microsoft: Storm-0940 uses ARTEX in ConnectWise supply-chain compromise (2026)"
title: "AI-driven, large-scale nation-state campaign using ARTEX enables supply chain compromise"
publisher: "Microsoft Threat Intelligence"
authors: ["Microsoft Threat Intelligence"]
published: "2026-10-21"
report_type: "incident report"
period_covered: "September to October 2026 (Storm-0940 ARTEX activity; password spray 10-14 October 2026; ConnectWise downstream access from 15 October 2026)"
source: "https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/"
clipped: "2026-11-06"
clipper_published: "2026-10-21"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["aerospace and defense", "automotive", "chemicals", "energy", "financial services", "government", "legal", "manufacturing", "media", "military", "semiconductor", "software", "technology", "think tanks and non-profits", "managed service / cloud backup supply chain (ConnectWise customers)"]
regions: ["global (\"hundreds of organizations globally\")", "multiple geographic regions (other ARTEX users)", "South Korea (relayed public reporting on Korean financial institutions)"]
threat_actors: ["Storm-0940", "unnamed threat actors using ARTEX (Korean financial institution breaches; multiple geographic regions)"]
malware_tools: ["ARTEX", "Python-urllib/3.12 (user agent)", "python-requests/2.31.0 and python-requests/2.34.2 (user agents)", "curl/7.88.1 (user agent)", "azure-toolkit/1.0 (user agent)"]
vulnerabilities: []
protocols_technologies: ["Microsoft 365", "Exchange Online", "Microsoft Graph", "Microsoft Entra ID service principals", "OAuth multi-tenant applications", "Azure Key Vault", "ConnectWise Cloud Backup", "ConnectWise - MS Teams", "ConnectWise - MS Graph", "Next.js", "Go"]
tags: ["clippings", "attribution", "storm-0940", "china-nexus", "supply-chain", "victimology", "oauth-abuse", "microsoft-graph", "persistence", "cloud", "connectwise", "password-spraying", "infrastructure", "initial-access", "speed", "agentic-ai", "privilege-escalation", "artex", "tool-architecture", "autonomy", "multi-actor", "tradecraft"]
key_findings: 6
quotes_verified: "31/31 quotes in this brief matched verbatim at the cited location (2026-11-06)"
status: draft
brief_created: 2026-11-06
---
# Agent brief: AI-driven, large-scale nation-state campaign using ARTEX enables supply chain compromise

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [microsoft2026storm0940artex, §N] or "microsoft2026storm0940artex.md, §N", and give the URL (https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** Microsoft Threat Intelligence · **Author:** Microsoft Threat Intelligence · **Published:** 2026-10-21 · **Clipped:** 2026-11-06 · **Type:** incident report · **URL:** https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/

## One-line takeaway

Microsoft attributes the October 2026 ConnectWise Cloud Backup supply-chain compromise to China-state aligned Storm-0940, which used the open-source agentic AI framework ARTEX to run password spraying, OAuth application abuse and Microsoft Graph follow-on activity at machine speed across hundreds of organisations.

## Summary

Microsoft assesses that Storm-0940, a China-state aligned actor active since 2021 with no known industry aliases, was responsible for the ConnectWise supply-chain compromise of a multi-tenant application disclosed in October 2026. From as early as September 2026 the actor used ARTEX, an open-source multi-agent LLM penetration testing framework, to automate attacks on hundreds of organisations worldwide across sectors including defence, energy, government, finance and technology. ARTEX did not give the actor new tradecraft: it sped up the actor's usual password spraying and OAuth application abuse. Between 10 and 14 October 2026 one Storm-0940 IP ran a password spray against 327 accounts at eight organisations (151,000+ failures, no successes). That same IP later appeared in ConnectWise's own indicators. After taking control of ConnectWise cloud application identities, ARTEX tried to sign in to more than 2,250 tenants; in some, the AI agents went on to Graph reconnaissance, credential changes and privileged role changes, and Key Vault secret reads. Some attacks reached privileged cloud access in under three hours. Microsoft stresses most targeting failed and that authentication alone does not prove data access. The blog also describes ARTEX's architecture and notes other actors across multiple regions use it.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. Microsoft assesses that Storm-0940, a China-state aligned actor with no known industry aliases, was responsible for the ConnectWise supply-chain compromise and used ARTEX from as early as September 2026 to automate attacks on hundreds of organisations globally.

- **Evidence status:** Partially supported · **Sections:** §1, §2 · **Section:** AI-driven, large-scale nation-state campaign using ARTEX enables supply chain compromise; What's happening
- **Detail:** This is Microsoft's primary attribution of the ConnectWise Cloud Backup compromise. Storm-0940 has been active since 2021 and targets many industries for data theft; the blog lists 14 targeted sector groups but gives no country breakdown.
- **Source's confidence language:** "Microsoft assesses" (no confidence level stated)
- **Supporting:**
  - "Microsoft assesses that Storm-0940 was responsible for the recently disclosed ConnectWise supply chain compromise of a multi-tenant application." (§1) — Microsoft's attribution statement for the ConnectWise compromise
  - "Storm-0940 is a China-state aligned actor (with no known industry aliases) that has been active since 2021 and targets organizations across multiple industries for data theft." (§2) — Actor profile: state alignment, no aliases, active since 2021
  - "These include aerospace and defense, automotive, chemicals, energy, financial services, government, legal, manufacturing, media, military, semiconductor, software, technology, and think tanks and non-profits." (§2) — Sectors targeted in the ARTEX-driven campaign
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** attribution, storm-0940, china-nexus, supply-chain, victimology

### F2. After the unauthorised access to ConnectWise Cloud Backup, Storm-0940 used ARTEX to attempt to sign in to more than 2,250 tenants, and in some environments the AI agents went on to Graph reconnaissance, credential changes and privileged role changes.

- **Evidence status:** Partially supported · **Sections:** §3, §5, §9, §11 · **Section:** What is ARTEX?; Downstream customer access
- **Detail:** The agents abused the existing trust of compromised ConnectWise application identities to authenticate without interactive user sign-in. Microsoft found follow-on activity in multiple customer environments, including bulk Key Vault secret reads, but stresses this does not by itself show data access.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Following the unauthorized access, Storm-0940 used ARTEX to attempt to sign-in to more than 2,250 tenants." (§3) — Scale of ARTEX-driven downstream sign-in attempts
  - "In some of these environments, the AI agents (on behalf of the threat actor) progressed beyond authentication to Microsoft Graph and directory operations, including reconnaissance, application credential modifications to establish persistence, and changes involving identities, groups, and privileged roles." (§5) — Follow-on actions performed by the AI agents
  - "There, they enumerated cloud resources and read secrets at scale across multiple Azure Key Vaults. Key enumeration and a key-unwrapping operation were also observed." (§11) — Key Vault secret access in downstream environments
- **Contradicting / qualifying:**
  - "Although Microsoft identified Storm-0940-initiated authentication and follow-on activity in multiple customer environments, the presence of an affected application or successful threat actor authentication does not necessarily indicate that customer data was accessed or exfiltrated." (§1) — Authentication does not prove data access or exfiltration
  - "The presence of an affected application, or even successful authentication, does not necessarily indicate unauthorized data access or data exfiltration." (§5) — Repeats the caveat on data access
- **Tags:** supply-chain, oauth-abuse, microsoft-graph, persistence, cloud, connectwise

### F3. Between 10 and 14 October 2026, Storm-0940 infrastructure at 144.172.64[.]99 ran an automated cross-tenant password spray against 327 accounts at eight organisations, with no successful authentication observed.

- **Evidence status:** Supported · **Sections:** §4, §5 · **Section:** Password Spraying; Downstream customer access
- **Detail:** Microsoft links this spray to the ConnectWise compromise through infrastructure overlap: public reports on 15 October and ConnectWise's 16 October advisory cited the same 144.172.64.x range and the exact same IP.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Between October 10 and 14, 2026, Storm-0940 infrastructure at 144.172.64[.]99 conducted an automated cross-tenant password-spray campaign targeting 327 accounts across eight organizations to gain access to Microsoft 365 and Exchange Online." (§4) — Dates, infrastructure, targets and scale of the spray
  - "An advisory from the affected cloud backup vendor posted on October 16 shared later additional indicators with one IP address matching exactly the 144.172.64[.]99 infrastructure responsible for the earlier password-spray campaign." (§5) — Exact IP overlap linking spray to ConnectWise compromise
- **Contradicting / qualifying:**
  - "Despite the scale, no successful authentication, token issuance, Graph call, or directory change was observed." (§4) — Spray itself produced no observed access
- **Tags:** password-spraying, infrastructure, initial-access, connectwise

### F4. Some Storm-0940 ARTEX-driven attacks reached privileged access to an organisation's cloud infrastructure in under three hours from initial targeting, though most targeting was not successful.

- **Evidence status:** Asserted only · **Sections:** §1, §2 · **Section:** What's happening
- **Detail:** Microsoft's argument is that AI agents compress time to objective: they generate many alerts, but defenders have little time to respond. It reports privileged cloud persistence at "many organizations" without giving a count.
- **Source's confidence language:** not stated
- **Supporting:**
  - "Several of these Storm-0940 ARTEX-driven attacks have resulted in the actor obtaining privileged access to an organization’s cloud infrastructure – including multiple instances where the time from initial targeting to privileged access was less than 3 hours." (§2) — Speed from targeting to privileged access
  - "However, the speed of the activity allows very little time for Defenders to respond to those alerts and remediate the actor’s access in a coordinated fashion." (§2) — Operational effect of machine-speed activity on defenders
- **Contradicting / qualifying:**
  - "While the majority of the targeting wasn’t successful, Storm-0940 achieved privileged cloud persistence at many organizations in a brief time." (§2) — Most targeting failed; success count not given
- **Tags:** speed, agentic-ai, privilege-escalation, cloud

### F5. ARTEX is an open-source, multi-agent LLM penetration testing framework, written in Go with a Next.js frontend, that can use any AI model and runs an autonomous test from reconnaissance through data exfiltration with little human interaction.

- **Evidence status:** Asserted only · **Sections:** §3 · **Section:** What is ARTEX?
- **Detail:** The interface defaults to English but can switch to Korean, Mandarin, Spanish or Japanese, and agents record discovered assets and vulnerabilities in a graph. Microsoft says actors across multiple regions use ARTEX and relays public reporting on breaches of Korean financial institutions; it does not name the model Storm-0940 used.
- **Source's confidence language:** not stated
- **Supporting:**
  - "ARTEX is an open-source penetration testing framework that can use any AI model to automate a variety of offensive security workflows." (§3) — Tool definition and model-agnostic design
  - "The ARTEX framework is a multi-agent LLM system written in GO with a Next.js frontend. While the UI and generated output default to English, the framework can be switched to Korean, Mandarin, Spanish, or Japanese." (§3) — Architecture, languages and interface options
  - "ARTEX is a system of LLM-driven agents that run an autonomous penetration test from reconnaissance through data exfiltration with little needed human interaction." (§3) — Scope of autonomy across the kill chain
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** artex, tool-architecture, agentic-ai, autonomy, multi-actor

### F6. ARTEX accelerated Storm-0940's existing tradecraft rather than adding new techniques: password spraying, internet-facing application exploitation and adding credentials to OAuth applications were already its methods, and ARTEX pushed them to machine speed.

- **Evidence status:** Supported · **Sections:** §2, §3 · **Section:** What's happening; What is ARTEX?
- **Detail:** Microsoft describes the actor's historical playbook and says OAuth application abuse is typical for it; ARTEX was used to accelerate scanning, reconnaissance, spraying and OAuth abuse at downstream victims.
- **Source's confidence language:** not stated
- **Supporting:**
  - "The actor has historically gained initial access using password spraying and exploitation of internet-facing applications, before using compromised accounts to move through targeted environments." (§2) — Pre-ARTEX initial access tradecraft
  - "In cloud environments, the actor has also established persistence by adding credentials to existing OAuth applications, allowing continued access to Microsoft 365 resources." (§2) — Pre-ARTEX OAuth persistence tradecraft
  - "While OAuth application abuse is a typical part of Storm-0940’s toolset, in this case the actor used ARTEX to accelerate the activity to machine speed." (§3) — ARTEX framed as an accelerant of existing methods
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** tradecraft, oauth-abuse, password-spraying, storm-0940, agentic-ai

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Tenants ARTEX attempted to sign in to after ConnectWise access | more than 2,250 | §3 | "Following the unauthorized access, Storm-0940 used ARTEX to attempt to sign-in to more than 2,250 tenants." |
| Password-spray failed logons and peak rate | 151,000+ failures; peak 2,900 per minute on 11 October; 111,000+ in one day | §4 | "During this large campaign, Microsoft telemetry captured 151,000+ failed logon events, with activity peaking on October 11 at 2,900 failures per minute and concentrating more than 111,000 failures into a single day." |
| Heavily targeted accounts and lockout share | 48 accounts with more than 1,000 failures; nearly 98% lockouts | §4 | "48 accounts received more than 1,000 failures, and lockout responses represented nearly 98% of all activity." |
| Password-spray scope | 327 accounts across eight organisations | §4 | "Between October 10 and 14, 2026, Storm-0940 infrastructure at 144.172.64[.]99 conducted an automated cross-tenant password-spray campaign targeting 327 accounts across eight organizations to gain access to Microsoft 365 and Exchange Online." |
| Fastest time from targeting to privileged access | less than 3 hours | §1 | "Several of these Storm-0940 ARTEX-driven attacks have resulted in the actor obtaining privileged access to an organization’s cloud infrastructure – including multiple instances where the time from initial targeting to privileged access was less than 3 hours." |

## Entities and where they appear

- **Threat actors:** Storm-0940 — §1, §2, §3, §4, §5; unnamed threat actors using ARTEX (Korean financial institution breaches; multiple geographic regions) — §3
- **Malware and tools:** ARTEX — §1, §2, §3; Python-urllib/3.12 (user agent) — §15; python-requests/2.31.0 and python-requests/2.34.2 (user agents) — §15; curl/7.88.1 (user agent) — §15; azure-toolkit/1.0 (user agent) — §15
- **Attack techniques named:** T1595 Active Scanning; T1078.004 Valid Accounts: Cloud Accounts; T1195 Supply Chain Compromise; T1199 Trusted Relationship; T1098.003 Account Manipulation: Additional Cloud Roles; T1098.001 Account Manipulation: Additional Cloud Credentials; T1528 Steal Application Access Token; T1555.006 Cloud Secrets Management Stores; T1087.004 Account Discovery: Cloud Account; T1580 Cloud Infrastructure Discovery
- **Protocols and technologies:** Microsoft 365, Exchange Online, Microsoft Graph, Microsoft Entra ID service principals, OAuth multi-tenant applications, Azure Key Vault, ConnectWise Cloud Backup, ConnectWise - MS Teams, ConnectWise - MS Graph, Next.js, Go
- **Sectors:** aerospace and defense, automotive, chemicals, energy, financial services, government, legal, manufacturing, media, military, semiconductor, software, technology, think tanks and non-profits, managed service / cloud backup supply chain (ConnectWise customers)
- **Regions:** global ("hundreds of organizations globally"), multiple geographic regions (other ARTEX users), South Korea (relayed public reporting on Korean financial institutions)

## Section map

| Section | Heading |
|---|---|
| 1 | AI-driven, large-scale nation-state campaign using ARTEX enables supply chain compromise (introduction) |
| 2 | What's happening |
| 3 | What is ARTEX? |
| 4 | Password Spraying |
| 5 | Downstream customer access |
| 6 | Mitigation and protection guidance |
| 7 | Immediate actions |
| 8 | Additional recommendations |
| 9 | Microsoft Defender XDR detections |
| 10 | Microsoft Defender for Cloud Apps detections |
| 11 | Microsoft Defender for Cloud (Microsoft Defender for Key Vault) |
| 12 | Microsoft Security Copilot |
| 13 | Threat intelligence reports |
| 14 | Microsoft Defender XDR Threat analytics (heading only) |
| 15 | Indicators of compromise (IOC) |
| 16 | Advanced hunting |
| 17.1 | Microsoft Defender XDR advanced hunting |
| 17.2 | Microsoft Defender XDR advanced hunting (part 2) |
| 18 | Sentinel hunting queries |
| 19 | MITRE ATT&CK Techniques observed |
| 20 | References |

## Limitations stated by the source

- "Although Microsoft identified Storm-0940-initiated authentication and follow-on activity in multiple customer environments, the presence of an affected application or successful threat actor authentication does not necessarily indicate that customer data was accessed or exfiltrated." (§1)
- "These IPs were seen accessing the Graph API via the compromised apps. However, since they are VPN IPs, it is transient and relevant for investigation on October 15 and 16 in context with compromised applications." (§15)
- "Importantly, the absence of results should not be treated as confirmation that no access occurred; Graph API telemetry should be considered alongside the application permissions and service principal authentication activity identified in the previous hunting steps." (§18)

## Quotes worth keeping

- "Agents are not constrained by factors affecting humans – they can work around the clock, on weekends, and on holidays and attempt multiple breach paths simultaneously..." (§1)
- "In October 2026, public reporting noted that the ARTEX framework was being used by threat actors, such as the personal data breaches targeting Korean financial institutions. Microsoft Threat Intelligence has identified threat actors across multiple geographic regions leveraging the ARTEX framework." (§3)
- "...the AI agents operating on behalf of the threat actor continued to use the same IP range to authenticate to customer environments using the illicit access acquired through these stolen app credentials..." (§5)
- "The activity conducted by the threat actor through the usage of ARTEX framework did not result from a compromise of or a vulnerability in Microsoft corporate systems, products, or services." (§1)
- "During the ConnectWise supply chain compromise, Storm-0940 used ARTEX to accelerate scanning and reconnaissance, password spraying, and OAuth application abuse at downstream victims." (§2)
- "These changes can remain active as a backdoor even after the original compromised application is mediated." (§5)

## Analyst notes (Claude's judgement, not the source's)

My judgement: this is Microsoft's primary attribution and telemetry for Storm-0940 (the spray statistics, 2,250+ tenant figure, sub-three-hour access and IOCs are first-hand), but the ARTEX tool description and the Korean financial institution use are general or relayed from unnamed public reporting, and the ConnectWise disclosure details come from ConnectWise and Huntress. The blog gives no confidence level for the attribution, no victim counts beyond 'hundreds' and 'many', no country breakdown, does not name the LLM or say how much was human-directed versus autonomous beyond 'AI agents operating on behalf of the threat actor', and explicitly says Storm-0940 has no known industry aliases, so it does not itself link Storm-0940 to any other vendor's cluster; any overlap with other vendors' ARTEX actors must come from other sources. The ATT&CK list is Microsoft's as printed and has not been validated.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1 | AI-driven, large-scale nation-state campaign using ARTEX enables supply chain compromise -->

# AI-driven, large-scale nation-state campaign using ARTEX enables supply chain compromise

As early as September 2026, Storm-0940, a China-state aligned actor, used the agentic AI penetration testing framework ARTEX to automate attacks targeting hundreds of organizations globally across a broad range of industries. Several of these Storm-0940 ARTEX-driven attacks have resulted in the actor obtaining privileged access to an organization’s cloud infrastructure – including multiple instances where the time from initial targeting to privileged access was less than 3 hours. Microsoft assesses that Storm-0940 was responsible for the recently disclosed [ConnectWise supply chain compromise](https://lnkd.in/p/gb5GHgpg) of a multi-tenant application.

This activity demonstrates how threat actors are integrating agentic AI into existing offensive security workflows and allows them to scale their operations exponentially. Agents are not constrained by factors affecting humans – they can work around the clock, on weekends, and on holidays and attempt multiple breach paths simultaneously enabling significantly reduced time from selecting a target to achieving objectives, increasing the speed and impact of complex attacks like supply chain compromises.

Storm-0940’s use of ARTEX accelerated the speed of compromised application abuse to authenticate to Microsoft 365 customer environments through applications that had already been granted access. This allowed the threat actor to operate without requiring an interactive user sign-in. In multiple affected environments, Microsoft observed AI-accelerated follow-on activity through Microsoft Graph, including reconnaissance, application credential changes, and attempts to modify privileges that could enable expanded or persistent access. The activity conducted by the threat actor through the usage of ARTEX framework did not result from a compromise of or a vulnerability in Microsoft corporate systems, products, or services.

Although Microsoft identified Storm-0940-initiated authentication and follow-on activity in multiple customer environments, the presence of an affected application or successful threat actor authentication does not necessarily indicate that customer data was accessed or exfiltrated. Microsoft Defender XDR provides detections and hunting queries for suspicious Microsoft Graph activity and activity associated with known threat infrastructure. Customers should review service principal sign-ins, investigate unexpected application credential or privilege changes, and follow ConnectWise’s published containment guidance while preserving relevant evidence for investigation. For a full list of detections please see the detections section.

<!-- section: 2 | What’s happening -->

## What’s happening

Storm-0940 is a China-state aligned actor (with no known industry aliases) that has been active since 2021 and targets organizations across multiple industries for data theft. The actor has historically gained initial access using password spraying and exploitation of internet-facing applications, before using compromised accounts to move through targeted environments. In cloud environments, the actor has also established persistence by adding credentials to existing OAuth applications, allowing continued access to Microsoft 365 resources. The actor has used these applications to access and exfiltrate email and other data through Microsoft Graph.

As early as September 2026, Storm-0940 used the agentic AI penetration testing framework ARTEX to automate attacks targeting hundreds of organizations globally across a broad range of industries. These include aerospace and defense, automotive, chemicals, energy, financial services, government, legal, manufacturing, media, military, semiconductor, software, technology, and think tanks and non-profits. During the ConnectWise supply chain compromise, Storm-0940 used ARTEX to accelerate scanning and reconnaissance, password spraying, and OAuth application abuse at downstream victims.

Several of these Storm-0940 ARTEX-driven attacks have resulted in the actor obtaining privileged access to an organization’s cloud infrastructure – including multiple instances where the time from initial targeting to privileged access was less than 3 hours. When automated with AI, these activities generate a large volume of traffic and log data that may generate alerts. However, the speed of the activity allows very little time for Defenders to respond to those alerts and remediate the actor’s access in a coordinated fashion. Storm-0940’s activity illustrates how a threat actor with a broad target set can use an agentic AI tool and privileged authentication material to quickly attempt to compromise many organizations. While the majority of the targeting wasn’t successful, Storm-0940 achieved privileged cloud persistence at many organizations in a brief time.

<!-- section: 3 | What is ARTEX? -->

## What is ARTEX?

ARTEX is an open-source penetration testing framework that can use any AI model to automate a variety of offensive security workflows. The ARTEX framework is a multi-agent LLM system written in GO with a Next.js frontend. While the UI and generated output default to English, the framework can be switched to Korean, Mandarin, Spanish, or Japanese. ARTEX is a system of LLM-driven agents that run an autonomous penetration test from reconnaissance through data exfiltration with little needed human interaction. The agents then accumulate the discovered assets and vulnerabilities into a graph during the penetration test. In October 2026, public reporting noted that the ARTEX framework was being used by threat actors, such as the personal data breaches targeting Korean financial institutions. Microsoft Threat Intelligence has identified threat actors across multiple geographic regions leveraging the ARTEX framework.

ConnectWise published an [initial advisory](https://status.connectwise.com/pages/incident/619cf82551fec9053d612f09/6ad263692dc48705ab3da2cb) on October 16, 2026, and subsequently expanded its disclosures and containment guidance. The advisory details ConnectWise’s investigation of attempted unauthorized access associated with Cloud Backup. Following the unauthorized access, Storm-0940 used ARTEX to attempt to sign-in to more than 2,250 tenants. While OAuth application abuse is a typical part of Storm-0940’s toolset, in this case the actor used ARTEX to accelerate the activity to machine speed.

<!-- section: 4 | Password Spraying -->

### Password Spraying

Between October 10 and 14, 2026, Storm-0940 infrastructure at 144.172.64\[.\]99 conducted an automated cross-tenant password-spray campaign targeting 327 accounts across eight organizations to gain access to Microsoft 365 and Exchange Online. During this large campaign, Microsoft telemetry captured 151,000+ failed logon events, with activity peaking on October 11 at 2,900 failures per minute and concentrating more than 111,000 failures into a single day. The campaign blended broad, low-rate account spraying with sustained, high-volume authentication attempts against selected identities; 48 accounts received more than 1,000 failures, and lockout responses represented nearly 98% of all activity. Despite the scale, no successful authentication, token issuance, Graph call, or directory change was observed.

<!-- section: 5 | Downstream customer access -->

### Downstream customer access

On October 15, immediately after this notable activity, [public reports](https://aka.ms/huntress-cw) of the compromise of the popular cloud backup application ConnectWise started to surface with direct references to indicators of compromise matching the same network range observed for the earlier password-spray campaign (144.172.64.x). An [advisory](https://www.connectwise.com/company/trust/advisories) from the affected cloud backup vendor posted on October 16 shared later additional indicators with one IP address matching exactly the 144.172.64\[.\]99 infrastructure responsible for the earlier password-spray campaign.

Additionally, after acquiring control of the identities of multiple ConnectWise cloud applications, the AI agents operating on behalf of the threat actor continued to use the same IP range to authenticate to customer environments using the illicit access acquired through these stolen app credentials, effectively taking advantage of the already established trust by these apps within a tenant. In some of these environments, the AI agents (on behalf of the threat actor) progressed beyond authentication to Microsoft Graph and directory operations, including reconnaissance, application credential modifications to establish persistence, and changes involving identities, groups, and privileged roles. Microsoft identified multiple customer environments with evidence of follow-on activity, highlighting how a compromised third-party application with high privileges could provide access beyond its originally intended purpose.

The application credential modification made by Storm-0940’s associated agents in the targeted victims’ environments can lead to persistence through other identities, credentials, and cloud services. These changes can remain active as a backdoor even after the original compromised application is mediated. Organizations should examine service principal sign-ins alongside subsequent Microsoft Graph activity, directory changes, and resource access, correlating suspicious events with authorized administrative activity. The presence of an affected application, or even successful authentication, does not necessarily indicate unauthorized data access or data exfiltration.

<!-- section: 6 | Mitigation and protection guidance -->

## Mitigation and protection guidance

Microsoft recommends the following mitigations to reduce the impact of this threat. Check the recommendations card for the deployment status of monitored mitigations.

<!-- section: 7 | Immediate actions -->

### Immediate actions

- Keep affected ConnectWise application connections disabled until ConnectWise provides formal restoration instructions.
- Do not delete enterprise applications as the first response. Preserve configuration and evidence before making irreversible changes.
- Inventory all four application IDs listed in this profile and record the local service-principal Object ID in each tenant.
- Review every Microsoft 365 tenant where the affected applications are currently or were previously installed or authorized, even if the integration is no longer in use. Search by application ID rather than display name.
- Preserve available [Microsoft Entra sign-in and audit records](https://learn.microsoft.com/en-us/entra/architecture/security-operations-applications), Microsoft Purview Audit records, SIEM data, and previously configured Microsoft Graph telemetry. Do not delay urgent containment while waiting for exports.
- Review activity starting from at least October 15, 2026. Where records are available, extend service-principal sign-in review to October 1 and investigate earlier related activity, including failed authentications and volume anomalies.
- Review successful and failed service-principal sign-ins separately. Investigate unfamiliar sources and activity outside expected vendor infrastructure; do not limit review to the published IPs.
- [Review Microsoft Entra audit records](https://learn.microsoft.com/en-us/entra/architecture/security-operations-applications) for application or service-principal credential additions; new applications, service principals, or owners; app-role assignments and consent grants; privileged role assignments; and changes to users, groups, authentication methods, or Conditional Access. On confirmed suspicious activity, revoke unnecessary permissions and rotate credentials.
- Review [Microsoft 365 audit records](https://learn.microsoft.com/en-us/purview/audit-log-activities) to look for reconnaissance activities like listing directories, permissions, and approvals coming from unusual IPs.
- Review Microsoft 365 audit records for unusual mail or file access, downloads, forwarding, inbox or transport rules, delegated mailbox permissions, and related resource activity.
- Preserve evidence, then have an appropriately authorized responder remove confirmed unauthorized credentials, grants, owners, assignments, and identities.

<!-- section: 8 | Additional recommendations -->

### Additional recommendations

- Threat actor misuse of AI accelerates risk across enterprise environments by amplifying existing threats such as exploitation of vulnerabilities, phishing, malware threats, and insider activity. To help organizations stay ahead of AI-enabled threat activity, Microsoft has introduced the [Security Dashboard for AI](http://ai.security.microsoft.com/). The dashboard provides users with a unified view of AI security posture by aggregating security, identity, and data risk across [Microsoft Defender](https://www.microsoft.com/security/business/microsoft-defender), [Microsoft Entra](https://www.microsoft.com/security/business/microsoft-entra), and [Microsoft Purview](https://www.microsoft.com/security/business/microsoft-purview). This allows organizations to understand what AI assets exist in their environment, recognize emerging risk patterns, and prioritize governance and security across AI agents, applications, and platforms. To learn more about the Microsoft Security Dashboard for AI see: [Assess your organization’s AI risk with Microsoft Security Dashboard for AI (Preview)](https://learn.microsoft.com/security/security-for-ai/security-dashboard-for-ai).
- Enable [threat protection for AI services](https://learn.microsoft.com/azure/defender-for-cloud/ai-onboarding) in [Microsoft Defender for Cloud](https://www.microsoft.com/security/business/cloud-security/microsoft-defender-cloud) to identify threats to generative AI applications in real time and for assistance in responding to security issues.
- Apply least privilege to multi-tenant application permissions and consent grants.
- Monitor credential additions, privilege assignments, and anomalous app-only activity, especially to applications with high privileged permissions and scopes.
- Verify that vendor credential rotation and any tenant-level remediation eliminated remaining unauthorized access.

Assess the operational effect on backup and restore workflows and follow current ConnectWise restoration guidance.

<!-- section: 9 | Microsoft Defender XDR detections -->

### Microsoft Defender XDR detections

Microsoft Defender XDR customers can refer to the list of applicable detections below. Microsoft Defender XDR coordinates detection, prevention, investigation, and response across endpoints, identities, email, and apps to provide integrated protection against attacks like the threat discussed in this blog.

Customers with provisioned access can also use [Microsoft Security Copilot in Microsoft Defender](https://learn.microsoft.com/en-us/defender-xdr/security-copilot-in-microsoft-365-defender) to investigate and respond to incidents, hunt for threats, and protect their organization with relevant threat intelligence.

| **Tactic**  | **Observed activity**  | **Microsoft Defender coverage (Alert title)** | 
| Discovery | Unusual behavior attributes were observed from Graph API activity originating from associated ConnectWise Application. | Unusual Microsoft Graph activity associated with Compromised ConnectWise Application | 
| Privilege Escalation Persistence Initial Access/Valid Accounts | An application assigned itself to a high privilege role through an Add member to a roles operation. No prior self-assignment to that role was observed for the same application in the preceding seven days. | Application self-assigned Global Administrator role | 
| Discovery | Graph API activity for the user originated from an active, production Microsoft Threat Intelligence Center IP indicator. | Graph API activity from a Microsoft threat intelligence IP address | 
| Valid Accounts | A user sign-in from a nation-state threat actor infrastructure has been detected from this account. A threat actor might have compromised the user account to gain unauthorized access and conducted other malicious activities in your system. Investigate promptly to mitigate security risks. | Suspicious sign-in from verified nation-state threat actor infrastructure | 
| Steal Application Access Token | A sign-in was observed from a known threat actor IP address. We recommend promptly investigating this alert, as a threat actor might already be using the stolen credentials to move laterally in the network. | Malicious sign-in from known threat actor IP address | 

<!-- section: 10 | Microsoft Defender for Cloud Apps detections -->

### Microsoft Defender for Cloud Apps detections

| **Tactic**  | **Observed activity** | **Microsoft Defender coverage (Alert title)** | 
| Persistence | An application or service principal was granted a highly privileged app role. | Suspicious addition of app role assignments to service principal | 
| Collection | High-volume mailbox access by an OAuth app after a suspicious role grant. | Suspicious mail access activity by OAuth application following role assignment | 
| Collection | A suspicious OAuth app that was added recently started accessing the Teams Messages folder using an email client. | Newly added OAuth application accessing Teams Messages folder via email client | 
| Credential Access | An OAuth application activity from an uncommonly visited ISP has been observed, indicating potential suspicious behavior. | OAuth application activity from an uncommonly visited ISP | 
| Exfiltration | OAuth applications seen performing extensive Microsoft Graph SharePoint enumeration activities shortly after application creation or modification events | Suspicious OAuth application created from a risky user context performing graph SharePoint enumeration | 
| Privilege Escalation | Risky permissions that enable user to act as other entities or escalate to Global Admin provided to Service Principal | High-privilege application roles assigned to a service principal | 
| Persistence | A service principal added an application role assignment to itself | Suspicious addition of application role assignments by service principal to itself | 

<!-- section: 11 | Microsoft Defender for Cloud (Microsoft Defender for Key Vault) -->

### Microsoft Defender for Cloud (Microsoft Defender for Key Vault)

| **Tactic**  | **Observed activity**  | **Microsoft Defender coverage (Alert title)** | 
| Persistence | The threat actor compromised a multi-tenant application that Azure customers had granted access to their environments. Using that application’s trusted access and existing permissions, the actor reached downstream customer environments. There, they enumerated cloud resources and read secrets at scale across multiple Azure Key Vaults. Key enumeration and a key-unwrapping operation were also observed. | KV\_AccountVolumeAccessDeniedAnomaly | 

<!-- section: 12 | Microsoft Security Copilot -->

### Microsoft Security Copilot

Security Copilot customers can use the standalone experience to [create their own prompts](https://learn.microsoft.com/copilot/security/prompting-security-copilot#create-your-own-prompts) or run the following [prebuilt promptbooks](https://learn.microsoft.com/copilot/security/using-promptbooks) to automate incident response or investigation tasks related to this threat:

- Incident investigation
- Threat actor profile
- Threat Intelligence 360 report based on MDTI article

Note that some promptbooks require access to plugins for Microsoft products such as Microsoft Defender XDR or Microsoft Sentinel.

<!-- section: 13 | Threat intelligence reports -->

### Threat intelligence reports

Microsoft customers can use the following reports in Microsoft products to get the most up-to-date information about the threat actor, malicious activity, and techniques discussed in this blog. These reports provide intelligence, protection information, and recommended actions to prevent, mitigate, or respond to associated threats found in customer environments.

<!-- section: 14 | Microsoft Defender XDR Threat analytics -->

### Microsoft Defender XDR Threat analytics

<!-- section: 15 | Indicators of compromise (IOC) -->

### Indicators of compromise (IOC)

| **Indicator** | **Type** | **Description** | 
| **144.172.64\[.\]128** | **IP** | **These IPs were seen performing Sign-ins and Graph API activity in customer environments of ConnectWise apps.** | 
| **144.172.64\[.\]99** | **IP** |  | 
| **144.172.64\[.\]60** | **IP** |  | 
| **187.15.88\[.\]186 187.15.90\[.\]217 187.15.89\[.\]186** | **IP** | **These IPs were seen accessing the Graph API via the compromised apps. However, since they are VPN IPs, it is transient and relevant for investigation on October 15 and 16 in context with compromised applications.** | 
| **Python-urllib/3.12** | **User Agent** | **These user agents were seen performing Sign-ins and Graph API activity on customer environments using ConnectWise apps.** | 
| **python-requests/2.31.0** | **User Agent** |  | 
| **python-requests/2.34.2** | **User Agent** |  | 
| **curl/7.88.1** | **User Agent** |  | 
| **azure-toolkit/1.0** | **User Agent** |  | 

<!-- section: 16 | Advanced hunting -->

# Advanced hunting

**NOTE**: The following sample queries let you search for a week’s worth of events. To explore up to 30 days’ worth of raw data to inspect events in your network and locate potential indicators related to this campaign for more than a week, go to the **Advanced Hunting** page > **Query** tab, select the calendar dropdown menu to update your query to hunt for the **Last 30 days**.

<!-- section: 17.1 | Microsoft Defender XDR advanced hunting -->

### Microsoft Defender XDR advanced hunting

**1- OAuthAppInfo → Is the affected app present, enabled, and what permissions does it hold?**

Start with OAuthAppInfo to determine whether any of the affected ConnectWise applications are present in the tenant and understand the access they have been granted. The query identifies the application and its tenant-specific service principal, whether it is enabled, its privilege level, consent information, and the individual permissions assigned to it.

This establishes the customer’s potential exposure and gives investigators the ServicePrincipalId needed for further hunting. A match does not mean the application was abused, only that it is present and potentially had access, so the next step is to determine whether the service principal was actually used. [Run query](https://security.microsoft.com/v2/advanced-hunting?query=H4sIAB9_1moAA62UW2vbQBCFz3Oh_0HkqYa4UXxpbEoe0hRK6C1glz6UPsi2krixY2E5bgP98f1mJIOtyI6Cy7IrzeycmbM7MztRrIWOgnPNdMeINUT-rrFS_s-UMFKdaqQHdiNN2RnqlX7opV6Ay8aB2gr1BkSojq7UVd2lLoi6WqAj1jpySw0N-Iuw7Pp-qCa2LUYE4kCHOmKU8wnQT9i5x2OgdyCGukVKCmwaHieEVVPHHtmidpxXy1meOIdGzquN3EVvFh10bWcUPsmmzvysHmsf2W4nLTAJYRo7hyExLOqAGAP0xuQYfid-L3YHpmui7aAzFl34GZ8GcnUmHzQHm-jGmQQ-_icPY9Hj1h_00WvhFv-XWM3hY7zmLs9cjsiWsfipmt6it_-vVNU9ezd5dV2AusLe9v7qN3rzYWd6bGlZH2MfUIG7K7aW-5tqyWli_UEbYT1ydhZh6oiU1fyclmrT3IvhF6yGX89vGeaL10GMxwVyyjp3ztdwLrN_XapdeamR9_WIfb_pa-_a7KzV4zzGvneLhCxF5LN6TMvEPnENX4xShu3DKtn7LldeqkS89AhL5oRd4_yJuWROnsViu5cii2_gIrfpeccsqPn0GbHK8av6T0DM9CvvkvW4WSZWOd_kVNZ5mxY957L0FyDOz3vH_9j7bFKCyDytcyxmY_udbVpegD3D_9Rjnuedat1pPVqMu6u7qlfgfpXzVD9V6bcqVZPl3N7eUf4SD-AfaDPXAd-UXB1ueQt3nSRwz4b-B4d38586CAAA&timeRangeId=day)

```
let ConnectWiseApps = dynamic([
    "506e08f9-6e9a-4da4-942b-a099a03644ae", // ConnectWise Cloud Backup
    "24205314-2b89-4e07-a2a4-579e898a5640", // ConnectWise - MS Teams
    "0de14c77-b9b0-4137-9360-34878a929827" // ConnectWise - MS Graph 
]);
OAuthAppInfo
| where OAuthAppId in (ConnectWiseApps)
| mv-expand Permission = Permissions
| extend
    PermissionName = tostring(Permission.PermissionName),
    TargetApp = tostring(Permission.TargetAppDisplayName),
    TargetAppId = tostring(Permission.TargetAppId),
    PermissionType = tostring(Permission.PermissionType),
    PermissionPrivilegeLevel = tostring(Permission.PrivilegeLevel),
    UsageStatus = tostring(Permission.UsageStatus)
| project
    AppName,
    OAuthAppId,
    ServicePrincipalId,
    AppStatus,
    PrivilegeLevel,
    IsAdminConsented,
    PermissionName,
    PermissionType,
    PermissionPrivilegeLevel,
    TargetApp,
    TargetAppId,
    UsageStatus
| order by AppName asc, PermissionPrivilegeLevel desc
```
**2 – EntraIdSpnSignInEvents + GraphAPIAuditEvents → Did the service principal authenticate, and what Microsoft Graph activity followed?**

Use this query to investigate service-principal sign-ins and Microsoft Graph API activity associated with the identified ConnectWise applications and suspicious IP addresses, starting October 13, 2026.

The query combines both event types into a chronological view, helping defenders identify suspicious authentication and related Graph operations, including potential credential changes, privilege modifications, and unusual resource access. Remove the IP filter for broader hunting. Results require further correlation, as authentication alone does not establish compromise. [Run query](https://security.microsoft.com/v2/advanced-hunting?query=H4sIAGeB1moAA8VVbWvTUBQ-nwX_w2WfOljWNE1fgijMrUgRZawDP4gf0uZqo1kbmqgM9uN9zpMuW5NoIg7k0tyX8_ac555zm4iVXIwsMO_kh8SywuoS61g2WMeSSoKTuUSSQe8lfpHcQhbKDbV78lGeyzPpm2Icwdcl9C9kIEdyIn0MI29hsZWf-P45VohoGqvZoweP5h88fpJjecFVwrz7Zk7PG8jVNsTZFtYZ8mzLciA-xinmCXCdypi7sbhl1urbNHjv4ifAeAo_A6yn8NTmp8qMkXPINhgWmrl8gEWG9RkYTTvxMwITY1i4iP8Z2TjcBbBwgCzC7GMV4OvJEqsQmgHlrgyJ3sfaliw041GcCSTf4dHIa1is5Bt2aQWNxzguUA3JlMOoU-LyiXJCDN4e1wj7AOeqMcXZiIjcVjQOfu9Qj0ausVd2sgoSF0gtMawQQ6MuEWOJc0UyAL4JeRmylhzMPhBMiCIAPsXjYd8dyRvccQhG1kRi9uMpkSiOBXi_RVfGvAGDWgsRNyeyHfdb7rUfDytuBp2cGLVPF0C6wTeWL5i1WmfobEudgss7dP2aXi15jsGyhSwn36m8YnVqdWslF9Ieb99DJg4yc_kdAkHdX1HhSdkhMfmds75ivja9lt5o8qq9dwYfEfcZ39J7b797g47L-71hDhv2pda6zqpl6E3fPYtohtwmnFdErpIct2LQgTv6Ubs1EVjqNeXaxHKXF_Yho27_Jv87v5Q2X_e3-LhL6zV1ciBvrpEuOpr5oV4bs--JwP6lVRFH-b0msyHZdZBRynxjMKa2hkw9eDJk5dCX3smy5Mnwn_gxlisypfe2o48L9oPmHuJumvFXbeq81DvmUD7D-Y6dohUU1SKcU6a2SYX_4vb7RuXR_nVasorq9641lAHhLw9EKqEoCQAA&timeRangeId=SetInQuery)

```
let Apps = dynamic([
    "506e08f9-6e9a-4da4-942b-a099a03644ae",
    "24205314-2b89-4e07-a2a4-579e898a5640",
    "0de14c77-b9b0-4137-9360-34878a929827"   
]);
let IPs = dynamic(["144.172.64.60", "144.172.64.99", "144.172.64.128"]);
union kind=outer
    (EntraIdSpnSignInEvents
     | extend EventType = "Sign-in"),
    (GraphAPIAuditEvents
     | extend EventType = "Graph API", IPAddress = IpAddress)
| where Timestamp >= datetime(2026-10-13)
| where ApplicationId in (Apps)
| where IPAddress in (IPs) // Comment out for broader hunting
| project-away IpAddress
| order by Timestamp asc
```
**3 – Bulk Key Vault secret reads by a single identity across multiple vaults**

<!-- section: 17.2 | Microsoft Defender XDR advanced hunting (part 2) -->

```
CloudKeyVaultEvents
| where Timestamp > ago(14d)
| where ActivityName == "SecretGet" and HttpStatusCode == 200
| summarize SecretGets = count(), VaultCount = dcount(AzureResourceId),
   IPs = make_set(IPAddress, 20)
   by bin(Timestamp, 15m), AccountObjectId, AccountTenantId
| where SecretGets >= 20 and VaultCount >= 3
```
**4 – Key Vault, Storage and ARM activity from the IOC IPs**

```
let IPs = dynamic(["144.172.64.128","144.172.64.60","144.172.64.99"]);
union
 (CloudKeyVaultEvents | where IPAddress in (IPs) | extend Source = "KeyVault", Operation = ActivityName),
 (CloudStorageAggregatedEvents | where IPAddress in (IPs) | extend Source = "Storage", Operation = tostring(OperationNamesList)),
 (CloudAuditEvents | where IPAddress in (IPs) | extend Source = "ARM", Operation = OperationName)
| where Timestamp > ago(30d)
| project Timestamp, Source, IPAddress, Operation, AzureResourceId
| order by Timestamp asc
```
<!-- section: 18 | Sentinel hunting queries -->

### Sentinel hunting queries

**1-SigninLogs → Did a service principal authenticate, from where, and against what resource?**

Use SigninLogs to determine whether an affected application identity actually authenticated. This moves the investigation from potential exposure to observed authentication, allowing defenders to examine the application and service principal alongside the source IP address, geographic information, authentication result, and resource being accessed. Investigators should evaluate these sign-ins against the application’s expected activity and look for unusual source infrastructure, resources, or authentication patterns before pivoting into subsequent Graph activity. [Run query](https://security.microsoft.com/v2/advanced-hunting?query=H4sIAA3U12oAA61UXWvbQBCc50L_g8iTA1ElS7JlUVpIUwimH4S60IfSB1k-J24Ux1huQqA_vrMjOY0cJ6hQDt3d3n7Nze6phMMGgTfGGcZYYoYFCuQ8u8YaFTVv-M1wR12OK2l7-I6XeMHzehygj4TjFdcUEdehpCFCHOCotkPQZLF5N0-XaBnH_4vW537EeN2i_cAhXmtXNnydULfkcLTc4Bs9Ku6PseLoytqA_AzpFRLJnLfzJWX08IlxxjXhLuMcYcpdTstM-hCx7pFw77as6Bb7cdl5Sc0vRg28d_QqcElptYMoUq6QyGLx5ivzSNgSIU2FI2qwDShnPDeLEc8GQhV2QuTz-4QJ56-UjaVqB01ItE44CuaxzFPmmfLc0PSJMRU_sTrN55oQRSokGTEapojyv6E5Zc1zMnOxg6ZQTOsbu-Wc-ULxnwpNIhZ84YtUwSH3BTHFDZYpT_vq4S2WCWtwhw_qjkvKZ7RYE5WhW0u-lpyzdu0unNDnnHYLfh9pdd5w95tet0Ru_k7MLsirwym_Oqp1tVMXvEXdo_XJprHsqf4R0ftEG2qOmXdf9Lrbx4pmSAKvh-ffxf449vKOGWUmudL72cZ76r902KrolbAv9TKty201y8CziDf0dbilZEyWWgvd2DQb1iDw5oxqcczvQiic7Ax3eZ97odtV8O7vsZLfz-a-Dzvmae6PWnZ_WWyfT-Rzo9yOLKxV7YLzSh3xWW_G7Xh9EXbjYC2_96qA3SHnPbv5PMbyuEJt_YmqYrryAU8WZ8uT6WdNX0_F-HO9mTNDgT97GqX4nAYAAA&timeRangeId=SetInQuery)

```
let IPIndicators = dynamic([
    "144.172.64.60",  // IP Indicator
    "144.172.64.99",  // IP Indicator
    "144.172.64.128"  // IP Indicator
]);
let ConnectWiseApps = dynamic([
    "506e08f9-6e9a-4da4-942b-a099a03644ae", // ConnectWise Cloud Backup
    "24205314-2b89-4e07-a2a4-579e898a5640", // ConnectWise - MS Teams
    "0de14c77-b9b0-4137-9360-34878a929827" // ConnectWise - MS Graph 
]);
SigninLogs
| where TimeGenerated >= datetime(2026-10-13)
| where AppId in (ConnectWiseApps)
//| where IPAddress in (IPIndicators) // Comment out to review all activity from these applications
| project
    TimeGenerated,
    AppId,
    ServicePrincipalName,
    ResourceDisplayName,
    ResourceId,
    IPAddress,
    CorrelationId
| order by TimeGenerated asc
```
**2 – MicrosoftGraphActivityLogs → What observable Graph API activity followed?**

Use MicrosoftGraphActivityLogs to investigate observable Microsoft Graph activity following authentication. This query allows defenders to pivot on the affected ApplicationId or tenant-specific ServicePrincipalId and examine details such as the request URI, HTTP method, response status, scopes, source IP address, and target workload. This helps establish what Graph activity occurred after the service principal authenticated and provides additional context around the resources the application attempted to access.

Importantly, the absence of results should not be treated as confirmation that no access occurred; Graph API telemetry should be considered alongside the application permissions and service principal authentication activity identified in the previous hunting steps. [Run query](https://security.microsoft.com/v2/advanced-hunting?query=H4sIAJrU12oAA61U227TQBCdZyT-IepTKtXYsZ2LhUAKeUARVFSkiAfEgy8bYupcsF2qSnw8Z46dprbTKkjIsndndubsmbOzzsRIKXZvLlcyl40kkkosIXxbyaXAyhu8idxjLZQ1V_vyTV7KC_ir50wG4uN5hXEsLsYRrZE4ciYXVZzY9S76be9zClqA5_-hDTCfAO80tO9yLq85y2q9Zljb4DGILOUrMgrMp7LDc6pqQ-gzQpYDJktUZ9EKkGGBY4LRxyzA15UIsxCRAdcd8ViHj7nZq8IqjvNSf4aVW6DavXfIiuUG1q7FyOVeDph51M3izhNy88l0TB5uzW0IO4BfIybwDcnKOYmRhfdSFvhew1aVihYbB2wNecTYR3eOsE8Ev7IZgOOY-njsNAujDxZjMgnAUTm5sP-NzXuceQhlVi02MTG1b7TKJfZzqP-YbHyqYJGfyxMcYR6Dk1dzieAdsIf3XBY4g3v5wO64gX2FiByslF1Oe0s7xNk1u_CSOTnWC7xLxBxYT1lZKr_xlsD_iIgftbZ_gHqHGMU3VD6F7gbZpt5Vu96wS95K1cOVp6wj--wPF9VZqMbh1wOvY-jVbZgTLQW-3evL8_fmOI7ezClQEtoF79ce76n_1nnjxNfkvuHN1Vugo0baPUVUpYzcwVKls0YPqK-pp91bUvk1MVZkZBinNWQPPFJWetB9x6yfdeWPe-vpU7hoxB30bPq7-jTXP8P7C1XrWone0dNcgUsbpxn3BWjpkYgCHKrKDO5LSa63sGZENK2MBardIsN0WM2oVXUqzZ27FX4iQv5I125MF2OvvHZEUt-piCf4XN-HyI_lL5sKY0QYBwAA&timeRangeId=SetInQuery)

```
let IPIndicators = dynamic([
    "144.172.64.60",  // IP Indicator
    "144.172.64.99",  // IP Indicator
    "144.172.64.128"  // IP Indicator
]);
let ConnectWiseApps = dynamic([
    "506e08f9-6e9a-4da4-942b-a099a03644ae", // ConnectWise Cloud Backup
    "24205314-2b89-4e07-a2a4-579e898a5640", // ConnectWise - MS Teams
    "0de14c77-b9b0-4137-9360-34878a929827" // ConnectWise - MS Graph 
]);
MicrosoftGraphActivityLogs 
| where TimeGenerated >= datetime(2026-10-13)
| where AppId in (ConnectWiseApps)
| where IPAddress in (IPIndicators) // Comment out to review all Graph activity from these applications
| project
    TimeGenerated,
    AppId,
    IPAddress,
    RequestMethod,
    RequestUri,
    ResponseStatusCode,
    Scopes,
    ClientRequestId,
    OperationId,
    RequestId
| order by TimeGenerated asc
```
<!-- section: 19 | MITRE ATT&CK Techniques observed -->

### MITRE ATT&CK Techniques observed

This threat has exhibited use of the following attack techniques. For standard industry documentation about these techniques, refer to the [MITRE ATT&CK framework](https://attack.mitre.org/).

**Reconnaissance**

- [T1595 Active Scanning](https://attack.mitre.org/techniques/T1595) | Scanning cloud resources to identify targets for compromise.

**Initial Access**

- [T1078.004 Valid Accounts: Cloud Accounts](https://attack.mitre.org/techniques/T1078/004/) | Using compromised cloud accounts to obtain access.
- [T1195 Supply Chain Compromise](https://attack.mitre.org/techniques/T1195/) | Compromising a multi-tenant OAuth application to access downstream customer environments.
- [T1199 Trusted Relationship](https://attack.mitre.org/techniques/T1199/) | Access to customer environments through a compromised, trusted third-party application

**Privilege Escalation**

- [T1098.003 Account Manipulation: Additional Cloud Roles](https://attack.mitre.org/techniques/T1098/003/) | Addition of privileged cloud role assignments, including self assignment of global admin from one of the ConnectWise Management Application.
- [T1098.001 Account Manipulation: Additional Cloud Credentials](https://attack.mitre.org/techniques/T1098/001/) | Addition or modification of application credentials.

**Credential Access**

- [T1528 Steal Application Access Token](https://attack.mitre.org/techniques/T1528/) | Compromising OAuth application authentication material.
- [T1555.006 Cloud Secrets Management Stores](https://attack.mitre.org/techniques/T1555/006/) | Bulk secret reads from Azure Key Vaults

**Discovery**

- [T1087.004 Account Discovery: Cloud Account](https://attack.mitre.org/techniques/T1087/004/) | Identifying privileged cloud accounts for further targeting.
- [T1580 Cloud Infrastructure Discovery](https://attack.mitre.org/techniques/T1580/) | Mapping cloud infrastructure for further targeting.

<!-- section: 20 | References -->

## References

- [ConnectWise (SkyKick) Vendor Credentials Abused in M365 Attacks](https://aka.ms/huntress-cw). Huntress
- [ConnectWise Trust Center – Cloud Backup advisories](https://www.connectwise.com/company/trust/advisories). ConnectWise (accessed 2026-10-19).
- [ConnectWise Cloud Backup technical investigation and remediation guide](https://www.connectwise.com/contentassets/10777cd3364d440c86ed5270a94a5f24/connectwise-cloud-backup-technical-investigation-and-remediation-guide-1.pdf). ConnectWise (accessed 2026-10-19).
