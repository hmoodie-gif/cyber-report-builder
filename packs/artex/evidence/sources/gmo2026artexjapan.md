---
type: cti-source
source_kind: web-clipping
citekey: gmo2026artexjapan
short_name: "GMO IERAE: ARTEX behind Japanese intrusions (2026, Japanese)"
title: "相次ぐ不正アクセスの攻撃元の多くがAIであることを確認"
publisher: "GMO Cybersecurity by IERAE (GMO Cybercrime Countermeasures Center)"
authors: ["Fukumori (GMO Cybercrime Countermeasures Center)"]
published: "2026-10-19"
report_type: "vendor research blog"
period_covered: "September–October 2026 intrusions against Japanese companies"
source: "https://gmo-cybersecurity.com/blog/20261019/"
clipped: "2026-11-06"
clipper_published: "2026-10-19"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["digital gifts", "retail and distribution", "education", "printing", "point/gift programs", "marketing", "insurance", "finance", "e-commerce", "media", "logistics"]
regions: ["Japan", "South Korea"]
threat_actors: []
malware_tools: ["ARTEX"]
vulnerabilities: []
protocols_technologies: ["AI autonomous penetration testing system", "open-source software"]
tags: ["clippings", "artex", "japan", "attack-infrastructure", "ai-autonomous-attack", "primary", "south-korea", "crowdstrike", "cross-vendor-overlap", "grouping", "victimology", "sector-targeting", "tradecraft", "data-leak", "law-enforcement", "attribution", "tool-developer", "open-source"]
key_findings: 5
quotes_verified: "11/11 quotes in this brief matched verbatim at the cited location (2026-11-06)"
status: draft
brief_created: 2026-11-06
---
# Agent brief: 相次ぐ不正アクセスの攻撃元の多くがAIであることを確認

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [gmo2026artexjapan, §N] or "gmo2026artexjapan.md, §N", and give the URL (https://gmo-cybersecurity.com/blog/20261019/) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** GMO Cybersecurity by IERAE (GMO Cybercrime Countermeasures Center) · **Author:** Fukumori (GMO Cybercrime Countermeasures Center) · **Published:** 2026-10-19 · **Clipped:** 2026-11-06 · **Type:** vendor research blog · **URL:** https://gmo-cybersecurity.com/blog/20261019/

## One-line takeaway

GMO confirmed that the infrastructure behind a run of intrusions at Japanese companies was using the ARTEX autonomous AI pentest framework, and found six more AI-driven attack servers aimed almost entirely at Japanese firms.

## Summary

GMO's Cybercrime Countermeasures Center says ARTEX, an AI-driven autonomous penetration testing system, was running on the attack infrastructure behind intrusions at Japanese companies. This confirms its earlier view, drawn from forensic logs, that the attacks were probably AI-driven. GMO links the activity to CrowdStrike's report of ARTEX use against South Korean financial institutions from late September 2026 and infers the same method is being used against Japan. Working with outside organisations, and only within what it could observe, GMO found the infrastructure targeted almost only Japan: about 20 Japanese companies, nine of them sites in the same sector. Read alongside CrowdStrike's work, GMO concludes the operators run campaigns narrowed by country and sector, with a separate attack host per campaign. GMO then found six more AI-using attack servers aimed at Japanese companies across gift, retail, education, printing, marketing, insurance, finance, e-commerce, media and logistics. Eight of the targeted companies had already published data-leak notices in September–October 2026, which GMO says shows multiple victims of the same attack group. The data went to law enforcement. A 21 October update stresses the developer being a Chinese engineer has no bearing on who is using the tool.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. GMO confirmed that ARTEX, an AI autonomous penetration testing system, was in use on the attack infrastructure behind intrusions at Japanese companies.

- **Evidence status:** Asserted only · **Sections:** §1 · **Section:** 相次ぐ不正アクセスの攻撃元の多くがAIであることを確認
- **Detail:** This follow-up to GMO's 14 October post confirms its earlier forensic-log assessment that the attacks were likely AI-driven. The post does not say how ARTEX was identified on the infrastructure.
- **Source's confidence language:** stated as confirmed (確認いたしました); the earlier forensic view was 'likely' (可能性が高いと推定)
- **Supporting:**
  - "日本企業を狙った侵害事案において攻撃元インフラを調査したところ、AIによる自律型ペネトレーションテストシステムであるARTEXが使われていることを確認いたしました。" (§1) — EN: Investigating the attack infrastructure in intrusions targeting Japanese companies, we confirmed ARTEX, an AI autonomous pentest system, was being used. Core primary claim.
  - "前回の記事ではフォレンジックログからAIによる攻撃である可能性が高いと推定しておりましたが、それを裏付ける結果となりました。" (§1) — EN: In the previous article we estimated from forensic logs that an AI attack was likely; this result backs that up. Shows two independent lines (logs, infrastructure).
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** artex, japan, attack-infrastructure, ai-autonomous-attack, primary

### F2. GMO infers that the same method seen in CrowdStrike's report of ARTEX use against South Korean financial institutions from late September 2026 is also being used against Japanese companies.

- **Evidence status:** Asserted only · **Sections:** §1, §2 · **Section:** 相次ぐ不正アクセスの攻撃元の多くがAIであることを確認
- **Detail:** This links GMO's Japanese activity to CrowdStrike's South Korean finance campaign. The link rests on similarity of method and is hedged as an inference; GMO does not say it shares infrastructure with the CrowdStrike cluster.
- **Source's confidence language:** 推察されます (it is inferred / surmised)
- **Supporting:**
  - "類似の事件として、2026年9月下旬より発生した韓国の金融機関を標的とした攻撃キャンペーンにARTEXが使われていたことをCrowdStrike社が報じましたが、同じ手口で日本の企業も攻撃してきていることが推察されます。" (§1) — EN: As a similar case, CrowdStrike reported ARTEX use in a campaign against South Korean financial institutions from late September 2026; we infer Japanese companies are being attacked the same way. Hedged cross-vendor link.
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** artex, south-korea, japan, crowdstrike, cross-vendor-overlap, grouping

### F3. Within what GMO could observe, the investigated attack infrastructure targeted almost only Japan, about 20 Japanese companies, nine of them sites in the same sector; with CrowdStrike's findings, GMO concludes the operators run campaigns narrowed by country and sector with a separate attack host per campaign.

- **Evidence status:** Partially supported · **Sections:** §2 · **Section:** 標的を絞った攻撃キャンペーン
- **Detail:** This is the main grouping observation: one host per country-and-sector campaign. The count is approximate and explicitly scoped to GMO's visibility; the investigation was done with outside organisations.
- **Source's confidence language:** 見てとれます (it can be seen); scoped to 'only within the range we can observe'
- **Supporting:**
  - "今回調査した攻撃元インフラでは日本企業約20社を標的としており、そのうち9社は同業種のサイトでした。" (§2) — EN: The attack infrastructure we investigated targeted about 20 Japanese companies, nine of which were sites in the same industry. Victim count and sector clustering.
  - "国と業種を絞った攻撃キャンペーンを行っており、キャンペーンごとに別の攻撃用ホストを用意して攻撃を実行してきていることが見てとれます。" (§2) — EN: They are running campaigns narrowed by country and industry, preparing a separate attack host for each campaign. Infrastructure pattern useful for clustering.
- **Contradicting / qualifying:**
  - "さらに外部機関と連携して調査を進めた結果、あくまで我々が観測できる範囲に限った話になりますが、少なくともその攻撃元インフラからはほぼ日本のみを標的としていることもわかりました。" (§2) — EN: Working with outside bodies we found, strictly within what we can observe, that at least from that infrastructure the targeting was almost only Japan. Visibility caveat on scope.
- **Tags:** victimology, japan, sector-targeting, attack-infrastructure, grouping, tradecraft

### F4. GMO found six further AI-using attack servers aimed almost only at Japanese companies, and eight confirmed targets had already published data-leak notices in September–October 2026, which GMO says shows multiple victims of the same attack group.

- **Evidence status:** Partially supported · **Sections:** §3 · **Section:** 他にもあったAIを使った攻撃インフラ
- **Detail:** The six servers each focused on different sectors (digital gifts/retail and distribution; education/gifts/printing; point gifts/marketing; insurance/finance; e-commerce/media/logistics; e-commerce). The post calls them AI-using infrastructure but does not say all six ran ARTEX. Findings were shared with law enforcement.
- **Source's confidence language:** 示しています (shows); no named actor
- **Supporting:**
  - "その見立てを元にしてさらに調査を進めることで、同じように日本企業ばかりを狙ったAIを使った攻撃インフラを6台発見しました。" (§3) — EN: Investigating further on that basis, we found six more AI-using attack infrastructures similarly aimed only at Japanese companies. Says 'AI-using', not ARTEX specifically.
  - "標的とされていたと我々が確認した日本企業のうち、2026年9~10月ですでに情報漏えいのリリースを出している企業は8社あり、同一の攻撃グループによる犯行により複数の被害が発生していることを示しています。" (§3) — EN: Of the targeted Japanese companies we confirmed, eight had already released data-leak notices in Sept–Oct 2026, showing multiple victims from one attack group. Impact and single-group claim.
- **Contradicting / qualifying:**
  - "日本と韓国だけを狙っているのか、他の国は攻撃していないのか、については現在調査中で、また何かわかりましたらブログで紹介します。" (§3) — EN: Whether they target only Japan and Korea, or no other countries, is still under investigation. Scope of targeting unresolved.
- **Tags:** attack-infrastructure, victimology, data-leak, japan, law-enforcement, grouping

### F5. A 21 October 2026 addendum states that the open-source developer being a Chinese engineer has no connection whatsoever to who is using the software to attack.

- **Evidence status:** Asserted only · **Sections:** §3 · **Section:** 他にもあったAIを使った攻撃インフラ
- **Detail:** GMO explicitly separates the tool's developer from its operators, so the post makes no attribution from ARTEX's origin.
- **Source's confidence language:** not stated
- **Supporting:**
  - "オープンソースソフトウェアの開発者が中国のエンジニアであることと、そのソフトウェアを使って誰が攻撃をしているのかは一切関連がありません。" (§3) — EN: That the open-source software's developer is a Chinese engineer has no connection at all to who is attacking with it. Separates developer from operator.
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** attribution, tool-developer, open-source, artex

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Japanese companies targeted by the investigated infrastructure | 約20社 (about 20); 9 in the same sector | §2 | "今回調査した攻撃元インフラでは日本企業約20社を標的としており、そのうち9社は同業種のサイトでした。" |
| Further AI-using attack infrastructures found | 6台 (6) | §3 | "その見立てを元にしてさらに調査を進めることで、同じように日本企業ばかりを狙ったAIを使った攻撃インフラを6台発見しました。" |
| Targeted companies that published data-leak notices, Sept–Oct 2026 | 8社 (8) | §3 | "標的とされていたと我々が確認した日本企業のうち、2026年9~10月ですでに情報漏えいのリリースを出している企業は8社あり、同一の攻撃グループによる犯行により複数の被害が発生していることを示しています。" |

## Entities and where they appear

- **Malware and tools:** ARTEX — §1
- **Protocols and technologies:** AI autonomous penetration testing system, open-source software
- **Sectors:** digital gifts, retail and distribution, education, printing, point/gift programs, marketing, insurance, finance, e-commerce, media, logistics
- **Regions:** Japan, South Korea

## Section map

| Section | Heading |
|---|---|
| 1 | 相次ぐ不正アクセスの攻撃元の多くがAIであることを確認 |
| 2 | 標的を絞った攻撃キャンペーン |
| 3 | 他にもあったAIを使った攻撃インフラ |

## Limitations stated by the source

- "さらに外部機関と連携して調査を進めた結果、あくまで我々が観測できる範囲に限った話になりますが、少なくともその攻撃元インフラからはほぼ日本のみを標的としていることもわかりました。" (§2)
- "日本と韓国だけを狙っているのか、他の国は攻撃していないのか、については現在調査中で、また何かわかりましたらブログで紹介します。" (§3)

## Quotes worth keeping

- "相次ぐ不正アクセスの攻撃元の多くがAIであることを確認" (§1)
- "国と業種を絞った攻撃キャンペーンを行っており、キャンペーンごとに別の攻撃用ホストを用意して攻撃を実行してきていることが見てとれます。" (§2)

## Analyst notes (Claude's judgement, not the source's)

My judgement: The ARTEX confirmation, the ~20-company victim set, the six extra servers and the eight leak notices are GMO's primary observations; the South Korean finance campaign is relayed from CrowdStrike and the overlap with it is an inference from method, not shared infrastructure or indicators. The post gives no IOCs, no actor name, no explanation of how ARTEX was identified, and no detail on models, harnesses or autonomy versus human control, so it supports grouping only at the level of 'one unnamed group, per-campaign hosts, Japan-focused, sector-narrowed'. The six further servers are described as AI-using, not explicitly ARTEX, and should not be counted as ARTEX infrastructure without other evidence.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1 | 相次ぐ不正アクセスの攻撃元の多くがAIであることを確認 -->

# 相次ぐ不正アクセスの攻撃元の多くがAIであることを確認

公開日：2026.10.19　更新日：2026.10.21

GMOサイバー犯罪対策センターの福森です。  
[前回の記事](/blog/20261014/)の続報です。日本企業を狙った侵害事案において攻撃元インフラを調査したところ、AIによる自律型ペネトレーションテストシステムであるARTEXが使われていることを確認いたしました。前回の記事ではフォレンジックログからAIによる攻撃である可能性が高いと推定しておりましたが、それを裏付ける結果となりました。

類似の事件として、2026年9月下旬より発生した韓国の金融機関を標的とした攻撃キャンペーンにARTEXが使われていたことをCrowdStrike社が報じましたが、同じ手口で日本の企業も攻撃してきていることが推察されます。  
<https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/>

<!-- section: 2 | 標的を絞った攻撃キャンペーン -->

## 標的を絞った攻撃キャンペーン

さらに外部機関と連携して調査を進めた結果、あくまで我々が観測できる範囲に限った話になりますが、少なくともその攻撃元インフラからはほぼ日本のみを標的としていることもわかりました。今回調査した攻撃元インフラでは日本企業約20社を標的としており、そのうち9社は同業種のサイトでした。  
CrowdStrike社の調査結果と併せて考察すると、国と業種を絞った攻撃キャンペーンを行っており、キャンペーンごとに別の攻撃用ホストを用意して攻撃を実行してきていることが見てとれます。

<!-- section: 3 | 他にもあったAIを使った攻撃インフラ -->

## 他にもあったAIを使った攻撃インフラ

その見立てを元にしてさらに調査を進めることで、同じように日本企業ばかりを狙ったAIを使った攻撃インフラを6台発見しました。それぞれの攻撃インフラで主な標的としていた業種は以下の通りです。

攻撃インフラ1: デジタルギフト・小売り流通  
攻撃インフラ2: 教育・ギフト・印刷  
攻撃インフラ3: ポイントギフト・マーケティング  
攻撃インフラ4: 保険・金融  
攻撃インフラ5: EC・メディア・物流  
攻撃インフラ6: EC

標的とされていたと我々が確認した日本企業のうち、2026年9~10月ですでに情報漏えいのリリースを出している企業は8社あり、同一の攻撃グループによる犯行により複数の被害が発生していることを示しています。さらなる被害防止のため、これらの情報は法執行機関に共有いたしました。

日本と韓国だけを狙っているのか、他の国は攻撃していないのか、については現在調査中で、また何かわかりましたらブログで紹介します。

2026年10月21日追記：オープンソースソフトウェアの開発者が中国のエンジニアであることと、そのソフトウェアを使って誰が攻撃をしているのかは一切関連がありません。
