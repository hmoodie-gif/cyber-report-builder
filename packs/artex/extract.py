"""ARTEX pack: turns evidence/ (a copy of the Research repo's artex/ since 2026-12-08: findings, adversarial check, evidence register, sources, candidates, synthesis brief)
into builder cards and tables. Covers ARTEX and, from batch 2, other AI attack frameworks.

extract(repo_root) -> {"built", "cards", "tables", "framework", "filterOptions"}
Read-only. Quotes come from cti/findings.csv (verified verbatim at extraction time) and are never edited.
"""
import csv
import json
import re
from datetime import date
from pathlib import Path

CHECK_NOTE = "Sonnet, medium effort, single pass"

# Framework or agent a finding is about, detected from its wording and tags (word match, case-insensitive).
FRAMEWORKS = [
    ("artex", "ARTEX", r"artex|scopeweaver"), ("cairn", "Cairn", r"cairn"), ("hermes", "Hermes Agent", r"hermes"),
    ("cyberstrikeai", "CyberStrikeAI", r"cyberstrike ?ai|cyberstrike"), ("strix", "Strix", r"strix"),
    ("pentagi", "PentAGI", r"pentagi"), ("hexstrike", "HexStrike AI", r"hexstrike"), ("villager", "Villager", r"villager"),
    ("pentestgpt", "PentestGPT", r"pentest ?gpt|halberdstrike"), ("claude-code", "Claude Code", r"claude code|claude-code"),
    ("codex", "Codex", r"codex"), ("openclaw", "OpenClaw", r"openclaw"),
]


FW_LABEL = {k: label for k, label, _ in FRAMEWORKS}

# Measurement cards from TIA's Censys run: (id, ## heading in the methods note, card title, query ids).
CENSYS_CARDS = [
    ("CEN-METHOD", "How TIA counted", "How TIA counted (Censys, 16 November 2026)", []),
    ("CEN-ARTEX", "ARTEX", "ARTEX: 1,731 exposed hosts", ["A2", "A1", "A3", "A4", "A5", "A6", "A7", "A8"]),
    ("CEN-CYBERSTRIKEAI", "CyberStrikeAI", "CyberStrikeAI: 1,072 exposed hosts", ["S1", "S2", "S3", "S4", "S5"]),
    ("CEN-PENTAGI", "PentAGI", "PentAGI: 484 exposed hosts", ["P1", "P2", "P3", "P4", "P5", "P6"]),
    ("CEN-CAIRN", "Cairn", "Cairn: 28 exposed hosts", ["C1", "C2", "C3", "C4", "C5"]),
    ("CEN-SMALL", "HexStrike AI, Strix and Villager", "HexStrike AI, Strix and Villager: few or none", ["H1", "H2", "X1", "V1"]),
    ("CEN-TOTAL", "All four countable frameworks together", "All four countable frameworks: 2,998 hosts", ["Z1", "Z2"]),
    ("CEN-HOSTING", "Where the hosts sit", "Where the hosts sit: networks and countries", ["Z1", "A2", "A6", "S1", "P1", "C1"]),
    ("CEN-COLOC", "Frameworks sharing hosts", "Frameworks sharing hosts", ["N1"]),
    ("CEN-STALE", "Named networks and IPs a month on", "Named networks and IPs a month on", []),
    ("CEN-CONTEXT", "Out of scope: Hermes Agent and AI gateways", "Out of scope: Hermes Agent and AI gateways", ["M1", "M2", "U1", "N1"]),
]


def frameworks_of(text):
    t = text.lower()
    return [k for k, _, pat in FRAMEWORKS if re.search(r"\b(?:" + pat + r")\b", t)]

