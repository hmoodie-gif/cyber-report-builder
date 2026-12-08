# Report builder: one engine, one pack per report

Decided 2026-10-28 (Heath, Claude). Single user. Drafts stay in the artifact store for now; a local, git-tracked save mode comes later.

> **Superseded in part (2026-11-25/27):** drafts now live in each research item's `builder/store/` (the desktop app, `PLAN-desktop-and-workspaces.md`), the tool is its own repo, and builders are not published by default. The engine/pack split below still holds.

## Goal

Load a new report's evidence into the same drag-and-drop builder without copying and editing a template. The Manufacturing builder (newest) becomes the engine; the older OT attack modules builder becomes the second pack and gains drafts, framework panel, report output, collapse and details for free.

## Shape

```
tools/report-builder/
  engine/template.html     no report-specific words; reads DATA (cards, tables, framework, pack)
  build.py                 python3 -I build.py <pack> [fonts dir]  -> packs/<pack>/dist/report-builder.html
  validate_pack.py         schema check of a pack's data (also run by build.py)
  packs/<pack>/pack.json   manifest: names, card types and colours, filters, tabs, storage key, id pattern
  packs/<pack>/extract.py  reads the report's own files, returns cards + tables (+ framework markdown)
  tests/                   headless-Chrome smoke test, run against both packs
```

A pack never reads another pack's files. Each pack keeps its own browser keys and its own published artifact.

## Card contract (what an extractor must produce)

Required: `id` (unique), `type` (in manifest), `title`. Optional: `body`, `bodyFormat` ("text" or "md"), `quote`, `source`, `loc`, `citation` (appended after the quote in report output when the manifest asks for it), `cquote`/`cloc` (qualifying quote), `quotes` [{text, src}], `links` [{url, label}], `facts` [[label, value]] (drawer), `detailFacts` [[label, value]] (the extra lines "Add to report" puts in the report; none by default), `sub` (one-line card subtitle), `snip` (card snippet), `refs` (ids it cites), `refsTitle`, plus filter fields named in the manifest (`theme`, `mods`, ...).

Cards arrive as ready-to-show view models. Presentation choices live in the extractor (Python), not the engine.

## Steps

1. **Baseline.** Headless-Chrome smoke test against the current Manufacturing page; save its output so the refactor can be compared with it.
2. **Engine.** Copy the Manufacturing template and replace every Manufacturing-specific piece with the manifest or card fields: titles, types and colours, filters, subtitle/snippet, drawer, reference tabs (generic table view), id pattern, storage keys, export name, quote citation.
3. **Manufacturing pack.** Move its build script into `extract.py` + `pack.json`. Rebuild and compare with the baseline. It must read and behave the same.
4. **OT modules pack.** Port its build script the same way (modules and stages as filters; modules, incidents and findings tabs as tables). Check card counts and ids against the old builder (281 cards).
5. **Validate and document.** `validate_pack.py` (unique ids, known types, refs that resolve, filter values present), `PACK-SPEC.md`, generic `DATA-MODEL.md`, README. Old per-folder builders replaced by a pointer.
6. **Later (not now):** a skill that maps a new folder's files to the card contract; local git-tracked drafts; cross-pack citing (decided: keep packs separate).

## Out of scope

Merging packs, a shared card library, multi-user editing.

## Risks

- The refactor could change Manufacturing behaviour: the smoke test guards this.
- Existing drafts must survive: Manufacturing keeps its `mfg-report-builder-*` browser keys and `drafts/<id>` store layout; OT's old single draft is already `drafts/main`.
- The OT artifact will gain the draft switcher and use the Manufacturing store layout; no migration needed.
