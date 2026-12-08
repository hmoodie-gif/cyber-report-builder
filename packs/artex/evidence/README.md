# ARTEX research

TIA's working evidence base on ARTEX, the open-source LLM-driven autonomous penetration testing framework that was used in real intrusions from late September 2026, and, since 13 November 2026, on other AI attack frameworks (Cairn, Hermes Agent, CyberStrikeAI, Strix, Villager and others). Started 6 November 2026. Lead: Heath Moodie.

**This folder is deliberately kept out of `corpus/`.** Sources here are not in `corpus/sources.csv` or `corpus/cti/*.csv`. Move a source into the main corpus only by a deliberate decision.

## What it's for

A content drop for the TIA website. It began as a **grouping assessment** of everything public on ARTEX. On 12 November 2026 Heath chose to reshape it around AI attack frameworks in general, with ARTEX as the main case: how the frameworks work, what they achieved against what they attempted, and what defenders can do. On 16 November 2026 Heath set the report outline as "Rise of AI attack frameworks": how many are in the wild, a comparison table of what each brings, how many are on the internet and how they are hosted, and what this means in operational terms and themes (`tools/report-builder/packs/artex/framework.md`). Scope is open-source agent frameworks used in intrusions; general agents used as the attack tool are out of scope (Heath, 16 November 2026).

## Layout

| Path | What lives there |
|---|---|
| `sources.csv` | Index of extracted sources (same columns as `corpus/sources.csv`) |
| `sources/<citekey>.md` | Source text with location markers and an agent brief at the top. Read the brief first |
| `cti/` | `reports.csv`, `findings.csv`, `evidence-register.csv`, `adversarial-check.csv` for the sources in this folder only; `extract/` holds the extraction JSON |
| `candidates.csv` | Related public reporting found in the sweep. **Not extracted.** Heath judges which to add |
| `notes/` | Synthesis brief (clusters, conflicts, autonomy evidence, gaps) and search notes for both sweeps |
| `raw/`, `pdf/` | Original HTML and PDF downloads. Local only (gitignored) |

## Citing

Same rules as the corpus: `[citekey, §N]` for web sources (nearest `<!-- section: N | heading -->` marker), `[citekey, p. N]` for PDFs (nearest `<!-- page: N -->` marker, PDF page index). Quote word for word. Every quote in the briefs passed `tools/cti/cti_add_source.py`'s verbatim check at extraction time.

## Seed sources (extracted)

The full list of all 40 extracted sources is `sources.csv`.

| Citekey | Source | Published |
|---|---|---|
| `crowdstrike2026artexkorea` | CrowdStrike, Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance | 7 October 2026 |
| `csa2026artexkoreanbanks` | Cloud Security Alliance, ARTEX: Open-Source Agentic Pentest Tool Turned on Korean Banks | 10 October 2026 |
| `hunt2026artexinfrastructure` | Hunt.io, ARTEX Exposed: Mapping the Infrastructure Behind the South Korean Bank Breaches | 4 November 2026 |
| `censys2026artex` | Censys ARC (Silas Cutler), ARTEX: Agentic Asbestos | 5 November 2026 |
| `roth2026tippingpoint` | Florian Roth, The Tipping Point: When Cyber Attacks Stop Being Limited by People (Medium) | 5 November 2026 (inferred from "1 day ago" on 6 November) |
| `dragos2026frontieraixot` | Dragos, What Frontier AI Models Can Actually Do in an xOT Environment (whitepaper) | September 2026 (updated) |

## Capture notes

Batch 3 (16 November 2026): pages downloaded to `raw/b3/` with curl and converted with trafilatura 2.3.1 (scratch venv), then `clip_markers.py`; the FBI PDF converted per page with PyMuPDF, no OCR needed. Losses: images; Talos's IOC list (a link to GitHub only); the Elastic ES|QL block and Talos's detection-rule lists were kept but not quoted. The AWS link Heath gave (`/cn/` path) serves the English post.

