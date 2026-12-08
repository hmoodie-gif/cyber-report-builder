"""Cards from the research corpus, for packs whose report has no registers of its own (power grid, Sandworm).

corpus_pack(repo, draft_files, tag_re=None) reads corpus/cti/cti_findings.csv and corpus/sources.csv and returns the
extract() result for build.py:
- a Source card per corpus source the drafts cite (id = citekey),
- a Finding card per corpus finding of those sources, and of any source whose finding or tags match tag_re
  (id = <citekey>-<finding id>; quote = the finding's top supporting quote, verbatim from the register, with its page),
- a Claim card per sentence in the drafts that carries a [citekey, p. N] citation (id = CL-NN), referring to the
  findings it rests on (same source, overlapping page) so the analyst sees each claim beside its evidence.
Read-only. Quotes are copied from the register as they are; nothing is paraphrased.
"""
import csv
import re
from datetime import date
from pathlib import Path

# a citekey is publisher + keyword, with the year optional (cisa2017notpetya, dragosfrostygoop); only keys in corpus/sources.csv count
CITE_ANY = re.compile(r"\b([a-z][a-z0-9]{3,}),\s*((?:p\.|§)\s*[\d§,\s\-–]+)")
TECH = re.compile(r"\bT\d{4}(?:\.\d{3})?\b")


def read_csv(path):
    with open(path, encoding="utf-8-sig", newline="") as fh:
        return list(csv.DictReader(fh))


def pages(loc):
    out = set()
    for a, b in re.findall(r"(\d+)\s*[-–]\s*(\d+)", loc or ""):
        out.update(range(int(a), int(b) + 1))
    out.update(int(x) for x in re.findall(r"\d+", re.sub(r"\d+\s*[-–]\s*\d+", "", loc or "")))
    return out


def clip(t, n):
    t = re.sub(r"\s+", " ", t or "").strip()
    return t if len(t) <= n else t[: n - 1].rstrip() + "…"


def sentences(md):
    text = re.sub(r"\\([\[\]_*])", r"\1", md)
    for para in re.split(r"\n\s*\n", text):
        if para.lstrip().startswith(("#", "|")):
            continue
        para = re.sub(r"\s+", " ", para).strip()
        for s in re.split(r"(?<=[.!?\]])\s+(?=[A-Z“\"(])", para):
            if "[" in s:
                yield s


def corpus_pack(repo, draft_files, tag_re=None):
    repo = Path(repo)
    sources = {r["citekey"]: r for r in read_csv(repo / "corpus/sources.csv")}
    findings = read_csv(repo / "corpus/cti/cti_findings.csv")
    drafts = [(f, Path(f).read_text(encoding="utf-8")) for f in draft_files]
    cited = {}
    claims = []
    for f, md in drafts:
        for s in sentences(md):
            hits = []
            for m in CITE_ANY.finditer(s):
                key, loc = m.group(1), m.group(2).strip().rstrip(",")
                if key in sources:
                    hits.append((key, loc))
                    cited.setdefault(key, set()).add(loc)
            if hits:
                claims.append((Path(f).name, s, hits))
    tagr = re.compile(tag_re, re.I) if tag_re else None
    keep = [r for r in findings if r["citekey"] in cited or (tagr and tagr.search(r["tags"] + " " + r["finding"]))]
    cards = []
    for key in sorted(set(cited) | {r["citekey"] for r in keep}):
        s = sources.get(key, {})
        links = [{"url": s["source_url"], "label": "Open source"}] if s.get("source_url", "").startswith("http") else []
        cards.append({"id": key, "type": "source", "title": s.get("title") or key, "sub": " · ".join(x for x in (s.get("publisher"), s.get("published")) if x and x != "not stated"),
                      "body": ("Cited in the draft at " + "; ".join(sorted(cited[key])) + ".") if key in cited else "Not cited in the draft; its findings match this report's topic.",
                      "links": links, "src": [key], "facts": [["Citekey", key], ["Markdown", s.get("source_md", "")]]})
    fid = {}
    for r in keep:
        cid = f"{r['citekey']}-{r['finding_id']}"
        fid[cid] = r
        c = {"id": cid, "type": "finding", "title": clip(r["finding"], 220), "body": r["detail"], "src": [r["citekey"]],
             "source": r["report_title"], "sub": f"{r['citekey']} · {r['evidence_status'] or 'unchecked'}",
             "facts": [["Pages", r["pages"]], ["Section", r["section"]], ["Status", r["evidence_status"]], ["Supporting", r["supporting_count"]], ["Contradicting", r["contradicting_count"]], ["Tags", r["tags"]]]}
        techs = sorted(set(TECH.findall(" ".join([r["finding"], r["detail"], r["top_supporting_quote"], r["tags"]]))))
        if techs:  # noted as written; the ATT&CK check suggests, it never drops a card
            c["facts"].append(["ATT&CK IDs mentioned", ", ".join(techs)])
        if r["top_supporting_quote"]:
            c["quote"] = r["top_supporting_quote"]
            c["loc"] = f"p. {r['top_supporting_page']}" if r["top_supporting_page"] else ""
            c["citation"] = f"[{r['citekey']}, {c['loc']}]" if c["loc"] else f"[{r['citekey']}]"
        if r["top_contradicting_quote"]:
            c["cquote"] = r["top_contradicting_quote"]
            c["cloc"] = f"p. {r['top_contradicting_page']}" if r["top_contradicting_page"] else ""
        cards.append(c)
    for i, (fname, s, hits) in enumerate(claims, 1):
        refs = []
        for key, loc in hits:
            want = pages(loc)
            near = [cid for cid, r in fid.items() if r["citekey"] == key and (not want or want & pages(r["pages"] + "," + r["top_supporting_page"]))]
            refs += near or [key]
        cards.append({"id": f"CL-{i:02d}", "type": "claim", "title": clip(re.sub(r"\s*\[[^\]]*\]", "", s), 200), "body": s,
                      "sub": f"{fname} · cites " + "; ".join(f"{k}, {l}" for k, l in hits), "refs": list(dict.fromkeys(refs)), "src": [k for k, _ in hits]})
    src_opts = sorted({x for c in cards for x in c.get("src", [])})
    tables = {"sources": {"intro": "{n} of {total} sources. Select a row for the source card.", "search": "Search sources",
                          "columns": [{"label": "Citekey"}, {"label": "Title"}, {"label": "Findings"}, {"label": "Cited in the draft at"}],
                          "rows": [{"open": k, "search": k + " " + sources.get(k, {}).get("title", ""), "cells": [k, clip(sources.get(k, {}).get("title", ""), 90), {"t": str(sum(1 for r in keep if r["citekey"] == k)), "cls": "num"}, "; ".join(sorted(cited.get(k, [])))]}
                                   for k in src_opts]}}
    return {"built": date.today().isoformat(), "cards": cards, "tables": tables, "framework": "",
            "filterOptions": {"src": [{"k": k, "label": k} for k in src_opts]}}
