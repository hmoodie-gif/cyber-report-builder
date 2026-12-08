---
type: cti-source
source_kind: web-clipping
citekey: trendai2026japanattackbases
short_name: "TrendAI: three AI-involved attack platforms aimed at Japan (2026, Japanese)"
title: "ARTEXだけではない：日本を狙う3つの攻撃基盤に見るAI関与の実態"
publisher: "TrendAI Research (Trend Micro)"
authors: ["Joseph C Chen", "松川 博英"]
published: "2026-10-23"
report_type: "vendor research blog"
period_covered: "2026, with observed activity ranging from January to October 2026 (Case A October; Case B August to September, about 24 days; Case C January to October)"
source: "https://www.trendmicro.com/ja_jp/jp-security/26/j/expertview-20261023-01.html"
clipped: "2026-11-13"
clipper_published: "2026-10-23"
location_markers: "<!-- section: N | heading --> = section N of the clipped article; cite as §N"
sectors: ["small and medium enterprises", "regional public bodies", "legacy web systems (sector not narrowed)", "exposed AI/GPU infrastructure", "VPN and boundary devices"]
regions: ["Japan", "South Korea", "Taiwan", "Hong Kong", "United Kingdom", "France", "Italy", "Qatar", "Colombia"]
threat_actors: []
malware_tools: ["CyberStrikeAI (open-source AI-agent penetration testing tool, Case A)", "unnamed LLM(s) used for attack planning and tooling (Case B); model not identified", "LLM-generated style scripts and command history (Case C, high confidence)"]
vulnerabilities: []
protocols_technologies: ["Oracle WebLogic Server", "Yamaha RTX1210", "Cisco SD-WAN", "Citrix NetScaler", "F5 BIG-IP", "GIS server with default credentials", "FTP", "SSH", "web shell", "command and control (C2)", "inference services, AI workflow platforms and GPU clusters"]
tags: ["clippings", "overview", "ai-involvement", "open-directory", "cyberstrikeai", "exposure", "japan", "architecture", "autonomy", "outcomes", "detection", "failure-modes", "human-in-the-loop", "guardrail-bypass", "llm-planning", "ai-as-target", "gpu", "ai-generated-code", "weblogic", "vpn", "yamaha-rtx1210", "high-confidence", "limitations", "confidence", "methodology", "attribution", "victimology", "opportunistic-targeting", "artex", "grouping", "deception", "defence", "ai-weaknesses"]
key_findings: 7
quotes_verified: "39/39 quotes in this brief matched verbatim at the cited location (2026-11-13)"
status: draft
brief_created: 2026-11-13
---
# Agent brief: ARTEXだけではない：日本を狙う3つの攻撃基盤に見るAI関与の実態