Batch 2 (13 November 2026): pages downloaded to `raw/b2/` and converted with trafilatura 2.3.1, then `tools/cti/clip_markers.py`. Known losses: screenshots and their captions everywhere (NorForge's case studies are almost all screenshots); the Acronis IOC list; Tracebit's per-model results table, which the page draws by script. Repairs made by hand from the page markup: heading text on the Unit 42 and Trend Micro pages; headings and tables on the Gambit page (converted with a fallback); indentation and two figure labels ("Full compromise (admin + persistence)", "Attack paths completed per run") on the Tracebit page. Dates for NorForge, Unit 42, Acronis, Gambit, TrendAI and Straiker come from page metadata because the article text prints none; Gambit's metadata says 8 October 2026 although other sources describe it as a September report.

- Web pages were downloaded as HTML and converted with trafilatura; the Hunt.io page repeats its body twice, so only the first copy was kept. Site navigation, CTAs and "Copy" buttons were dropped; article text is unchanged.
- The Medium post blocked direct download and was captured from the rendered page in Chrome. Figure images are noted as `*Figure: caption*`.
- The Dragos PDF was converted per page with PyMuPDF; pages 1, 3 and 11 needed OCR for some text.

## Status

- [x] Six seeds captured and extracted (6 November 2026)
- [x] Candidate sweep logged in `candidates.csv`; 20 high-priority candidates marked `ingest-next`, 3 language duplicates, 3 deferred (not ARTEX)
- [x] Batch 1 (20 sources) captured and extracted (9 November 2026). Korean, Chinese and Japanese sources are quoted in the original language and checked with `tools/cti/cti_add_source.py --cjk`, which keeps CJK characters when matching (stricter, not looser; the separate `cti/cti_add_source_cjk.py` copy was folded in on 27 November 2026)
- [x] Adversarial claim check of all 158 findings: Sonnet, medium effort, one agent per source, single pass. Results in `cti/adversarial-check.csv` (62 upheld, 96 qualified, 0 refuted)
- [x] `notes/synthesis-brief.md` rewritten for the grouping assessment
- [x] Sweep 2 (12 November 2026): 95 candidates on AI attack frameworks other than ARTEX logged as C123 to C217 (relevance `trend`, with `frameworks` and `fetched` columns); four earlier candidates updated (C023, C037, C057, C117). Search notes in `notes/sweep2-search-notes.md`. None extracted
- [x] Batch 2 (10 sources on other frameworks) captured and extracted (13 November 2026): NorForge (two Cairn posts), Unit 42 (tool comparison; Hermes with DeepSeek), Acronis BOSSAI, Gambit Security, TrendAI (Japanese), Straiker Villager, Tracebit, JPCERT/CC (Japanese). 66 findings, 364 quotes matched word for word. Adversarial check, same method as batch 1: 42 upheld, 24 qualified, 0 refuted. Totals are now 36 sources and 224 findings (104 upheld, 120 qualified)
- [x] `notes/synthesis-brief.md` extended with framework profiles, an outcomes table, defender evidence and a test of the Cobalt Strike comparison (13 November 2026)
- [x] ATT&CK ID validation of the extracts (27 November 2026): 61 of 68 IDs OK in v20.0; one source typo (`T11558.003`, likely T1558.003) and six ATLAS-style `AML.` IDs flagged, nothing removed. `notes/attack-validation-2026-11-27.md`
- [ ] Triage the 181 untriaged candidates (94 from sweep 1, 87 from sweep 2)
- [ ] Cobalt Strike history sources, if the report tests that comparison
- [x] Draft 2 of "Rise of AI attack frameworks" (16 November 2026): `working-drafts/2026-11-artex-grouping-assessment/draft-2.md`, also loaded into the builder as "Draft 2". Not reviewed by Heath. Censys counts are gaps for Heath to fill from `notes/censys-queries.md` (queries written by a Sonnet agent, not run)
- [x] Batch 3 (16 November 2026): four sources Heath gave, all published 13 November 2026: FBI FLASH-20261113-001 (`fbi2026artexflash`, PDF), Elastic Security Labs (`elastic2026agenticframeworks`), Amazon Threat Intelligence MadPot (`aws2026artexmadpot`) and Cisco Talos (`talos2026artexandbeyond`). Logged as candidates C218 to C221 (`ingested`). 26 findings, 131 quotes matched word for word. Adversarial check, same method: 8 upheld, 18 qualified, 0 refuted. Totals now 40 sources and 250 findings. Summary of what they add: `notes/synthesis-brief.md`, "What the 13 November reporting adds" (builder card `AS-9`)
- [x] Censys queries run in the browser on 16 November 2026: results in the Censys dashboard artifact (https://claude.ai/artifact/CHf3UFENVbV4pso9jvdUCA) and a local copy in `data/censys-2026-11-16/` (34 queries, facets, first 100 result cards per query). Not yet a cited source
- [x] Sections 1 and 3 of draft 2 filled from the Censys run (17 November 2026): per-framework counts against vendor figures, a hosting table (top countries and networks per framework), co-location, and a check of named networks and IPs. Bottom line and limits updated to match. Same text written to the builder's "Draft 2". The run is cited as `[tia2026censysartex, §<query id>]` (a row in `sources.csv` since 27 November 2026)
- [x] Censys methods note `notes/censys-run-2026-11-16.md` (17 November 2026): how the run counted, caveats, and counts per framework, hosting, co-location and named-indicator checks. Each `##` is a `CEN-` measurement card in the builder (republished as version 5, 17 November 2026)