LIMITS = [
    ("L-1", "The adversarial check is a single pass",
     "All {findings} findings were checked once by one agent per source (Sonnet, medium effort). {upheld} were upheld, {qualified} qualified, {refuted} refuted. A qualified verdict means the wording overreaches its source, not that the finding is wrong. Use the suggested wording, and check it against the source, before quoting."),
    ("L-2", "ATT&CK IDs are not validated",
     "Technique IDs in the registers are as printed by each source and have not been checked against ATT&CK, so the report carries none. Check an ID against the ATT&CK version you cite before it goes into a mapping or report."),
    ("L-3", "Scope is the {sources} extracted sources",
     "Six seeds, 20 from batch 1 (ARTEX), 10 from batch 2 (other AI attack frameworks, 13 November 2026) and 4 from batch 3 (FBI, Elastic, Amazon and Talos, all published 13 November 2026, extracted 16 November). {untriaged} candidates are untriaged ({trend} of them from the 12 November sweep of AI attack frameworks other than ARTEX), and Korean primary figures (FSS, police or the banks) are not yet in. Absence from this builder is not absence from the public record."),
    ("L-4", "These sources are this report's own register",
     "The {sources} sources and their findings are kept apart from any wider research corpus. A citekey here is valid for this report only."),
]


def read_csv(path):
    return list(csv.DictReader(open(path, newline="", encoding="utf-8-sig")))


def clip(s, n):
    s = re.sub(r"\s+", " ", str(s or "")).strip()
    return s if len(s) <= n else re.sub(r"\s+\S*$", "", s[:n - 1]) + "…"


def loc(page):
    page = (page or "").strip()
    return page if page.startswith(("p.", "§")) or not page else f"p. {page}"


def split(s):
    return [x.strip() for x in re.split(r"[;,]", s or "") if x.strip()]


def md_tables_to_lists(text):
    out, header = [], None
    for line in text.split("\n"):
        if line.startswith("|"):
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if all(re.fullmatch(r":?-+:?", c) for c in cells if c):
                continue
            if header is None:
                header = cells
                continue
            first, rest = cells[0], [c for c in cells[1:] if c and c != "·"]
            out.append(f"- **{first}**" + (": " + " · ".join(rest) if rest else ""))
        else:
            header = None
            out.append(line)
    return "\n".join(out)


def refs_in(text, valid):
    """Finding ids cited as [citekey F1, F2; other F3] in the synthesis brief."""
    ids = []
    for br in re.findall(r"\[([^\]]+)\]", text):
        for part in br.split(";"):
            m = re.match(r"\s*([a-z][a-z0-9]*?20\d\d[a-z0-9]*)\s+(F\d+(?:\s*,\s*F\d+)*)", part)
            if m:
                ids += [f"{m.group(1)} {f.strip()}" for f in m.group(2).split(",")]
    return [i for i in dict.fromkeys(ids) if i in valid]


def sections(md, level):
    marker = "#" * level + " "
    out = {}
    for block in re.split(r"^" + marker, md, flags=re.M)[1:]:
        h, _, text = block.partition("\n")
        out[h.strip()] = text.strip()
    return out