> **For agents.** Read this brief first; open the source text below only when you need more than it holds. Every quote in this brief was matched word for word against the cited section of this clipping. Cite as [trendai2026japanattackbases, §N] or "trendai2026japanattackbases.md, §N", and give the URL (https://www.trendmicro.com/ja_jp/jp-security/26/j/expertview-20261023-01.html) when a person will check it. The location of any text is the nearest `<!-- section: N | heading -->` marker above it. The clipped article starts at `<!-- BEGIN SOURCE TEXT -->`.

**Site/publisher:** TrendAI Research (Trend Micro) · **Author:** Joseph C Chen, 松川 博英 · **Published:** 2026-10-23 · **Clipped:** 2026-11-13 · **Type:** vendor research blog · **URL:** https://www.trendmicro.com/ja_jp/jp-security/26/j/expertview-20261023-01.html

## One-line takeaway

TrendAI analysed three attacker-exposed servers aimed mainly at Japan, with AI doing everything from running the whole chain (CyberStrikeAI, 44 agents) to only helping write scripts, and found AI raised scale and speed while the entry points stayed old, exposed or misconfigured systems.

## Summary

TrendAI Research examined three attack platforms (server environments holding tools, target lists, results and command history) that it recovered from open directories left exposed by the attackers. They are separate from the ARTEX activity reported by GMO and CrowdStrike. Case A was an AI-driven agentic harness (CyberStrikeAI) with 44 agents that tested at least 19 organisations, 16 or more of them Japanese, in October 2026, but only a few showed deep compromise. Case B was human-led, with LLMs used widely for planning and tooling (including a false 'authorised testing' pretext to get past guardrails) and AI/GPU services also among the targets; hundreds of attempts against one cluster all failed. Case C showed stylistic traces of AI-written scripts (assessed high confidence, not confirmed) in a long-running, skilled operator's VPN-appliance and WebLogic campaigns. All three used Simplified Chinese, targeted opportunistically across sectors and ran before the GMO and CrowdStrike reports. TrendAI states the data comes only from attacker-side files, so success, victim scale, actor identity and the models used are not established. IOCs are withheld and will go to law enforcement.

## Key findings and evidence

Evidence is assessed within this source only. *Supporting* = where the source backs the finding. *Contradicting* = where the source itself qualifies, limits or conflicts with it. "Not mentioned" = the source contains no such evidence.

### F1. TrendAI recovered three attack platforms from attacker-exposed open directories and says AI involvement differs sharply between them, while the entry point in every case is still an old, exposed or misconfigured system.

- **Evidence status:** Asserted only · **Sections:** §2 · **Section:** はじめに
- **Detail:** A platform here means the whole server environment an attacker used: tools, scripts, target lists, results and command history. The three are independent of the ARTEX activity reported by GMO and CrowdStrike, and TrendAI says it sees many open-directory platforms attacking many countries with AI, Japan often among them. It picked the three with the strongest Japan focus. Its framing is that AI raised scale and speed but not the kind of door being opened.
- **Source's confidence language:** stated by TrendAI as its own observation; AI involvement graded confirmed, high confidence or inferred (see F5)
- **Supporting:**
  - "ただし、その「関わり方」は決して一様ではありません。そして、攻撃者が入り込む侵入口そのものは、いまも昔と変わらず、公開された旧式のシステムや設定の不備です。" (§2) — EN: However, how AI is involved is by no means uniform, and the attackers' entry point is still, as always, exposed legacy systems and configuration flaws. States the report's central point.
  - "私たちが解析した3つの基盤は、いずれもこれらの報告とは別系統のものです。すべて、攻撃者自身がインターネット上に露出させていたサーバー、いわゆるオープンディレクトリに残されたファイルから得られました。" (§2) — EN: The three platforms we analysed are all separate from those reports; all came from files left on servers the attackers themselves exposed on the internet, so-called open directories. Source of the data and independence from GMO and CrowdStrike.
  - "AIは攻撃の規模と速度を確かに押し上げましたが、攻撃者が探しているのは相変わらず「鍵のかかっていない扉」です。" (§2) — EN: AI has certainly raised the scale and speed of attacks, but what attackers look for is still an unlocked door. The headline conclusion.
- **Contradicting / qualifying:**
  - Not mentioned
- **Tags:** overview, ai-involvement, open-directory, cyberstrikeai, exposure, japan

### F2. Case A is an AI-driven platform running CyberStrikeAI, an open-source agentic penetration testing tool, with 44 role-specific agents covering the whole chain, aimed at at least 19 organisations (16 or more in Japan) in October 2026, but only a small fraction showed deep compromise.

- **Evidence status:** Partially supported · **Sections:** §5 · **Section:** 事例A：AI駆動（工程全体を担うエージェント型ハーネス）
- **Detail:** The tool chains reconnaissance, vulnerability research, verification, attack, C2, persistence, exfiltration and automatic report generation. Agents write results to a database and produce structured reports, and the platform produced Japanese-language forms and fake login pages itself. It touched each target at low frequency to avoid detection while working many targets in parallel, so one victim's logs alone would be unlikely to reveal it. The exposed console showed fields for tool success rate, token usage and batch creation. The report calls it AI-driven because of the scale and uniform per-target reports. The platform recorded 'no session, no web shell, no exfiltration' for many targets, and even the deepest chain started at an unauthenticated public admin page on a legacy web system. The report does not say which LLM drove CyberStrikeAI or what the operator had to supply.
- **Source's confidence language:** confirmed (確認) for the tool and the 44-agent structure; counts are lower bounds
- **Supporting:**
  - "この基盤では、CyberStrikeAIと呼ばれるAIエージェント型のペネトレーションテスト用ツールが悪用されていたことを確認しました。" (§5) — EN: On this platform we confirmed that an AI-agent penetration testing tool called CyberStrikeAI was being abused. Identifies the framework.
  - "基盤内の記録には「認証情報探索を担当するエージェント 8/44」といった表記があり、44のエージェントが分業する構成であることを確認しました。" (§5) — EN: Records on the platform carried notations such as 'credential discovery agent 8/44', confirming a 44-agent division of labour. Architecture.
  - "わずかな期間に、私たちが特定できただけで19組織以上（うち日本が16組織以上）が検証の対象となり、そのそれぞれに同一形式の報告書と証拠の索引が残されていました。" (§5) — EN: In a short period, at least 19 organisations (16 or more in Japan) were tested, each with a same-format report and evidence index. Measured breadth and the basis for calling it AI-driven.
  - "基盤は多数の標的を並行して扱いつつ、一つの標的への接触は検知を避けるため低頻度に抑えており、1組織のログだけを見ていては気づきにくい形でした。" (§5) — EN: The platform handled many targets in parallel while keeping contact with each target low-frequency to avoid detection, hard to notice from one organisation's logs. Detection implication.
- **Contradicting / qualifying:**
  - "多くの標的について、基盤自身が「セッションなし、Webシェルなし、持ち出しなし」と記録していました。" (§5) — EN: For many targets the platform itself recorded no session, no web shell and no exfiltration. Attempts far exceed compromises.
  - "最も深い侵入連鎖が成立したその一例でさえ、侵入口は認証のない公開管理画面という、ごく旧式のWebシステムでした。" (§5) — EN: Even the single deepest intrusion chain began at an unauthenticated public admin page on a very old web system. AI did not need a new vulnerability.
- **Tags:** cyberstrikeai, architecture, autonomy, outcomes, detection, failure-modes, japan, exposure

### F3. Case B is human-led: LLMs were used widely for attack planning and tool building (including a false 'authorised testing' pretext) and AI/GPU services were themselves targets, but TrendAI says there is no evidence AI carried out attacks autonomously, and hundreds of attempts against an AI/GPU cluster all failed.

- **Evidence status:** Partially supported · **Sections:** §6, §11 · **Section:** 事例B：AI支援（人間主導での計画と道具作り）
- **Detail:** An output file showed the attacker having an LLM generate a plan for reconnaissance and attack on AI and GPU services. The attacker told the model the work was legitimate, authorised testing, which TrendAI describes as a false premise used to bypass guardrails. The attacker's target list included AI workflow platforms, LLM preprocessing platforms and inference services, and tooling to hijack or pool others' AI service access, which TrendAI infers was meant to obtain inference cheaply at volume. Separately, the human-led intrusions into legacy web systems were serious: at least one victim had a full control chain from FTP through database, admin rights, web shell and SSH, with backdoors repeatedly restored after clean-up, and another lost hundreds of thousands of cadastral and commercial records plus Windows credentials and email via a GIS server with default credentials. The model used is not identified.
- **Source's confidence language:** confirmed (確認) for planning use and the false pretext; the purpose of the AI-service tooling is 推測 (inferred)
- **Supporting:**
  - "攻撃の主体はあくまで人間であり、LLM（大規模言語モデル）は、その計画立案と道具作りを加速させる役回りに徹していました。" (§6) — EN: The attacker was a human; the LLM was confined to speeding up planning and tool building. Defines the human-versus-agent split in Case B.
  - "しかも依頼の際、攻撃者はLLMに対して「これは正規の業務（許可された検査）である」という前提を与えていたことを確認しています。" (§6) — EN: When making requests, the attacker gave the LLM the premise that this was legitimate, authorised testing. A guardrail-bypass pretext observed in practice.
  - "攻撃者が整理していた標的の一覧には、AI関連の基盤やサービス（AIワークフロー基盤、LLMの前処理基盤、推論サービスなど）が含まれていました。" (§6) — EN: The attacker's target list included AI platforms and services such as AI workflow platforms, LLM preprocessing platforms and inference services. AI as a target.
  - "少なくとも1社では、FTPからデータベース、管理者権限、Webシェル、SSHに至る完全な制御チェーンを確立し、清掃された後も繰り返し裏口を復旧していました。" (§6) — EN: At least one company had a full control chain from FTP to database, admin rights, web shell and SSH, with backdoors restored repeatedly after clean-up. Depth of human-led compromise.
- **Contradicting / qualifying:**
  - "AIが自律的に攻撃を遂行した証拠はありません。" (§6) — EN: There is no evidence AI carried out attacks autonomously. Limits the AI role to acceleration.
  - "クラスタへの侵入を狙った数百回の試行が、すべてエラーで終わっていました。" (§6) — EN: Hundreds of attempts to break into a cluster all ended in errors. Measured failure against AI/GPU infrastructure.
  - "社内で運用するAI基盤、すなわち推論サービスやワークフロー、GPU環境は、新しい攻撃面として棚卸しの対象に加える必要があります。" (§6) — EN: Internally run AI infrastructure such as inference services, workflows and GPU environments must be added to the inventory as a new attack surface. TrendAI's own takeaway, not an observation.
- **Tags:** human-in-the-loop, guardrail-bypass, llm-planning, ai-as-target, gpu, failure-modes, outcomes, exposure, japan

### F4. Case C shows only limited AI use: stylistic traces of LLM-written scripts in the work of a skilled, long-running operator who ran at least six campaigns in 2026 against VPN and boundary devices and WebLogic, assessed as high confidence and not confirmed.

- **Evidence status:** Partially supported · **Sections:** §7, §9 · **Section:** 事例C：限定的なAI支援（ツール作成に残るAIの痕跡）
- **Detail:** The traces are command history self-annotated with section banners and a custom status script with emoji and tidy section comments, which TrendAI says are typical of LLM output. No prompts or API keys were found. The operator had tidy per-campaign evidence handling and an independent verification step to cut false positives, and used AI only for tooling. Targets included Cisco SD-WAN, Citrix NetScaler and F5 BIG-IP (published flaws or admin functions) and Yamaha RTX1210 routers, where credentials from retrieved configuration files, not a product flaw, gave direct access to internal networks. TrendAI says this suggests awareness of Japanese deployments.
- **Source's confidence language:** 高確度 (high confidence), explicitly distinguished from confirmed
- **Supporting:**
  - "ここでAIが担っていたのは、工程全体でも計画立案でもなく、攻撃者が使う道具（スクリプト）の作成という、限定的な範囲でした。" (§7) — EN: Here AI was not doing the whole chain or the planning, only a limited role of creating the attacker's tools (scripts). Scope of AI in Case C.
  - "ステータス表示に絵文字を用い、丁寧なセクションコメントで整然と構造化されていました。" (§7) — EN: Status output used emoji and was neatly structured with careful section comments. One of the stylistic fingerprints behind the high-confidence call.
  - "2026年を通じて少なくとも6つのキャンペーンを、特に9月以降は並行して走らせていたことを確認しています。" (§7) — EN: We confirmed at least six campaigns over 2026, run in parallel especially from September. Duration and tempo.
  - "RTX1210 については製品の脆弱性ではなく、取得された設定ファイル内に残っていた認証情報が使われ、企業の内部ネットワークへ直接接続できていたことを確認しています。" (§7) — EN: For the RTX1210 it was not a product vulnerability; credentials left in obtained configuration files were used to connect directly to corporate internal networks. Entry via credentials, not AI-found flaws.
- **Contradicting / qualifying:**
  - "ただし、プロンプトの本文やAPIキーといった直接の証拠までは得られていないため、「確認」とは区別します。" (§7) — EN: However, direct evidence such as prompt text or API keys was not obtained, so this is distinguished from confirmed. Confidence limit.
  - "これらはあくまで様式のシグネチャであり、熟練者が意図してこの作法で書いた可能性を完全には排除できません。" (§7) — EN: These are only stylistic signatures and we cannot fully rule out a skilled operator deliberately writing this way. Alternative explanation.
- **Tags:** ai-generated-code, weblogic, vpn, yamaha-rtx1210, high-confidence, human-in-the-loop, japan, exposure

### F5. TrendAI's evidence comes only from files on attacker-exposed servers, so it can say what attackers prepared, tried and recorded but not whether attempts succeeded, how large the harm was, who the attackers are, or which AI models were used.

- **Evidence status:** Asserted only · **Sections:** §3, §4, §11 · **Section:** 本稿が見ているもの、見ていないもの
- **Detail:** No victim-side logs, disks or traffic were analysed. Attacker reports contain many self-declared successes, and TrendAI counts only items with direct attacker-side corroboration as confirmed, separating them from plans and attempts. It grades AI involvement as confirmed (direct evidence in the attacker's files), high confidence (several consistent indirect indicators) or inferred (judged from behaviour or code style). Counts in the report are lower bounds. The observation windows are the span of the snapshots TrendAI obtained and the activity may have begun earlier. Victims are described by count, sector and country only. The report does not say how the open directories were found.
- **Source's confidence language:** stated limits by TrendAI
- **Supporting:**
  - "解析の対象は、あくまで攻撃者が公開状態のまま放置していたサーバー上のファイル群です。被害を受けた側のログやディスク、通信記録は一切含まれていません。" (§3) — EN: The analysis covers only files on servers the attackers left publicly exposed; no victim-side logs, disks or traffic records are included. Core data limitation.
  - "攻撃者の報告ファイルには「成功した」という自己申告が数多く含まれていますが、私たちは攻撃者側に直接の裏付けがあるものだけを「確認」として扱い、計画や試行にとどまるものと厳密に分けています。" (§3) — EN: The attackers' report files contain many self-declared successes, but we treat as confirmed only what has direct attacker-side corroboration, strictly separate from plans and attempts. How outcomes are graded.
  - "ここに挙げた数は、いずれも私たちが確認・特定できた範囲にもとづく下限の目安であり、実際にはこれを上回る可能性があります。" (§4) — EN: The numbers given are lower-bound guides based on what we could confirm and identify; actual figures may be higher. Counts are minimums.
- **Contradicting / qualifying:**
  - "攻撃者が何者なのか、3つの事例が同一の主体によるものかどうか、被害が実際にどれほどの規模なのか、そして実際に使われたAIモデルが何なのか。これらはいずれも未確定です。" (§11) — EN: Who the attackers are, whether the three cases share an actor, the real scale of harm and which AI models were used are all unconfirmed. Open questions.
- **Tags:** limitations, confidence, methodology, outcomes, attribution, open-directory

### F6. The three platforms share a Simplified Chinese working language, a Japan-first focus and opportunistic, sector-agnostic targeting that predates the GMO and CrowdStrike reports, but TrendAI says it cannot tie them to one actor or to the ARTEX actor.

- **Evidence status:** Partially supported · **Sections:** §4, §8 · **Section:** 3事例を並べて見えてくること
- **Detail:** Directory and file names such as jp_success, jp_attack and jp_cve_attack show results were organised by country. Other countries (Korea, Taiwan, Hong Kong, and UK, France, Italy, Qatar, Colombia in the WebLogic candidate list) appeared mostly as scan hits, not confirmed compromises. TrendAI contrasts this opportunistic sector selection with GMO's country-and-sector-narrowed campaigns. It says Simplified Chinese is only a weak indicator of operator location and not a basis for attribution.
- **Source's confidence language:** stated as fact for the shared traits; no attribution made
- **Supporting:**
  - "3つの基盤はどれも、運用者の作業言語が簡体字中国語でした。いずれも日本を最大の標的とし、近隣の国や地域にも並行して手を広げていました。" (§8) — EN: All three platforms had operators working in Simplified Chinese; all had Japan as the largest target and extended in parallel to neighbouring countries and regions. Common traits.
  - "3つの基盤はいずれも業種を絞らず、外から攻撃しやすいシステムを見つけ次第狙う機会的な選定であり" (§8) — EN: None of the three platforms narrowed by sector; they opportunistically picked externally attackable systems as found. Contrast with GMO's narrowed campaigns.
  - "そして、これらの活動の多くは、外部報告が公表されるより前から続いていました。" (§8) — EN: Much of this activity had been running since before external reports were published. Timing relative to GMO and CrowdStrike.
- **Contradicting / qualifying:**
  - "一方で、3つの事例が同一の主体によるものかどうかは分かりません。GMOやCrowdStrikeが報じたARTEX利用の攻撃者と同一だという証拠もありません。" (§8) — EN: We do not know whether the three cases are by one actor, and there is no evidence they are the same as the ARTEX actor GMO and CrowdStrike reported. No grouping claim.
  - "ただし、これらの多くは広域スキャンの結果として「リストに載っていた」段階であり、侵害が成立したことを意味しません。" (§8) — EN: Most of these other-country entries were only listed as a result of wide scanning and do not mean a compromise occurred. Limits the multi-country claim.
- **Tags:** victimology, japan, opportunistic-targeting, attribution, cyberstrikeai, artex, grouping

### F7. TrendAI concludes AI changed attackers' parallelism, speed, language coverage and reporting automation but not the vulnerability types, entry points or share of deep compromises, and that AI's own weaknesses (optimistic self-reporting, invented CVE numbers) offer detection and deception openings.

- **Evidence status:** Asserted only · **Sections:** §9, §10 · **Section:** 「AI攻撃」をどう捉えればよいか
- **Detail:** TrendAI observed the AI platform recording planned steps as completed and, as a known LLM tendency not observed here, citing non-existent vulnerability numbers. It says this means reported success counts should not be taken at face value and the gap can be used for detection and honeypots. It did not see attackers exploit an AI-found zero-day in these platforms, although it notes AI-assisted discovery of a PHP flaw by researchers. Its defence priorities are mostly basics (inventory exposed web systems, check default credentials and exposed admin pages, manage VPN device configuration, check exposure of in-house AI services, design monitoring for low-and-slow distributed attempts, prepare for pretext-based LLM misuse). No measured effect of any defensive measure is given.
- **Source's confidence language:** TrendAI's assessment, mixed with observation; defences are recommendations without measured results
- **Supporting:**
  - "AIは攻撃者の「人数」を増やしましたが、やっていることは相変わらず「鍵のかかっていない扉」を探すことです。" (§9) — EN: AI has increased the attackers' headcount, but what they do is still look for an unlocked door. What AI changed versus did not.
  - "AIの自己申告は実態より楽観的で、まだ試してもいないのに「成功」と記録したり、実在しない脆弱性番号を計画に紛れ込ませたりします。" (§9) — EN: AI's self-reports are more optimistic than reality, recording success before trying and slipping non-existent vulnerability numbers into plans. Weakness useful for detection.
  - "攻撃者がAI発見のゼロデイを実際に悪用した痕跡は、私たちの3基盤では確認していません" (§9) — EN: We have not confirmed any trace of attackers actually exploiting an AI-found zero-day in our three platforms. No novel-exploit use observed.
  - "優先度5は、事例Aのように多数の組織へ薄く広く試行する攻撃では、自組織の単発の異常だけでは判断がつきにくいことを踏まえたものです。" (§10) — EN: Priority 5 reflects that in attacks like Case A, which try many organisations thinly and widely, a single anomaly in your own organisation is hard to judge. Monitoring design rationale.
- **Contradicting / qualifying:**
  - "ただし正直に申し上げれば、防御の出発点がこの見極めにあるわけではありません。" (§9) — EN: Honestly, though, the starting point of defence does not lie in making this distinction. TrendAI says grading AI involvement does not change the basic defences.
- **Tags:** detection, deception, defence, outcomes, failure-modes, cyberstrikeai, exposure, ai-weaknesses

## Key statistics

| Statistic | Value | Location | Quote |
|---|---|---|---|
| Case A: organisations tested (lower bound) | 19+ (Japan 16+) | §5 | "わずかな期間に、私たちが特定できただけで19組織以上（うち日本が16組織以上）が検証の対象となり、そのそれぞれに同一形式の報告書と証拠の索引が残されていました。" |
| Case A: agents in the platform | 44 | §5 | "基盤内の記録には「認証情報探索を担当するエージェント 8/44」といった表記があり、44のエージェントが分業する構成であることを確認しました。" |
| Case B: attempts against AI/GPU cluster that all failed | hundreds (数百回) | §6 | "クラスタへの侵入を狙った数百回の試行が、すべてエラーで終わっていました。" |
| Case C: campaigns run in 2026 | at least 6 | §7 | "2026年を通じて少なくとも6つのキャンペーンを、特に9月以降は並行して走らせていたことを確認しています。" |
| Observation windows by case | A: October 2026; B: August to September, about 24 days; C: January to October | §8 | "事例Aは2026年10月の短期集中、事例Bは8〜9月の約24日間、事例Cは1月から10月にかけて複数のキャンペーンを並行させる長期運用でした。" |

## Entities and where they appear

- **Malware and tools:** CyberStrikeAI (open-source AI-agent penetration testing tool, Case A) — §5, §8; unnamed LLM(s) used for attack planning and tooling (Case B); model not identified — §6, §11; LLM-generated style scripts and command history (Case C, high confidence) — §7
- **Protocols and technologies:** Oracle WebLogic Server, Yamaha RTX1210, Cisco SD-WAN, Citrix NetScaler, F5 BIG-IP, GIS server with default credentials, FTP, SSH, web shell, command and control (C2), inference services, AI workflow platforms and GPU clusters
- **Sectors:** small and medium enterprises, regional public bodies, legacy web systems (sector not narrowed), exposed AI/GPU infrastructure, VPN and boundary devices
- **Regions:** Japan, South Korea, Taiwan, Hong Kong, United Kingdom, France, Italy, Qatar, Colombia

## Section map

| Section | Heading |
|---|---|
| 1 | ARTEXだけではない：日本を狙う3つの攻撃基盤に見るAI関与の実態 |
| 2 | はじめに |
| 3 | 本稿が見ているもの、見ていないもの |
| 4 | 3つの攻撃基盤の全体像 |
| 5 | 事例A：AI駆動（工程全体を担うエージェント型ハーネス） |
| 6 | 事例B：AI支援（人間主導での計画と道具作り） |
| 7 | 事例C：限定的なAI支援（ツール作成に残るAIの痕跡） |
| 8 | 3事例を並べて見えてくること |
| 9 | 「AI攻撃」をどう捉えればよいか |
| 10 | 防御に向けて |
| 11 | まだ分からないこと、これからのこと |
| 12 | 情報の取り扱いと、お願い |

## Limitations stated by the source

- "解析の対象は、あくまで攻撃者が公開状態のまま放置していたサーバー上のファイル群です。被害を受けた側のログやディスク、通信記録は一切含まれていません。" (§3)
- "逆に、個々の試みが実際に成功したのか、被害が具体的にどれほどの規模なのか、そして攻撃者が何者なのかは、このデータだけでは分かりません。" (§3)
- "ここに挙げた数は、いずれも私たちが確認・特定できた範囲にもとづく下限の目安であり、実際にはこれを上回る可能性があります。" (§4)
- "図に示した観測期間は私たちが取得したスナップショットの範囲であり、実際の活動はこれより前から始まっていた可能性があります。" (§8)
- "攻撃者が何者なのか、3つの事例が同一の主体によるものかどうか、被害が実際にどれほどの規模なのか、そして実際に使われたAIモデルが何なのか。これらはいずれも未確定です。" (§11)

## Quotes worth keeping

- "AIは攻撃の規模と速度を確かに押し上げましたが、攻撃者が探しているのは相変わらず「鍵のかかっていない扉」です。" (§2)
- "AIが自律的に攻撃を遂行した証拠はありません。" (§6)
- "AIは攻撃者の「人数」を増やしましたが、やっていることは相変わらず「鍵のかかっていない扉」を探すことです。" (§9)

## Analyst notes (Claude's judgement, not the source's)

My judgement: this is a vendor overview that deliberately withholds IOCs, victim names and technical detail (promised for later articles), so it supports claims about framework type, scale and AI role but not reproducible indicators. Published date 2026-10-23 is from page metadata, not printed in the text; the authors (Joseph C Chen, 松川 博英) are also from page metadata and not printed in the text. The case A architecture (CyberStrikeAI, 44 agents) is named and counted, but the report does not say which LLM it used, what the operator supplied, or time, cost or token figures; the dashboard fields for success rate and token use are mentioned without values. Several comparison facts (6,000+ IPs scanned in Case B, 1,300+ WebLogic candidates and 35+ VPN entry points in Case C) appear only in an overview table in section 4 and are not quoted here. Case C's AI role is a stylistic inference. Case B's report that AI/GPU services were targeted and the false-pretext prompt are the clearest guardrail-bypass observations. The AI weakness of citing non-existent CVE numbers is labelled in the source as a general LLM tendency, not observed here. This page also refers to a PHP flaw found by AI audit as context; that is relayed from other reporting, not TrendAI's own finding.

<!-- END AGENT BRIEF -->

---

<!-- BEGIN SOURCE TEXT -->

<!-- section: 1 | ARTEXだけではない：日本を狙う3つの攻撃基盤に見るAI関与の実態 -->

# ARTEXだけではない：日本を狙う3つの攻撃基盤に見るAI関与の実態

国内の企業や団体が運営するWebシステムからの情報漏えいが相次いで公表されています。昨今のサイバー攻撃に対するAIの悪用の可能性について、当社のリサーチャーが調査した結果をレポートします。

<!-- section: 2 | はじめに -->

## はじめに

この秋、国内の企業や団体が運営するWebシステムからの情報漏えいが相次いで公表されています。背景として「AIを悪用した攻撃」を指摘する声も多く聞かれるようになりました。私たちの観測でも、日本の組織を狙う攻撃にAIが使われている例は実際に確認できています。ただし、その「関わり方」は決して一様ではありません。そして、攻撃者が入り込む侵入口そのものは、いまも昔と変わらず、公開された旧式のシステムや設定の不備です。


この点を具体的に示してくれるのが、私たちが独自に解析した3つの攻撃基盤です。ここでいう「攻撃基盤」とは、攻撃者が一連の攻撃を回すために使っていたサーバー環境一式を指します。偵察や攻撃に使うツールやスクリプト、標的リスト、攻撃の結果や記録、コマンド履歴などが置かれていました。その作り込みの度合いは事例によって幅があり、熟練者の手作業に近いものから、工程全体を自動化したAIエージェント型のプラットフォーム（指令制御などを含む）まで、さまざまです。


少し前の状況を振り返っておきます。GMOサイバーセキュリティ byイエラエは、日本企業への侵害を追う中で、攻撃元インフラからAIによる自律型ペネトレーションテストシステム「ARTEX」が使われていたことを[確認したと報告しました](https://gmo-cybersecurity.com/blog/20261019/)。これは、韓国の金融機関を狙った同種のキャンペーンでARTEXの使用を報じた[CrowdStrikeの調査](https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/)とも符合します。また、マクニカ セキュリティ研究センターは伊藤忠サイバー＆インテリジェンス、セキュアスカイ・テクノロジーと連名で[国内Web侵害の急増を整理し](https://security.macnica.co.jp/blog/2026/10/web-incidents2026.html)、JPCERT/CCも[注意喚起を公表しています](https://www.jpcert.or.jp/at/2026/at260030.html)。マクニカの記事は、一連の攻撃について「AIが使われたと断定できるログや痕跡は確認されていない」としながらも、サイトごとに不備を広く調べる動きを人手だけで繰り返すのは現実的でなく「AIの活用を否定する方が難しい」と述べています。また、公開システムへの攻撃急増とそこに見えるAIの兆候については、私たちのチームも[国内セキュリティインシデントの振り返り](/ja_jp/jp-security/26/j/securitytrend-20261016-01.html)や[公開サーバのハードニング](/ja_jp/jp-security/26/j/expertview-20261008-01.html)で継続的に報告してきました。


では、日本を狙う攻撃の背後にあるAIは、ARTEXだけなのでしょうか。そして「AIによる攻撃」とは、実際のところ何を指すのでしょうか。


私たちが解析した3つの基盤は、いずれもこれらの報告とは別系統のものです。すべて、攻撃者自身がインターネット上に露出させていたサーバー、いわゆるオープンディレクトリに残されたファイルから得られました。実のところ、オープンディレクトリ上では、AIを用いて多数の国を無差別に攻撃している基盤を数多く観測しており、日本もしばしばその標的リストに含まれます。本稿では、その中から特に日本への関心や攻撃目的が強い3つを選び、掘り下げます。この3つの基盤は、AIとの関わり方、すなわちAIが担う範囲とその確からしさが異なります。本稿ではその違いを手がかりに、AIが攻撃の何を変え、何を変えていないのかを整理します。結論を先に申し上げれば、AIは攻撃の規模と速度を確かに押し上げましたが、攻撃者が探しているのは相変わらず「鍵のかかっていない扉」です。ですから、私たちが取るべき防御の優先順位も変わりません。


本稿は、まず3つの基盤の全体像をお伝えするものです。それぞれの事例の技術的な詳細については、今後、必要に応じて個別の記事などで取り上げていくことを検討しています。


なお、本稿では攻撃者のIPアドレスやドメインといった侵害指標（IOC）を公開しません。これらは捜査への影響を避けるため、法執行機関にのみ提供する予定です。被害が疑われる組織への通知も、あわせて準備を進めています。

<!-- section: 3 | 本稿が見ているもの、見ていないもの -->

## 本稿が見ているもの、見ていないもの

記述を正しく受け取っていただくために、私たちが何を見て、何を見ていないかを最初にはっきりさせておきます。


解析の対象は、あくまで攻撃者が公開状態のまま放置していたサーバー上のファイル群です。被害を受けた側のログやディスク、通信記録は一切含まれていません。そのため本稿で言えるのは、攻撃者が何を準備し、何を試み、何を自ら記録していたか、までです。逆に、個々の試みが実際に成功したのか、被害が具体的にどれほどの規模なのか、そして攻撃者が何者なのかは、このデータだけでは分かりません。攻撃者の報告ファイルには「成功した」という自己申告が数多く含まれていますが、私たちは攻撃者側に直接の裏付けがあるものだけを「確認」として扱い、計画や試行にとどまるものと厳密に分けています。


取得したデータには個人情報や認証情報が含まれていたため、社内では閲覧できる担当者と保管期間を限定して取り扱いました。本稿で被害組織を名指しせず、件数・業種・規模・国だけで記述するのは、一次情報を保持したうえでの意図的な判断です。組織が特定される事態を避けるためとご理解ください。


本文では、確からしさを次の3語で区別しています。

| **表現** | **意味** | 
| 確認 | 攻撃者側のファイルに直接の証拠がある | 
| 高確度 | 複数の間接的な証拠が一致している | 
| 推測 | 振る舞いやコードの特徴からの推定にとどまる | 

<!-- section: 4 | 3つの攻撃基盤の全体像 -->

## 3つの攻撃基盤の全体像

細部に入る前に、まず全体像をお示しします。3つの基盤は、AIが担う範囲（工程全体を自律実行するのか、計画立案と道具作りに使うのか、道具作りなど一部に限るのか）と、その確からしさの二つの軸で分かれます。事例Aは工程全体をAIが駆動（確認）、事例Bは人間が主導しつつAIに計画立案と道具作りを広く支援させ（確認）、事例Cはツール作成など限定的な範囲でAIを使った痕跡（高確度）です。活動時期は事例ごとに異なりますが、いずれも2026年の出来事であり、その多くはGMOやCrowdStrikeの報告が公表されるより前から動いていました。

| **観点** | **事例A** | **事例B** | **事例C** | 
| AIが担う範囲 | 工程全体を自律実行（エージェント型ハーネス） | 計画立案と道具作り（広範な活用） | 道具作りなど一部に限定（限定的な活用） | 
| AI利用の確証 | 確認 | 確認 | 高確度（AI生成の様式的痕跡が複数一致。直接のプロンプト・キー等は未発見） | 
| 活動期間（観測範囲） | 2026年10月（短期集中） | 2026年8〜9月（約24日間） | 2026年1〜10月（長期・並行） | 
| 主な標的国 | 日本中心（台湾・香港も） | 日本中心（韓国のAI資産も） | 日本・韓国中心（英・仏・伊・カタール・コロンビア等も標的リストに） | 
| 標的の性質 | 中小企業・地域公共の旧式Webシステム全般 | 旧式Webシステム、および外部公開されたAI/GPU基盤 | VPN機器（日本で普及するヤマハ RTX1210 等）やWebLogicの露出を見つけ次第 | 
| 試行対象の規模 | 19組織以上（うち日本16組織以上） | 日本の6,000以上のIPアドレスを走査、うち数社を重点的に攻撃 | 1,300以上のWebLogic候補、35以上のVPN入口 | 
| 深い侵害が言える件数 | ごく一部（1社の侵入連鎖が最も明確） | 1〜2社（最深侵害と大量のデータ窃取） | 一部（VPN接続の成功は多数、深部までの侵害は限定的） | 
| 作業言語 | 簡体字中国語 | 簡体字中国語 | 簡体字中国語 | 

ここに挙げた数は、いずれも私たちが確認・特定できた範囲にもとづく下限の目安であり、実際にはこれを上回る可能性があります。正確な数値は別途の詳細レポートに譲ります。


標的国を見ると、日本が最大であるだけでなく、攻撃者が日本を特に強く意識していた様子もうかがえます。取得したファイルやディレクトリの中には、jp\_success（日本での成功）、jp\_attack（日本への攻撃）、jp\_cve\_attack（日本へのCVE悪用）といった、日本向けであることを明示した名前が付けられたものがありました。単に結果として日本が多かったのではなく、攻撃者が成果や作業を日本単位で整理していた、と読み取れます。もっとも、これは日本だけが標的だという意味ではありません。冒頭で述べたとおり、同種のAI関与の攻撃は他国にも向けられており、私たちは他国を対象とした事例も確認しています。本稿は日本の読者に向けて、そのうち日本に強く関係する3つをあえて取り上げているにすぎず、日本はこの問題の重要な一面ではあっても、全体像ではありません。


ここで一つ、見逃せない対照があります。GMOの報告が描いていたのは「国と業種を絞ったキャンペーン」でした。これに対し、私たちが見た3つの基盤は、いずれも業種を絞らず、外から攻撃しやすいシステムを手当たり次第に探し、見つかった相手をそのまま狙うやり方でした。国の面では日本を主眼に置きながら、業種の面では絞り込まずに機会を広く拾う、という選び方だったと言えます。同じ「AIと日本」という文脈の中にも、攻撃者の狙いの付け方には幅があるということです。この違いは、第7章で改めて取り上げます。

<!-- section: 5 | 事例A：AI駆動（工程全体を担うエージェント型ハーネス） -->

## 事例A：AI駆動（工程全体を担うエージェント型ハーネス）

「AIが攻撃する」とは、具体的にどういう状態を指すのでしょうか。事例Aは、その問いに最も直接的に答えてくれます。


この基盤では、CyberStrikeAIと呼ばれるAIエージェント型のペネトレーションテスト用ツールが悪用されていたことを確認しました。これは公開されているオープンソースのツールで、外部に露出していた管理コンソールは簡体字中国語の画面を持ちます。偵察から脆弱性の調査、検証、攻撃、指令制御（C2）、居座りのための永続化、情報の持ち出し、そして報告書の自動生成までが、一続きの反復可能なワークフローとして組み上げられていました。


とりわけ特徴的なのは、これらの工程が役割の異なる多数のエージェントに分担されていた点です。基盤内の記録には「認証情報探索を担当するエージェント 8/44」といった表記があり、44のエージェントが分業する構成であることを確認しました。それぞれのエージェントが偵察や脆弱性探索、攻撃、持ち出しなどを受け持ち、結果を自動的にデータベースへ書き込み、構造化された報告書を生成していきます。標的国の言語に合わせた出力、たとえば日本語のフォームや偽のログインページなども、基盤側が自ら作り出していました。外部に露出していた管理コンソールのダッシュボードにも「ツール実行成功率」「Token用量」「バッチ作成」といった項目が並んでおり、工程を多数のエージェントに分担・自動実行させる構成であることがうかがえます（図1）。なお掲載する画面は、識別情報であるIPアドレスを墨消ししており、具体的な標的情報は含みません。

これを「AI支援」ではなく「AI駆動」と呼ぶ根拠は、その規模と一貫性にあります。わずかな期間に、私たちが特定できただけで19組織以上（うち日本が16組織以上）が検証の対象となり、そのそれぞれに同一形式の報告書と証拠の索引が残されていました。これは人間が思いつくままに残したメモではなく、基盤が工程を構造化した結果として生まれたものです。この規模は、個々の標的へ繰り返し接触することで達成されたものではありません。基盤は多数の標的を並行して扱いつつ、一つの標的への接触は検知を避けるため低頻度に抑えており、1組織のログだけを見ていては気づきにくい形でした。


一方で、試行の対象は多くても、深い侵害まで言えるのはごく一部にとどまる点も、あわせて確認しています。多くの標的について、基盤自身が「セッションなし、Webシェルなし、持ち出しなし」と記録していました。「試行された」ことと「侵害された」ことは、慎重に区別する必要があります。


そして肝心なのはここです。最も深い侵入連鎖が成立したその一例でさえ、侵入口は認証のない公開管理画面という、ごく旧式のWebシステムでした。目新しい脆弱性ではありません。AIは攻撃の規模と再現性を確かに変えましたが、入り込める扉がなければ、AIを使っても侵入はできなかったのです。


なお本稿では、基盤の内部構成の詳細や、C2の通信方式、永続化の具体的な手口には立ち入りません。これらは防御に必要な範囲に絞って扱います。

<!-- section: 6 | 事例B：AI支援（人間主導での計画と道具作り） -->

## 事例B：AI支援（人間主導での計画と道具作り）

事例Bの主軸は、人間が主導する攻撃において、AIを「道具」として広く使っていた点にあります。攻撃の主体はあくまで人間であり、LLM（大規模言語モデル）は、その計画立案と道具作りを加速させる役回りに徹していました。事例Aのように工程全体を自律実行するのではなく、人間が判断し、必要な部分をAIに任せるという使い方です。


最も直接的な証拠は、攻撃者がLLMに攻撃計画を作らせた出力ファイルが残っていたことです。そこには、AIやGPUを提供するサービスへの偵察・攻撃の計画が生成された痕跡がありました。しかも依頼の際、攻撃者はLLMに対して「これは正規の業務（許可された検査）である」という前提を与えていたことを確認しています。これは、モデルの安全上の制限（ガードレール）を迂回させるための、偽りの前提の付与です（ガードレールを回避する目的）。手口の詳細はここでは触れませんが、こうした「正規を装った依頼」が現実に用いられていたという事実そのものが重要です。


もう一つ観察されたのは、AIが攻撃の「道具」であるだけでなく、それ自体が「標的」にもなっていたことです。攻撃者が整理していた標的の一覧には、AI関連の基盤やサービス（AIワークフロー基盤、LLMの前処理基盤、推論サービスなど）が含まれていました。さらに、他者のAIサービスの利用権を乗っ取ったり、複数を束ねて使い回したりするためのツールや仕組みも用意していたことを確認しています。その狙いは、AIの推論能力を安く大量に手に入れることにあったと推測されます。なお、この攻撃者が旧式のWebシステムに対して行った侵害は深刻でした。少なくとも1社では、FTPからデータベース、管理者権限、Webシェル、SSHに至る完全な制御チェーンを確立し、清掃された後も繰り返し裏口を復旧していました。別の1社からは、既定の認証情報のまま公開されていたGISサーバーを足がかりに、地籍・商業データ数十万件とWindowsの認証情報、メールを持ち出していたことを、攻撃者側に残された取得物とダウンロード記録から確認しています。


ただし、当社の評価として言えるのは、ここでもAIは計画と道具作りを速め、効率化する加速役にとどまっていた、ということです。AIが自律的に攻撃を遂行した証拠はありません。攻撃者は依然として、手書きのスクリプトや既製のツール、そして自らの判断に主に頼っていました。さらに、AIやGPUの基盤に対する一部の試みは失敗に終わっていたことも確認しています。クラスタへの侵入を狙った数百回の試行が、すべてエラーで終わっていました。


ここから言えることは、二つあります。第一に、そして主軸として、この攻撃者は人間主導で、AIを計画と道具作りの「道具」として広く使っていました。第二に、副次的ながら重要な点として、その攻撃対象自体にAIサービスが含まれていました。社内で運用するAI基盤、すなわち推論サービスやワークフロー、GPU環境は、新しい攻撃面として棚卸しの対象に加える必要があります。

<!-- section: 7 | 事例C：限定的なAI支援（ツール作成に残るAIの痕跡） -->

## 事例C：限定的なAI支援（ツール作成に残るAIの痕跡）

3つめの基盤は、AIの関与の仕方が事例A・Bとは異なります。ここでAIが担っていたのは、工程全体でも計画立案でもなく、攻撃者が使う道具（スクリプト）の作成という、限定的な範囲でした。そしてその痕跡は様式のレベルで複数そろっており、私たちは高確度と評価しています。ただし、プロンプトの本文やAPIキーといった直接の証拠までは得られていないため、「確認」とは区別します。


この攻撃者は、自動化と証拠管理の習慣を備えた熟練者でした。キャンペーンごとにディレクトリやログ、証拠、成功リストを整然と整え、誤検知を抑えるための独立した検証の仕組みまで持っていました。VPN機器やWebLogic<sup>※</sup>の露出を相手を選ばず手当たり次第に突きながら、2026年を通じて少なくとも6つのキャンペーンを、特に9月以降は並行して走らせていたことを確認しています。標的とされた境界装置には、Cisco SD-WAN、Citrix NetScaler、F5 BIG-IP、ヤマハ RTX1210 が含まれていました。前者の3つは公開済みの脆弱性や管理機能の悪用が試みられていたのに対し、RTX1210 については製品の脆弱性ではなく、取得された設定ファイル内に残っていた認証情報が使われ、企業の内部ネットワークへ直接接続できていたことを確認しています。日本の中小企業や拠点で広く使われているこの機器が、まとまった数で標的になっていた点に、この攻撃者が日本の導入環境をよく意識していた様子がうかがえます。

※WebLogic（Oracle WebLogic Server）：Java/Jakarta EE アプリケーションを開発・デプロイ・実行するためのアプリケーションサーバ向けミドルウェア


AI支援を示す痕跡は、攻撃者自身が残した成果物の「書きぶり」に表れていました。一つは、攻撃者のコマンド履歴です。偵察や横展開の一連のコマンドが、節ごとに区切りの見出し（echo '=== … ===' のような出力整形）で自己注釈されていました。これは、人間が対話的に打ち込む履歴ではあまり見られず、LLMが「読みやすく整形した手順」を生成したときに特徴的に現れるものです。もう一つは、特定の標的の後処理を確認するために用意された自作スクリプトです。ステータス表示に絵文字を用い、丁寧なセクションコメントで整然と構造化されていました。これは、現代のLLMが生成するコードに非常に強く見られる様式的な指紋です（図2）。こうした「絵文字を交えた整ったコメント」や「攻撃対象を名指しするコメント」がAI生成物に残りやすい傾向は、当社のインシデントレスポンスでも観測されており、別記事で[報告しています](/ja_jp/jp-security/26/j/expertview-20261008-01.html)。

様式的な痕跡が複数、独立に一致している点が、単なる「AIらしさ」を超えて高確度と言える根拠です。一方で、これらはあくまで様式のシグネチャであり、熟練者が意図してこの作法で書いた可能性を完全には排除できません。直接の証拠が欠けている以上、私たちは「確認」ではなく「高確度」にとどめます。いずれにせよ、ここでのAIの役割は「道具作りの補助」という限定的なものであり、事例Aのような自律実行（AI駆動）とは一線を画します。この事例の技術的な詳細についても、機会をあらためて取り上げられればと考えています。

<!-- section: 8 | 3事例を並べて見えてくること -->

## 3事例を並べて見えてくること

3つの事例を並べると、事実として言える共通点と相違点が浮かび上がります。ここでも事実と推測は分けてお示しします。


共通点は、いずれも事実として指摘できます。3つの基盤はどれも、運用者の作業言語が簡体字中国語でした。いずれも日本を最大の標的とし、近隣の国や地域にも並行して手を広げていました。侵入口の性質も共通しており、公開された旧式システムや、既定設定のまま放置された不備です。標的の選び方も共通しています。3つの基盤はいずれも業種を絞らず、外から攻撃しやすいシステムを見つけ次第狙う機会的な選定であり、第3章で触れたGMO報告の「国と業種を絞ったキャンペーン」とは、この点で対照的でした。そして、これらの活動の多くは、外部報告が公表されるより前から続いていました。この点はとりわけ重要で、下の図3で視覚的に確かめられます。図に示した観測期間は私たちが取得したスナップショットの範囲であり、実際の活動はこれより前から始まっていた可能性があります。


標的は日本を中心に、韓国など近隣に偏っていましたが、そこだけに限られていたわけではありません。事例Aでは台湾と香港の組織も標的に含まれており、事例Cにいたっては、英国・フランス・イタリア・カタール・コロンビアといった国々の組織が、WebLogicの探索対象リストに名を連ねていました。ただし、これらの多くは広域スキャンの結果として「リストに載っていた」段階であり、侵害が成立したことを意味しません。いずれにせよ、これらの基盤は日本を主眼に置きつつ、スキャンで広く網をかけ、引っかかった他国の資産については特に狙いを定めていたわけではなく、見つかったついでに拾っていた、という理解のほうが実態に近いと考えられます。


相違点も、やはり事実として言えます。最も大きな違いは、AIが担う範囲と、その確からしさです。担う範囲は、工程全体の駆動（事例A）、計画と道具作りの広範な支援（事例B）、道具作りなど一部に限定した支援（事例C）に分かれます。活動の時間軸と狙う資産の種類も異なります。事例Aは2026年10月の短期集中、事例Bは8〜9月の約24日間、事例Cは1月から10月にかけて複数のキャンペーンを並行させる長期運用でした。狙う資産も、旧式のWebシステム全般（事例A）、WebシステムとAI/GPU基盤（事例B）、VPN機器とWebLogic（事例C）と分かれています。


一方で、3つの事例が同一の主体によるものかどうかは分かりません。GMOやCrowdStrikeが報じたARTEX利用の攻撃者と同一だという証拠もありません。作業言語が簡体字中国語であることは、あくまで「簡体字中国語の使い手」であることを示すにすぎません。運用者の所在や所属を推定する弱い手がかりにはなっても、それを断定する根拠にはならないのです。

<!-- section: 9 | 「AI攻撃」をどう捉えればよいか -->

## 「AI攻撃」をどう捉えればよいか

「AI攻撃」という言葉は便利ですが、漠然と使うと判断を誤らせます。3つの事例から得られる枠組みは、拍子抜けするほど単純です。AIは攻撃の一部を変えましたが、肝心なところは変えていません。

| **観点** | **内容** | 
| AIが変えたもの | 並行して扱える標的の数、試行の速度、標的国の言語への対応、記録と報告の自動化 | 
| AIが変えていないもの | 悪用される脆弱性の種類、侵入口の性質（公開された旧式システムや既定設定）、深い侵害に至る割合 | 
| AI側の弱点 | 〔本件で観測〕計画段階のものを実施済みと記録する、自己評価が楽観的すぎる ／ 〔LLM一般に知られる傾向〕存在しない脆弱性番号を引用する | 

専門外の方に説明するなら、こう言えます。AIは攻撃者の「人数」を増やしましたが、やっていることは相変わらず「鍵のかかっていない扉」を探すことです。扉の種類も、鍵のかけ忘れという弱点も、昔から変わりません。変わったのは、同時に何千もの扉を、しかも標的国の言語に合わせて、疲れを知らずに叩けるようになったことです。マクニカも、基礎的な不備や既知の脆弱性をマシンスピードで広く探る動きを指摘しており、これは私たちの事例Aと重なります。


ただし一点、見落とせない動きがあります。AIが新種の脆弱性（ゼロデイ）を発見する能力は、もはや理論上の話ではなく、現に実証されています。たとえば2026年10月に公表されたPHPの重大な脆弱性（PHP2Shell）は、AIを用いた監査によって攻撃者より先に発見されました。ただしこれは防御・研究の側による発見であり、攻撃者がAI発見のゼロデイを実際に悪用した痕跡は、私たちの3基盤では確認していません（侵入口は依然として既知の不備や設定ミスでした。マクニカも、一連の事案でのAIによるゼロデイ悪用は現時点で確認されていないとしています）。「AIが新しい鍵穴を見つけられる」という能力と、「攻撃者がそれを悪用している」という事態は分けて捉える必要がありますが、能力が実証された以上、その悪用が広がることは現実的な懸念です。


ここまでを踏まえると、防御する側にとって実務的に重要な見方が二つあります。


一つは、AIの「弱点」が検知の手がかりになることです。上の表にも挙げたとおり、AIの自己申告は実態より楽観的で、まだ試してもいないのに「成功」と記録したり、実在しない脆弱性番号を計画に紛れ込ませたりします。これは、報告された「成功」の数をそのまま信じてはいけないという戒めであると同時に、検知やおとり（ハニーポットなど）に使える隙でもあります。


もう一つは、AIがどれだけ役立つかは攻撃者の目的によって変わる、ということです。高度に専門化し、磨かれた手順を持つ攻撃者には、AIは必ずしも大きな助けになりません。実際、事例Cの攻撃者は、AIを道具作りに限って使いつつ、独立した検証の仕組みで誤検知を自ら抑えていました。一方、新しい標的を広く探索する攻撃者にはAIが計画立案や道具作りを助け（事例Bに近い）、最短時間でできるだけ多くを侵害したい攻撃者にはAIが規模と速度を押し上げます（事例Aに近い）。「AI攻撃だから一律に危険」とは限らないのです。


この「関わり方の幅」は、一つのスペクトラムとして捉えると見通しやすくなります。AIの関与は「あるか・ないか」の二択ではなく、AIが担う範囲（道具作りなど一部か、工程全体か）と、その確からしさの両面で程度を持ちます。横軸にAIが担う範囲をとり、3事例を配置したのが図4です。ノードの塗りは確からしさを表し、半分塗り（◑）が高確度、塗りつぶし（●）が確認です。

この区別は、状況を正しく理解するのに役立ちます。「AI攻撃」を一つの塊として扱うと、この幅が見えなくなり、脅威を過大にも過小にも見誤りがちだからです。ただし正直に申し上げれば、防御の出発点がこの見極めにあるわけではありません。攻撃者がスペクトラムのどこにいようと、入り込んだ扉は同じ「鍵のかかっていない扉」であり、打つべき基本の手も変わりません。重要なのは、その基本をどう徹底するかです。次章では、それを具体的にお示しします。

<!-- section: 10 | 防御に向けて -->

## 防御に向けて

AIが攻撃の規模を変えても、防御の優先順位は変わりません。むしろ、基本の徹底がこれまで以上に効きます。何から着手すべきかを、3つの事例と、JPCERT/CC・マクニカの観測に照らして、優先順位の形でお示しします。

| 優先度 | 対策 | 根拠となる事例 | 
| 1 | 公開Webシステムの棚卸しと、旧式基盤の更新・隔離 | A・B・C | 
| 2 | 既定の認証情報や管理画面が外部に露出していないかの点検 | A | 
| 3 | VPN機器・境界装置の設定管理と、認証情報の使い回しの確認 | C | 
| 4 | 社内AIサービス（推論・ワークフロー・GPU基盤）の外部露出の確認 | B | 
| 5 | 低頻度・分散型の試行を前提とした監視の設計 | A | 
| 6 | 業務でLLMを使う組織における、偽りの前提による誤用への備え | B | 

優先度1から3は、JPCERT/CCとマクニカが繰り返し強調している点とそのまま重なります。すなわち、管理・運用側が不特定多数のアクセスを想定していないシステム（管理画面、BIツール、従業員向けシステムなど）の露出、過剰な応答や権限を持つAPI、そして既定認証情報の放置です。これらはAIの登場以前からの弱点であり、AIはそれを高速かつ広範囲に突いているにすぎません。


優先度4と6は、本稿の事例Bが固有に示す新しい観点です。AIを使う側だけでなく、AIを運用する側も棚卸しの対象になります。外部に露出した推論サービスやGPU基盤は、それ自体が攻撃面です。業務でLLMを使う組織であれば、「正規の業務を装った依頼」による誤用への備えも欠かせません。


優先度5は、事例Aのように多数の組織へ薄く広く試行する攻撃では、自組織の単発の異常だけでは判断がつきにくいことを踏まえたものです。


加えて、先に触れたPHPの事例が示すように、AIは攻撃者だけでなく防御・研究の側でも脆弱性の発見を速めています。重大な脆弱性が公表されてから悪用が始まるまでの時間は、今後さらに短くなり得ます。だからこそ、パッチ適用の速さと、適用までの時間を埋める仮想パッチ（バーチャルパッチ）の価値が、これまで以上に高まっています。

<!-- section: 11 | まだ分からないこと、これからのこと -->

## まだ分からないこと、これからのこと

現時点で確定していないことを、正直に書き留めておきます。攻撃者が何者なのか、3つの事例が同一の主体によるものかどうか、被害が実際にどれほどの規模なのか、そして実際に使われたAIモデルが何なのか。これらはいずれも未確定です。本稿はあくまで攻撃者側のファイルからの観測であり、被害者側からの確認を待つ必要があります。


各事例（AI駆動の事例A、AI支援の事例B、限定的なAI支援の事例C）の技術的な詳細についても、今後、必要に応じて個別の記事などで掘り下げていくことを検討しています。関係機関との連携も続けていきます。

<!-- section: 12 | 情報の取り扱いと、お願い -->

## 情報の取り扱いと、お願い

私たちは本件の分析結果を、法執行機関へ提供する予定です。被害が疑われる組織への通知も、あわせて準備を進めています。本稿でIOCを公開しないのは、捜査への影響を避けるためです。


一方で、公開後は、他のセキュリティベンダーとの情報共有や調査協力に応じる用意があります。マクニカやJPCERT/CCが呼びかけているとおり、被害に遭った際に一つでも多くの手口を共有することが、次の被害を減らす確かな一歩になります。私たちも、その考え方を共有しています。


被害の可能性を懸念される組織、あるいは関連する情報をお持ちの組織は、[弊社お問い合わせ窓口](https://www.trendaisecurity.com/ja/contact)までご連絡ください。

（参考）

・GMOサイバーセキュリティ byイエラエ「[相次ぐ不正アクセスの攻撃元の多くがAIであることを確認](https://gmo-cybersecurity.com/blog/20261019/)」（2026年10月19日）

・CrowdStrike「[Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance](https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/)」（2026年10月7日）

・マクニカ セキュリティ研究センター「[相次ぐWEBシステムからの情報漏洩事案について](https://security.macnica.co.jp/blog/2026/10/web-incidents2026.html)」（2026年10月7日）

・JPCERT/CC「[直近で相次いでいる国内組織における不正アクセスに関する注意喚起](https://www.jpcert.or.jp/at/2026/at260030.html)」（2026年10月8日公開、10月9日更新）

・トレンドマイクロ「[2026年1月～9月の国内セキュリティインシデントを振り返る](/ja_jp/jp-security/26/j/securitytrend-20261016-01.html)」（2026年10月16日）

・トレンドマイクロ「[Webサーバのセキュリティの要点は？～Webシェル侵害から考える公開サーバのハードニング～](/ja_jp/jp-security/26/j/expertview-20261008-01.html)」（2026年10月8日）

・The Next Web「[PHP rushes out emergency patches for two critical bugs AI found first](https://thenextweb.com/news/php2shell-php-rce-ai-openai-wiz)」（PHP2Shell、CVE-2026-109618／109619。AIを用いた監査による発見）