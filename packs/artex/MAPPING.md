# ARTEX pack: mapping

Reads `evidence/` (read-only): the AI Attack Framework report's own register of 40 sources, their findings and quotes. The example the plugin ships (`example/store/`) holds the report's plan and its one public draft, Draft 5.

| Source file | Becomes | Count |
|---|---|---|
| `cti/findings.csv` | Finding cards, id `citekey Fn`. Original wording is the title, `detail` is the body, the top supporting quote carries `[citekey, §N]`. Each finding is tagged with the frameworks its wording or tags name (filter and column) | 250 |
| `cti/adversarial-check.csv` | Verdict, failure mode, reason and suggested wording on each finding (facts and `detailFacts`); conflicting findings as chips | 250 |
| `cti/reports.csv` | Source cards, id = citekey | 40 |
| `notes/synthesis-brief.md` | Cluster cards `CL-A` to `CL-E`, `CL-U`; conflict cards `CF-1` to `CF-6`; assessment cards `AS-1` to `AS-5` (bottom line, why tool presence can't cluster, autonomy, suggested shape, not done yet). Finding ids cited in brackets become the cards' references and the findings' cluster filter. Added 13 November 2026: framework profile cards `FW-CAIRN`, `FW-HERMES`, `FW-CYBERSTRIKEAI`, `FW-STRIX`, `FW-VILLAGER`, `FW-PENTAGI`, `FW-MIXED` (one per `###` under "Beyond ARTEX") and assessment cards `AS-6` (outcomes), `AS-7` (defenders), `AS-8` (Cobalt Strike comparison). Added 16 November 2026: `AS-9` (what the 13 November reporting adds: FBI, Elastic, Amazon, Talos) | 28 |
| `notes/censys-run-2026-11-16.md` + `data/censys-2026-11-16/queries.json` | Censys measurement cards `CEN-METHOD`, `CEN-ARTEX`, `CEN-CYBERSTRIKEAI`, `CEN-PENTAGI`, `CEN-CAIRN`, `CEN-SMALL`, `CEN-TOTAL`, `CEN-HOSTING`, `CEN-COLOC`, `CEN-STALE`, `CEN-CONTEXT` (added 17 November 2026). Body from each `##` of the methods note; facts list each query id with its variant, count, query text and note. TIA's own measurement, not a corpus source. The ~2,700 IP-level result cards in `cards.json` are not mapped | 11 |
| `cti/evidence-register.csv` | Evidence register table only (every quote, opens its finding) | 1,022 rows |
| `candidates.csv` | Candidates table only (not extracted, so no cards). Filter by sweep; the Frameworks column is filled for the 12 November sweep (C123 onwards) | 221 rows |
| `README.md` status notes | Limit cards `L-1` to `L-4` | 4 |
