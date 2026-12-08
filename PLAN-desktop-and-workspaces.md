# Report builder: desktop app, workspaces and a writing-first layout

Asked for 2026-11-25 (Heath, voice note). Plan by Claude; **built 25–27 November 2026** (decisions and status at the end). The rules from the earlier plans still hold: one engine, no report-specific words in it, never commit `dist/`, every Claude feature hides when its capability is missing, rebuild and test every pack after an engine change (`check_all.py`), nothing published without Heath's yes.

Out of scope here (own threads, listed only as dependencies): the GraphRAG CTI readiness check and the ATT&CK MCP setup.

## The goal, restated

The builder exists to help an analyst **read, understand and write** CTI reporting. Every change below is judged against that. The voice note asks for:

1. A Windows desktop app.
2. All builders and corpuses inside it: a top bar with **Home**, each research item its own workspace with its own data, easy to move between.
3. No horizontal scroll: long element names in the OT builder spill out of their boxes in the library and the Elements tab.
4. A clearer writing model: sections made of elements still, but obvious where you write, how element data is used, and what goes into the report. Today one "Your point" ends up holding a whole section.
5. A framework review: the broken drop-down at the top, and missing / partly covered items shown in their own places, not in one block at the top.
6. One panel on the left (Library, Elements, Framework, Claude), wider, and expandable so it pushes the report to the right. No right-hand panel.
7. A review of element types and a design language that standardises across reports but still allows OT's custom elements.
8. After the desktop build, every working draft has its own workspace with its correct drafts loaded.

## What is there today (checked 25 Nov)

- **Engine:** `engine/template.html`, 4,043 lines, one self-contained page. Three-column grid: Library left (`.build`, 300–400 px), board middle, side panel right (`renderFwPanel`: Elements, Framework, Claude, plus card Details). A full-page **Framework** tab also exists (Read, Edit, Coverage, Review).
- **One seam to the host.** Every host feature goes through `window.claude.use(name)` in `initStore()`: `db` (`doc` only), `sample` (`.json`, streaming), `mcp` (`callTool`, `listTools`), `downloads.save`, `assets.upload`, `dictation`, `user.can`. With no `window.claude` the page already runs on `localStorage` alone. This is what makes a desktop host cheap: we supply our own `window.claude`, and the engine does not change for it.
- **Packs:** `ot-modules` (10 types: module, pre-positioning, incident, finding, quoted behaviour, asset, detection, outside, analysis, limit; 5 table tabs), `manufacturing` (7 types: finding, incident, access, mechanism, guidance, outcome, limit; old look, not the Console design), `base` (runtime, 7 starter types). `artex` and `fridge-attacks` parked in `archive/`.
- **Blockers already known**: `ot-modules` will not build: corpus rows and `corpus/reports/dragos2026frontieraixot.md` did not come across from the laptop. The licensed fonts are missing (fallback fonts only). Old drafts live in the old account's artifact databases and do not move.
- **Working drafts** and what each has:

| Item | Builder today | Drafts on disk |
|---|---|---|
| `2026-10-ot-attack-modules` | `ot-modules` pack (blocked) | `drafts/` part-1..3, about-this-series; `drafts/r1`, `drafts/r2` (part-1-r2, about-this-series-r2) |
| `2026-10-manufacturing-threat-report` | `manufacturing` pack | `drafts/sections-1-3-first-pass.md` |
| `2026-11-artex-grouping-assessment` | `archive/artex` (reads `artex/`) | `draft-1.md`..`draft-4.md`, `closing-redraft.md` |
| `2026-10-power-grid-four-gaps` | none | `report.md`, `report-short.md` |
| `2026-10-sandworm-consequence-modelling` | none | `brief.md` |
| `2026-11-graphrag-cti` | none (has its own `playground.html`) | `research-notes.md` |

### Likely causes, to confirm in the build