def extract(repo):
    A = Path(__file__).resolve().parent / "evidence"   # copied from <Research>/artex/ on 2026-12-08; this copy is what the pack reads
    findings = read_csv(A / "cti/findings.csv")
    checks = {(r["citekey"], r["finding_id"]): r for r in read_csv(A / "cti/adversarial-check.csv")}
    reports = {r["citekey"]: r for r in read_csv(A / "cti/reports.csv")}
    evidence = read_csv(A / "cti/evidence-register.csv")
    candidates = read_csv(A / "candidates.csv")
    brief = (A / "notes/synthesis-brief.md").read_text(encoding="utf-8")
    brief = brief.split("\n---\n", 2)[-1] if brief.startswith("---") else brief

    fid = lambda r: f'{r["citekey"]} {r["finding_id"]}'
    valid = {fid(r) for r in findings}
    short = lambda ck: f'{reports[ck]["publisher"].split(" (")[0]}, {reports[ck]["published"]}' if ck in reports else ck

    def source_label(ck):
        r = reports.get(ck, {})
        return f'{r.get("publisher", ck)}, {r.get("title", "")} ({r.get("published", "")})'

    # --- clusters, conflicts, assessment sections (from the synthesis brief) ---------------
    h2 = sections(brief, 2)
    clusters = {}
    for h, text in sections(h2["Working clusters"], 3).items():
        key = h[0] if re.match(r"[A-E]\. ", h) else "U"
        clusters[key] = (h, text)
    cluster_refs = {k: refs_in(t, valid) for k, (h, t) in clusters.items()}
    finding_clusters = {}
    for k, ids in cluster_refs.items():
        for i in ids:
            finding_clusters.setdefault(i, []).append(f"CL-{k}")

    cards = []
    for k, (h, text) in clusters.items():
        title = re.sub(r"^[A-E]\. ", "", h)
        refs = cluster_refs[k]
        cards.append({
            "id": f"CL-{k}", "type": "cluster", "title": title if k != "U" else "Unclustered activity",
            "sub": f"{len(refs)} findings cited", "body": md_tables_to_lists(text), "bodyFormat": "md",
            "snip": "", "itemSnip": f"{len(refs)} findings cited", "refs": refs,
            "chips": [{"title": "Findings cited", "ids": refs}], "drawer": ["body", "chips"],
        })

    # framework profiles (batch 2): one card per ### under "Beyond ARTEX"
    for h, text in sections(h2.get("Beyond ARTEX: how the other frameworks work", ""), 3).items():
        refs = refs_in(text, valid)
        cards.append({
            "id": "FW-" + re.sub(r"[^A-Z0-9]", "", h.split()[0].upper()), "type": "framework", "title": h,
            "sub": f"{len(refs)} findings cited", "body": md_tables_to_lists(text), "bodyFormat": "md",
            "snip": "", "itemSnip": f"{len(refs)} findings cited", "refs": refs,
            "chips": [{"title": "Findings cited", "ids": refs}], "drawer": ["body", "chips"],
        })

    ctext = h2["Conflicts to resolve before drafting"]
    for n, item in enumerate(re.findall(r"^\d+\. (.*(?:\n(?!\d+\. ).*)*)", ctext, flags=re.M), 1):
        item = item.strip()
        m = re.match(r"\*\*(.+?)\*\*\s*(.*)", item, re.S)
        title, body = (m.group(1).rstrip("."), m.group(2)) if m else (clip(item, 80), item)
        refs = refs_in(item, valid)
        cards.append({
            "id": f"CF-{n}", "type": "conflict", "title": title, "sub": f"{len(refs)} findings cited" if refs else "",
            "body": body.strip(), "snip": "", "refs": refs,
            "chips": [{"title": "Findings cited", "ids": refs}], "drawer": ["body", "chips"],
        })

    for aid, head, title in [
        ("AS-1", "Bottom line", "Bottom line: a shared tool, not an actor"),
        ("AS-2", "Why tool presence can't cluster activity", "Why tool presence can't cluster activity"),
        ("AS-3", "How autonomous is it really?", "How autonomous is it really?"),
        ("AS-4", "Suggested shape for report 1", "Suggested shape for report 1"),
        ("AS-5", "Not done yet", "Not done yet"),
        ("AS-6", "Outcomes: easy to launch, not easy to win", "Outcomes: easy to launch, not easy to win"),
        ("AS-7", "What defenders have that works", "What defenders have that works"),
        ("AS-8", "Testing the Cobalt Strike comparison", "Testing the Cobalt Strike comparison"),
        ("AS-9", "What the 13 November reporting adds", "What the 13 November reporting adds (FBI, Elastic, Amazon, Talos)"),
    ]:
        if head not in h2:
            continue
        text = h2[head]
        refs = refs_in(text, valid)
        cards.append({"id": aid, "type": "analysis", "title": title, "body": md_tables_to_lists(text), "bodyFormat": "md",
                      "snip": "", "itemSnip": "", "refs": refs, "chips": [{"title": "Findings cited", "ids": refs}],
                      "drawer": ["body", "chips"]})
    # --- TIA Censys run (16 Nov 2026): measurement cards, one per ## of the methods note --------
    # Not a corpus source. Body from notes/censys-run-2026-11-16.md; query text and counts from queries.json.
    cnote = A / "notes/censys-run-2026-11-16.md"
    cq = A / "data/censys-2026-11-16/queries.json"
    if cnote.exists() and cq.exists():
        ctext = cnote.read_text(encoding="utf-8")
        ctext = ctext.split("\n---\n", 2)[-1] if ctext.startswith("---") else ctext
        # The run is not a source card, so its citekey would show as an unlinked id: cite it the way the card's "Cite as" line does.
        ctext = re.sub(r"\[tia2026censysartex, §([^\]]+)\]", r"[TIA Censys, 16 November 2026, \1]", ctext)
        csec = sections(ctext, 2)
        queries = {q["qid"]: q for q in json.loads(cq.read_text(encoding="utf-8"))}
        for mid, head, title, qids in CENSYS_CARDS:
            if head not in csec:
                continue
            text = csec[head]
            refs = refs_in(text, valid)
            qs = [queries[q] for q in qids if q in queries]
            facts = [["Run", "TIA Censys Platform search, 16 November 2026"], ["Cite as", f"[TIA Censys, 16 November 2026, {', '.join(qids)}]" if qids else "[TIA Censys, 16 November 2026]"]]
            for q in qs:
                n = "invalid query" if q["status"] == "invalid" else f'{q["total"]:,}'
                facts.append([f'{q["qid"]} · {q["variant"]}', f'{n} · {q["query"]}' + (f' · {q["note"]}' if q["note"] else "")])
            lead = qs[0] if qs else None
            cards.append({"id": mid, "type": "measurement", "title": title,
                          "sub": (f'{lead["qid"]}: {lead["total"]:,} results' if lead else "TIA Censys, 16 November 2026"),
                          "body": md_tables_to_lists(text), "bodyFormat": "md", "snip": "", "itemSnip": "",
                          "facts": facts, "refs": refs, "chips": [{"title": "Findings cited", "ids": refs}],
                          "drawer": ["body", "facts", "chips"]})

    counts = {"untriaged": sum(1 for r in candidates if not r["triage_decision"]),
              "trend": sum(1 for r in candidates if r["relevance"] == "trend" and not r["triage_decision"]),
              "sources": len(reports), "findings": len(findings),
              "upheld": sum(1 for c in checks.values() if c["verdict"] == "upheld"),
              "qualified": sum(1 for c in checks.values() if c["verdict"] == "qualified"),
              "refuted": sum(1 for c in checks.values() if c["verdict"] == "refuted") or "none"}
    for lid, title, text in LIMITS:
        cards.append({"id": lid, "type": "limit", "title": title.format(**counts), "body": text.format(**counts),
                      "drawer": ["body"]})

    # --- findings ----------------------------------------------------------------------
    # Every quote the evidence register holds for a finding, as the card's `cites` (DATA-MODEL.md, "Which sources a card cites"):
    # the headline quote stays the top supporting one; the register adds the rest. A "not mentioned" row has no quote or location, so it is left out.
    cites_of = {}
    for r in evidence:
        l = loc(r["pdf_page"] or r["location"])
        if not r["quote"].strip() or not l.startswith(("p.", "§")) or r["evidence_type"].startswith("Contradicting: not"):
            continue
        cites_of.setdefault(fid(r), []).append({"key": r["citekey"], "loc": l, "quote": r["quote"],
                                                "role": "contradicts" if r["evidence_type"].startswith("Contradicting") else "supports",
                                                "eid": r["evidence_id"]})
    by_source = {}
    for r in findings:
        ck = r["citekey"]
        c = checks[(ck, r["finding_id"])]
        by_source.setdefault(ck, []).append(r)
        qloc = loc(r["top_supporting_page"])
        cite = f"[{ck}, {qloc}]" if qloc else f"[{ck}]"
        cq = r["top_contradicting_quote"]
        cq = "" if cq.strip().lower().startswith("not mentioned") else cq
        cloc = loc(r["top_contradicting_page"])
        verdict = c["verdict"]
        conflicts_with = [x for x in split_semi(c["conflicting_findings"]) if x in valid]
        clusters_of = finding_clusters.get(fid(r), [])
        fws = frameworks_of(" ".join([r["finding"], r["detail"], r["tags"]]))
        facts = [["Check result", verdict + (f" ({c['failure_mode']})" if c["failure_mode"] != "none" else "")],
                 ["Evidence status", r["evidence_status"]]]
        if c["reason"]:
            facts.append(["Check reason", c["reason"]])
        if c["suggested_wording"]:
            facts.append(["Suggested wording", c["suggested_wording"]])
        facts += [["Report confidence", r["report_confidence"]], ["Section", r["section"]],
                  ["Tags", r["tags"]],
                  ["Frameworks", ", ".join(FW_LABEL[k] for k in fws) or "None named"], ["Clusters", ", ".join(x.replace("CL-", "") for x in clusters_of) or "None"],
                  ["Checked", f'{c["checked_by"]}, {c["checked"]}']]
        if r["source_url"]:
            facts.append(["Source", source_label(ck), r["source_url"]])
        card = {
            "id": fid(r), "type": "finding", "title": r["finding"], "cardTitle": clip(r["finding"], 160),
            "sub": f"{verdict}" + (f" · {c['failure_mode']}" if c["failure_mode"] != "none" else "") + f" · {r['evidence_status']}",
            "body": r["detail"], "snip": ("Checked wording: " + clip(c["suggested_wording"], 150)) if c["suggested_wording"] else short(ck),
            "quote": r["top_supporting_quote"], "loc": qloc, "source": source_label(ck), "citation": cite,
            "quoteFooter": f"{source_label(ck)} · {cite}", "quoteLabel": "Supporting quote",
            "cquote": cq, "cloc": cloc, "cquoteFooter": f"[{ck}, {cloc}]" if cloc else "",
            "facts": facts,
            "detailFacts": [["Check result", verdict]] + ([["Suggested wording", c["suggested_wording"]]] if c["suggested_wording"] else []),
            "chips": [{"title": "Source", "ids": [ck]}, {"title": "Clusters", "ids": clusters_of},
                      {"title": "Conflicting findings (from the check)", "ids": conflicts_with}],
            "refs": [ck] + conflicts_with,
            "drawer": ["body", "quote", "cquote", "facts", "chips"],
            "verdict": verdict, "status": r["evidence_status"], "src": ck, "clusters": clusters_of or ["none"], "fw": fws or ["none"],
            "tags": split_semi(r["tags"]), "search": " ".join([c["reason"], c["suggested_wording"]]),
            "meta": {"failure_mode": c["failure_mode"]},
        }
        card["itemSnip"] = f"“{clip(r['top_supporting_quote'], 180)}” {cite}" if r["top_supporting_quote"] else ""
        if cites_of.get(fid(r)):
            card["cites"] = cites_of[fid(r)]
        cards.append(card)

    # --- sources -----------------------------------------------------------------------
    for ck, r in reports.items():
        fs = by_source.get(ck, [])
        vc = {v: sum(1 for f in fs if checks[(ck, f["finding_id"])]["verdict"] == v) for v in ("upheld", "qualified")}
        facts = [["Publisher", r["publisher"]], ["Published", r["published"]], ["Type", r["report_type"]],
                 ["Period covered", r["period_covered"]], ["Threat actors", r["threat_actors"]],
                 ["Tools", clip(r["malware_tools"], 400)], ["Sectors", r["sectors"]], ["Regions", r["regions"]],
                 ["Findings", f'{len(fs)} ({vc["upheld"]} upheld, {vc["qualified"]} qualified)'],
                 ["Quotes verified", r["quotes_verified"]], ["Capture", f'{r["source_kind"]}, clipped {r["clipped"]}' if r["clipped"] else r["source_kind"]]]
        if r["analyst_notes"]:
            facts.append(["Analyst note", r["analyst_notes"]])
        if r["source_url"]:
            facts.append(["URL", r["source_url"], r["source_url"]])
        cards.append({
            "id": ck, "type": "source", "title": r["title"], "sub": f'{r["publisher"]} · {r["published"]} · {r["report_type"]}',
            "body": r["summary"], "quote": "", "snip": r["one_line_takeaway"], "itemSnip": r["one_line_takeaway"],
            "facts": facts, "chips": [{"title": "Findings", "ids": [fid(f) for f in fs]}],
            "refs": [fid(f) for f in fs], "src": ck, "drawer": ["body", "facts", "chips"],
            "meta": {"sectors": r["sectors"], "regions": r["regions"]},
        })

    ids = {c["id"] for c in cards}
    for c in cards:
        c["chips"] = [g for g in c.get("chips", []) if g["ids"]]

    # --- tables ------------------------------------------------------------------------
    pill = {"upheld": "ok", "qualified": "mid", "refuted": "no"}
    fcards = [c for c in cards if c["type"] == "finding"]
    verdict_opts = [{"k": k, "label": k} for k in ("upheld", "qualified", "refuted")]
    cluster_opts = [{"k": f"CL-{k}", "label": clip(clusters[k][0], 48)} for k in clusters] + [{"k": "none", "label": "Not in a cluster"}]
    src_opts = [{"k": ck, "label": clip(short(ck), 48)} for ck in reports]
    status_opts = [{"k": s, "label": s} for s in ("Supported", "Partially supported", "Asserted only")]
    fw_seen = {k for c in fcards for k in c["fw"]}
    fw_opts = [{"k": k, "label": label} for k, label, _ in FRAMEWORKS if k in fw_seen] + [{"k": "none", "label": "No framework named"}]
    t_find = {
        "intro": "{n} of {total} findings, with the adversarial check result beside each. Select a row for the quote and the suggested wording.",
        "search": "Search findings, reasons and suggested wording",
        "filters": [{"id": "verdict", "label": "All check results", "options": verdict_opts},
                    {"id": "fw", "label": "All frameworks", "options": fw_opts},
                    {"id": "cluster", "label": "All clusters", "options": cluster_opts},
                    {"id": "src", "label": "All sources", "options": src_opts}],
        "columns": [{"label": h} for h in ["Finding", "Source", "Check", "Failure mode", "Evidence status", "Frameworks", "Clusters"]],
        "rows": [{"open": c["id"], "tags": {"verdict": [c["verdict"]], "cluster": c["clusters"], "src": [c["src"]], "fw": c["fw"]},
                  "search": " ".join([c["id"], c["title"], c["search"], c["quote"]]),
                  "cells": [{"t": clip(c["title"], 150), "sub": c["id"]}, short(c["src"]),
                            {"t": c["verdict"], "pill": pill[c["verdict"]]},
                            c["meta"]["failure_mode"] if c["meta"]["failure_mode"] != "none" else {"t": "none", "faint": True},
                            c["status"], ", ".join(FW_LABEL[k] for k in c["fw"] if k != "none") or {"t": "none", "faint": True},
                            {"t": " ".join(x.replace("CL-", "") for x in c["clusters"] if x != "none"), "cls": "num"}]}
                 for c in fcards],
    }
    t_ev = {
        "intro": "{n} of {total} quotes in the evidence register. Quotes are word for word with their location. Select a row for the finding.",
        "search": "Search quotes and findings",
        "filters": [{"id": "src", "label": "All sources", "options": src_opts},
                    {"id": "etype", "label": "Supporting and contradicting",
                     "options": [{"k": "Supporting", "label": "Supporting"}, {"k": "Contradicting", "label": "Contradicting"}]}],
        "columns": [{"label": h} for h in ["Evidence", "Type", "Quote", "Why it matters"]],
        "rows": [{"open": f'{r["citekey"]} {r["finding_id"]}', "tags": {"src": [r["citekey"]], "etype": [r["evidence_type"].split(":")[0]]},
                  "search": " ".join([r["evidence_id"], r["finding"], r["quote"], r["why_it_matters"]]),
                  "cells": [{"t": r["evidence_id"], "cls": "num"}, r["evidence_type"],
                            ({"t": "“" + r["quote"] + "”", "sub": f'[{r["citekey"]}, {loc(r["pdf_page"] or r["location"])}]', "q": True}
                             if r["quote"] and not r["evidence_type"].startswith("Contradicting: not") else {"t": "No quote", "faint": True, "q": True}),
                            clip(r["why_it_matters"], 200)]}
                 for r in evidence if f'{r["citekey"]} {r["finding_id"]}' in valid],
    }
    t_src = {
        "intro": "{n} of {total} extracted sources.",
        "search": "Search sources",
        "columns": [{"label": h} for h in ["Source", "Publisher", "Published", "Type", "Findings", "Upheld", "Qualified"]],
        "rows": [{"open": ck, "search": " ".join([r["title"], r["summary"], r["threat_actors"], r["malware_tools"]]),
                  "cells": [{"t": r["title"], "sub": ck, "strong": True}, r["publisher"], {"t": r["published"], "cls": "num"}, r["report_type"],
                            {"t": str(len(by_source.get(ck, []))), "cls": "num"},
                            {"t": str(sum(1 for f in by_source.get(ck, []) if checks[(ck, f["finding_id"])]["verdict"] == "upheld")), "cls": "num"},
                            {"t": str(sum(1 for f in by_source.get(ck, []) if checks[(ck, f["finding_id"])]["verdict"] == "qualified")), "cls": "num"}]}
                 for ck, r in reports.items()],
    }
    prio = {"high": "ok", "medium": "mid", "low": "no"}
    triage = lambda r: r["triage_decision"] or "untriaged"
    t_cand = {
        "intro": "{n} of {total} related reports found in the sweep. Not extracted: the analyst decides which to add.",
        "search": "Search candidates",
        "filters": [{"id": "priority", "label": "All priorities", "options": [{"k": k, "label": k} for k in ("high", "medium", "low")]},
                    {"id": "triage", "label": "All triage states", "options": [{"k": k, "label": k} for k in ("ingest-next", "ingested", "duplicate", "deferred", "untriaged")]},
                    {"id": "relevance", "label": "All sweeps", "options": [{"k": "artex", "label": "ARTEX sweep (6 Nov)"}, {"k": "trend", "label": "Other frameworks (12 Nov)"}]}],
        "columns": [{"label": h} for h in ["ID", "Title", "Publisher", "Published", "Priority", "Triage", "Frameworks", "What it adds"]],
        "rows": [{"tags": {"priority": [r["priority"]], "triage": [triage(r)], "relevance": ["trend" if r["relevance"] == "trend" else "artex"]},
                  "search": " ".join([r["title"], r["what_it_adds"], r["publisher"], r["triage_notes"], r.get("frameworks") or ""]),
                  "cells": [{"t": r["cand_id"], "cls": "num"}, {"t": clip(r["title"], 120), "link": r["url"]}, r["publisher"],
                            {"t": r["published"], "cls": "num"}, {"t": r["priority"], "pill": prio.get(r["priority"], "no")},
                            triage(r), clip(r.get("frameworks") or "", 80) or {"t": "not recorded", "faint": True},
                            clip(r["what_it_adds"], 220)]}
                 for r in candidates],
    }
    return {
        "built": date.today().isoformat(), "cards": cards, "sources": source_register(A, reports),
        "tables": {"findings": t_find, "evidence": t_ev, "sources": t_src, "candidates": t_cand},
        "framework": "",
        "filterOptions": {"verdict": verdict_opts, "fw": fw_opts, "cluster": cluster_opts, "src": src_opts, "status": status_opts},
    }


def source_register(A, reports):
    """The report's Sources register (#44, DATA-MODEL.md "Sources"): one record per row of sources.csv, with the source's own text from
    sources/<citekey>.md, the part after the BEGIN SOURCE TEXT line (the agent brief above it is TIA's reading, not the source's words)."""
    out = []
    for r in read_csv(A / "sources.csv"):
        ck, rep = r["citekey"], reports.get(r["citekey"], {})
        kind = "pdf" if r["source_pdf"] else "web" if r["source_url"] else "manual"
        rec = {"key": ck, "title": r["title"], "publisher": r["publisher"], "date": r["published"], "url": r["source_url"],
               "accessed": rep.get("clipped", ""), "licence": "", "kind": kind}
        f = A / "sources" / f"{ck}.md"
        if f.exists():
            parts = re.split(r"^<!-- BEGIN SOURCE TEXT -->[ \t]*\n", f.read_text(encoding="utf-8"), maxsplit=1, flags=re.M)
            if len(parts) == 2:
                rec["text"] = parts[1].strip("\n") + "\n"
        out.append(rec)
    return out


def split_semi(s):
    return [x.strip() for x in (s or "").split(";") if x.strip()]