- **Horizontal scroll.** Chips and ids are `white-space:nowrap` (`.chip`, `.sup-tag`, `.sec-count`), and `.card-top` is a flex row with no wrap and no `min-width:0` on its children. OT ids such as `dragos2026yearinreview-B012`, in 10 px uppercase with letter spacing, are wider than a 300 px library card, and `.lib-list` is `overflow:auto`, so it scrolls sideways. The Elements tab has the same chip row.
- **The broken drop-down.** At the top of the Framework side panel there are two: the folding **Coverage** box (`details.cov-mini`, open state kept in `ui.covOpen` by a `toggle` listener) and the **jump list** (`#fwJumpSel`). The code for both looks consistent (heading ids and jump ids both come from `slug()`), so this needs reproducing first. Two suspects: a full `render()` rebuilds the panel while the `<details>` is toggling, or the jump list's `change` handler scrolls `#fwBody` before the re-render resets its scroll (`ui.scroll`). Either way phase 2 removes both from the top of the panel.

## Design

### A. The desktop app

**Shape: a shell that hosts the existing pages.** The shell is a small app with a top bar and a Home screen. Each workspace is the built builder page (`dist/report-builder.html`) loaded in its own isolated view. The engine stays one file that runs in two hosts: claude.ai artifacts (as now) and the desktop.

```
┌ Top bar ─────────────────────────────────────────────────────────────┐
│ ⌂ Home │ OT attack modules × │ Manufacturing × │ ARTEX ×   …  ⚙       │
├──────────────────────────────────────────────────────────────────────┤
│  the workspace's builder page (own store, own browser storage)       │
└──────────────────────────────────────────────────────────────────────┘
```

- **Home:** one card per workspace (title, research id, Jira key, card count, drafts, last edited, build status: built / stale / blocked), with Open, Rebuild and Open folder. A workspace opens as a tab in the top bar; Home is always first.
- **Isolation, so nothing on the data side breaks:** each workspace has its own store folder and its own browser-storage partition (`persist:ws-<id>`). Packs keep their own storage prefixes as now. Nothing is shared between workspaces except the shell's own settings.
- **The local `window.claude`** (a preload script, injected only in the desktop):

| Capability | Desktop version |
|---|---|
| `db` | JSON documents on disk, one file per document path (`meta/drafts.json`, `drafts/<id>.json`, `meta/framework.json`, `canvases/<id>.json`), same 256 KiB limit and `doc` API, file watching for live updates, atomic writes (write temp, rename) |
| `sample` | Claude through Heath's Claude Code login (Agent SDK in the shell's main process), so no separate API key. Same `sample.json` contract the engine uses |
| `mcp` | the repo's own `attack` server started over stdio from `attack/.venv` (depends on the ATT&CK MCP thread) |
| `downloads` | Save dialog; default folder is the workspace's report folder `exports/` |
| `assets` | images saved in the workspace store's `assets/` |
| `dictation` | not provided: Windows voice typing (Win + H) types into any box already. The engine hides its own button |
| `user` | always can write |

- **Builds from the app:** Rebuild runs `python -I build.py <pack> <fonts>` and reloads the view. A workspace whose folder changed since its last build shows "stale".
- **Packaging:** a Windows installer (per-user, no admin), start-menu entry. Unsigned at first (SmartScreen warns once). The repo path is a setting, so the app reads the live working copy, never a copy of it.
- **Artifacts stay.** Publishing a builder to claude.ai still works and becomes the way to share a read copy. The desktop is the place drafts are written.

### B. One left panel, expandable

- The right panel goes. One left panel holds four tabs: **Library · Elements · Framework · Claude**. Card Details open inside the tab you are in (a back arrow returns), as Elements does now.
- Three widths, remembered per viewer: **rail** (40 px), **normal** (about 440 px, wider than today's 300–400), **expanded** (about 60% of the window; the report column keeps at least 520 px and narrows). A drag handle between the panel and the report sets any width in between; double-click resets it.
- The report column is centred with a reading width, so when the panel expands the report moves right and gets narrower, as asked.
- The full-page Framework tab is folded into the panel's Framework tab (see decision 6): Read, Edit, Coverage and Review become views inside it, and Expanded gives them the room the full page gave.
- Canvas view: the panel works the same; Full screen still hides it.

### C. No horizontal scroll: element anatomy

One layout rule for every card and element, in the library, the Elements tab, the board and the canvas:

```
[TYPE CHIP] [id, copy]            [tools]     ← wraps to two lines if needed; never pushes width
Title, up to 3 lines, then … (full title on hover and in Details)
sub-line / snippet, 2 lines
```

- Every flex child gets `min-width:0`; the chip row may wrap; ids break anywhere (`overflow-wrap:anywhere`) and are ellipsised in the middle when very long (`dragos2026…-B012`), with the full id in the tooltip and copy.
- `.lib-list` and the Elements list become `overflow-x:hidden` as a backstop, never the fix.
- Smoke test check: at 1366 and 1920 widths, and in each panel width, no element in the library, Elements tab or board has `scrollWidth > clientWidth`. This runs on every pack, so it guards OT's long ids for good.

### D. Writing: where you write and what goes in the report

The problem: "Your point" is one free-floating box type, so it grows into the whole section's prose and the elements around it stop meaning anything.

**Recommended model: a section is a writing area fed by an evidence tray.**

```
┌ 2. Why production stops ─────────────── Framework: Met ▾ ──┐
│ Claim  One line: what this section argues                   │
│ ─ Write ─────────────────────────────────────────────────── │
│ ¶ Paragraph 1 …                        uses: [M03] [INC-07] │
│ ¶ Paragraph 2 … "quoted text" [dragos…-B012]   uses: [B012] │
│ + paragraph                                                 │
│ ─ Evidence (6) ───────────────────────────────── fold ▾ ─── │
│ [M03 Module] [INC-07 Incident] [B012 Quote] [A-02 …] …      │
└─────────────────────────────────────────────────────────────┘
```

- **Claim:** one line per section, the point it makes (linked to the framework entry's Claim step).
- **Write:** paragraph blocks. This is the only place report prose lives, and it looks like paper (the evidence looks like cards), so it is obvious where to type. Each paragraph shows a **uses** strip: the elements it draws on.
- **Evidence tray:** the section's elements, visible, clickable, draggable, reorderable, on the board and in the canvas frame as now. Elements are for reading and understanding; they are not report text by themselves.
- **How element data gets into the text:** drag an element onto a paragraph (or press its "Use in paragraph" button) to link it. Linking offers: cite the id, insert the quote (verbatim, with its citation, locked from editing), or insert the details. Removing a link never deletes text; deleting a cited element warns which paragraphs use it.
- **What is in the report:** section title, claim (optional), paragraphs in order, quotes inserted into them, images placed between paragraphs. Nothing else. The tray never exports. The "Add to report" per card goes away, replaced by "insert into a paragraph".
- **Notes to self** (today's working-note use of "Your point", and the Visual element) become a **Note** element in the tray: private, never exported.
- **Claude features follow the same split:** writing craft works on a paragraph or the whole Write area; the coach reads the tray and the paragraphs and suggests what evidence a paragraph is missing.
- **Old drafts:** on load, each "Your point" becomes a paragraph, a card element's report `text` becomes a paragraph linked to that card, cards marked "Add to report" become a paragraph with their details, and every card stays in the tray. Old shape is still read; new shape is written. `DATA-MODEL.md` changes; the artifact copies get the same migration.

Alternatives considered: (b) **two columns** inside each section, evidence left and prose right: clearest link between the two, but too cramped once the left panel is expanded. (c) **keep interleaved elements** and rename "Your point" to "Paragraph" with a one-claim rule and a warning when a paragraph passes ~150 words: least work, but does not fix the confusion.

### E. Framework: coverage where it belongs

- The Coverage block and jump list at the top of the side panel go.
- **On the board:** each section header carries its framework status (Met / Partly / Missing) as a badge. Opening it shows, in that section: evidence the entry wants that is not in the tray (one-click add), unticked steps, and "no paragraphs yet".
- **In the Framework tab:** each entry shows its own coverage under it (which section follows it, status, what is missing, jump to the section). Entries with no section say so in place, with "Add a section for it". The summary line stays as one line at the top, and nothing else.
- **Review** (Claude) results attach to the same places: per-entry verdicts under each entry, per-section suggestions in that section's badge.
- **Full review against the goal:** check each framework step still fits the new model (Claim maps to the section claim; Evidence to the tray; a new "Written" check replaces "own words": at least one paragraph that uses at least one element). Update `engine/framework-template.md` and both pack frameworks' step names only where they no longer fit, with Heath's yes.
- Fix the drop-down bug first in the current code (it is in the live builders now), with a smoke test that reproduces it.

### F. Element types and the design language

Today each pack invents its own types and colours (OT 10, manufacturing 7, base 7), and the Console design system was drawn from OT. Options:

| Option | What | For | Against |
|---|---|---|---|
| 1. One fixed set | Every pack uses the same ~8 types | Easy to learn, one legend | Loses OT's richness (module, pre-positioning, detection) |
| **2. Core roles + extensions (recommended)** | A small fixed set of **roles** with fixed shape, colour family and behaviour. A pack declares its types, each `extends` one role, with its own label and a shade inside that role's colour family, and can add fields and a richer layout | Standard everywhere, OT keeps its custom elements, a reader can tell what any element *is* from its shape and hue | A pack.json schema change and a mapping for each pack |
| 3. Free per pack (now) | Each pack chooses freely | No work | Every builder looks different; the design system can't describe them |

Proposed roles (to settle in the Friday 27 Nov colour and element alignment session, which this feeds):

| Role | What it is | OT types that extend it | Manufacturing |
|---|---|---|---|
| Source quote | Verbatim, cited | Quoted behaviour | (register quotes) |
| Incident | A real event | Incident | Incident |
| Finding | A claim the evidence supports | Finding | Finding, Outcome |
| Entity / technique | A thing in the model: actor, module, asset, technique | Module, Pre-positioning, Asset | Access, Mechanism |
| Defence | A control or detection | Detection strategy | Guidance |
| Analysis | Our reasoning | Analysis | |
| Limit | A caveat or gap | Limit, Outside the 10 | Limit |
| Note | Private, never exported | (Your point as note, Visual) | |

- Roles fix the **anatomy** (section C), the chip shape, the colour family and what "insert into a paragraph" offers (a quote inserts verbatim; an incident inserts its one-line summary; a finding its claim).
- Extensions may add a **rich layout** (OT's module card with stage and tool rows) through a small set of named layouts in the engine, not free HTML.
- The design system (`design-system/project/`, `engine/design-console.css`) gets: role tokens, the element anatomy, the paragraph block, the evidence tray, the badge. Manufacturing moves to the Console design at the same time (decision 9).
- Output of this phase: a short `ELEMENTS.md` (roles, how to extend, layouts) and updated `PACK-SPEC.md`.

### G. A workspace for every working draft

A registry, `tools/report-builder/workspaces.json`, lists each workspace: id, title, research folder, pack, Jira key, store location. The Home screen reads it.

| Workspace | How it gets cards | Drafts to load |
|---|---|---|
| OT attack modules | `ot-modules` pack | r2 set as the current drafts (part-1-r2, about-this-series-r2); r1 and parts 2–3 plans as archived drafts. **Confirm which are current** |
| Manufacturing | `manufacturing` pack | sections-1-3-first-pass |
| ARTEX grouping assessment | revive `archive/artex` | draft-4 current; drafts 1–3 archived; closing-redraft as its own draft |
| Power grid four gaps | new light pack: citations in `report.md` resolved against `corpus/` into Source-quote and Finding cards | report (long) and report-short |
| Sandworm consequence modelling | new light pack from `brief.md` citations | brief |
| GraphRAG CTI | not a builder: a **playground workspace** that opens `playground.html` in the shell, plus the `graphrag/` library as a read-only list. A builder pack later only if the research becomes a report | n/a |
| Parked: fridge attacks, OT-ICS-PWTP | not listed (no working-draft folder / not a report). Easy to add later | |

- **Draft import:** a `import_draft.py` turns a Markdown draft into a draft document: `##` headings become sections, paragraphs become paragraph blocks, `[citekey, p. N]` citations and card ids become links to those cards (added to the tray). Unresolved ones are listed, not guessed.
- Each new pack goes through the `report-builder-pack` skill and `validate_pack.py`, and every Jira key it names gets confirmed with Heath (the tenant no longer has Jira access).

## Phases

Engine phases (1–4) all touch `template.html`, so they go in order. The shell (5) is new code in `tools/report-builder/desktop/` and can run alongside them. Each engine phase: rebuild every pack, `check_all.py`, extend the smoke test, compare with the last good output, commit.

| # | Phase | Done when |
|---|---|---|
| 0 | **Prerequisites.** Restore the missing corpus data so `ot-modules` builds; get the two font files into `fonts-local/`; commit the 25 Nov migration as a baseline (git mv the parked packs); ATT&CK MCP working (other thread) | `check_all.py` passes on all live packs with real fonts |
| 1 | **Layout and overflow.** Single left panel with four tabs, three widths and a drag handle, right panel removed, element anatomy, no-horizontal-scroll test | No element overflows at 1366 / 1920 in any panel width on any pack; old view states load |
| 2 | **Framework.** Fix and test the drop-down; coverage moved into section badges and under each framework entry; full-page Framework tab folded into the panel; framework step review | Coverage visible in each section and entry; nothing at the top but the summary line |
| 3 | **Writing model.** Claim, paragraph blocks with uses-links, evidence tray, insert quote / details / id, notes, report output and export from paragraphs only, migration of old drafts, `DATA-MODEL.md` | An old OT draft and an old manufacturing draft load, migrate and export the same words; new drafts write the new shape |
| 4 | **Element roles.** `role` in pack.json, role tokens and named layouts, design system update, manufacturing on the Console design, `ELEMENTS.md` | Every type in every pack has a role; validate_pack checks it; design system republished (with Heath's yes) |
| 5 | **Desktop shell.** Electron app: top bar, Home, workspace tabs with isolated partitions, local `window.claude` (db, sample, mcp, downloads, assets), Rebuild, settings (repo path, fonts path), installer | The three current packs open in the app, keep separate drafts across restarts, Claude and ATT&CK lookups work, installer installs per-user |
| 6 | **Workspaces.** `workspaces.json`, revive ARTEX, light packs for power grid and sandworm, GraphRAG playground workspace, `import_draft.py`, drafts loaded per the table | Each workspace opens from Home with its drafts; unresolved citations listed per draft |
| 7 | **Finish.** Playwright tests that drive the desktop app (Electron is Chromium, so the smoke tests carry over), README and CLAUDE.md updated, old plan files pointed here | Tests pass; docs say how to run, build and add a workspace |

Rough size: phase 3 is the largest (a data-model change and the most UI); 1, 2 and 5 are medium; 4 and 6 depend on how many packs change. Suggested split for execution: Opus for 3 and the design work in 4; Sonnet subagents for 1, 2, 5, 6 and 7, one phase at a time.

## Decisions for Heath

Recommended option first. Everything else in the plan follows from these.

1. **Desktop technology.** **Electron** (recommended: it is Chromium, so the existing headless-Chrome tests and the page behave identically; easy to start Python and the ATT&CK server; mature Windows installer). Alternatives: Tauri (small download, Rust, WebView2: rendering differs slightly from Chrome); pywebview (all Python, WebView2, weakest packaging).
2. **Where drafts live in the desktop.** **`working-drafts/<item>/builder/` (recommended, git-tracked):** drafts sit with the report, local stays the master, git backs them up. This reverses the current "report folders keep no builder files" rule. Alternative: `tools/report-builder/workspaces/<id>/store/` (git-tracked, report folders untouched), or the app's own data folder (not in git: not recommended).
3. **Claude inside the desktop.** **Through Heath's Claude Code login (recommended, no key to manage).** Alternative: an Anthropic API key stored in Windows Credential Manager.
4. **Writing model.** **Paragraph blocks with an evidence tray (recommended)**, two columns per section, or keep interleaved elements with guardrails.
5. **Element system.** **Core roles + extensions (recommended)**, one fixed set, or free per pack. Final role list and colours at the Friday 27 Nov session.
6. **Full-page Framework tab.** **Fold into the left panel (recommended)**, or keep the full page for Edit only.
7. **Artifacts.** **Keep publishing as shareable read copies (recommended)**, or desktop only from now on.
8. **Workspaces and current drafts.** Confirm the table in G, especially which OT drafts are current (r2?) and whether power grid and sandworm should get light packs now or later.
9. **Manufacturing on the Console design.** **Yes, in phase 4 (recommended)**, or keep its old look.

## Decided (Heath, 2026-11-25)

1. Electron. A separate note on what switching would give: `desktop/ALTERNATIVES.md`.
2. Drafts live in the Research folder: `<item>/builder/store/`.
3. Claude through the Claude Code login.
4. Writing model: keep sections made of elements; Heath to review a worked example of paragraph blocks with an evidence tray before it is built (`mockups/writing-model.html`).
5. Element system: one fixed set of roles plus extensions.
6. The full-page Framework tab folds into the left panel; Edit widens the panel.
7. Desktop only for now (single user; no sharing needed). The engine still runs as an artifact if that changes.
8. A workspace for every working draft; no Jira keys; stores in the Research folder. Nothing deleted.
9. Manufacturing (and every other pack) moves to the Console design.

## Status (built overnight 25–26 Nov 2026)

| # | Phase | Status |
|---|---|---|
| 0 | Prerequisites | OT builds again from `data-snapshot.json` (the last good build, 1,522 cards) until the laptop's corpus rows are restored; the build says when it uses it. Jira optional everywhere. Migration committed as a baseline. **Still open:** the corpus rows and the two font files (builds use fallback fonts) |
| 1 | Layout and overflow | Built. One left panel (Library, Elements, Framework, Claude), normal / wide / dragged width, rail when minimised; no right panel. Chip rows wrap, long ids are clipped in the middle (full id on hover and copy). New `tests/run_overflow.py` fails on the old engine (library 487 px of content in a 323 px box) and passes on every pack now |
| 2 | Framework | Built. The page's Framework tab is gone; the panel's Framework tab has Read / Edit / Coverage / Review. Read shows each entry with its own coverage under it (status, the section that follows it, missing evidence with one-click add, steps to do); each section's guide shows its status and why. The coverage block and jump list at the top are gone, and with them the broken drop-down |
| 3 | Writing model | Built 2026-11-27 after Heath approved the example: claim line, paper Write area (paragraphs, images, cards put into the text), each paragraph's `uses` links (drag a card onto it, or Use in ¶ / Insert quote / Cite from the tray), the evidence tray in every section (supporting cards and Visual elements, foldable, first 12 then Show all). Drafts re-imported so `[[cards: …]]` lines link their paragraph and VISUAL BRIEF paragraphs become Visual elements. Dictation in the desktop app through Windows speech |
| 4 | Element roles | Built. `role` required on every type (`ELEMENTS.md`, `validate_pack.py`); glyphs follow the role unless the pack names one; OT keeps its own glyphs. Every pack on the Console design. Colours unchanged pending the Friday 27 Nov session |
| 5 | Desktop shell | Built (`desktop/`): Home, tabs, per-workspace partition and store, Claude through `claude -p`, ATT&CK over stdio MCP, save dialogs, images, outside edits live. `npm test` passes (19 checks, Claude included). Installer: `npm run dist` |
| 6 | Workspaces | Built. Six workspaces (OT, manufacturing, ARTEX revived, power grid and Sandworm with new corpus-backed packs, GraphRAG playground). `import_draft.py` loaded 16 drafts (current ones on the tabs, older ones archived) with cited evidence beside each paragraph |
| 7 | Finish | `check_all.py` covers six packs plus the overflow test; docs updated (`CLAUDE.md`, `README.md`, `PACK-SPEC.md`, design system README, `desktop/README.md`) |
