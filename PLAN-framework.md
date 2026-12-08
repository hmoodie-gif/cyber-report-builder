# Report builder: a living framework

Asked for 2026-11-02 (Heath). Plan by Claude Opus; built 2026-11-02 (see Status).

> **Superseded in part (2026-11-25):** the full-page Framework tab is gone; Read, Edit, Coverage and Review are views of the left panel's Framework tab, and coverage shows under each entry and on each section (`PLAN-desktop-and-workspaces.md`, phase 2).

 Goes into `engine/template.html` and reaches every pack. Same rules as before: one engine, no report-specific words, never commit `dist/`, every Claude feature hides when `sample` resolves `null`, and nothing goes to the live builders without Heath's yes (test copy first).

## What Heath asked for

1. **Change the framework while building**, not only in the report folder's file.
2. **See whether the current draft meets the framework**: which requirements it answers, and which it misses.
3. **Writing craft as a reviewer of the whole draft**, run from the Framework area: review the draft against the framework and the writing-craft rules, then give suggestions.

## How it works today

- The framework is Markdown built into the page: `packs/ot-modules/framework.md`, and for Manufacturing `working-drafts/2026-10-manufacturing-threat-report/report-framework.md`. It is read-only in the page.
- `fwEntries()` reads the `### N. Title` entries under "Report shape", each with `- **Label:** text` steps (Claim, Evidence, Reader takeaway, and so on). A section links to one entry (`fw`) and ticks its steps (`done`). The Evidence step ticks itself from the cards on the section.
- The guide, the per-section coach and writing craft all use those entries. The Framework tab and the side panel only display the document.

## The plan

### 1. An editable framework, kept in the page's store

- A new document, `meta/framework`, holds the edited framework as Markdown (same format, so everything that reads entries keeps working). The built-in file is the starting version: until someone edits, the page uses it unchanged.
- The **Framework tab gets an editor**:
  - Each `##` part (Goals, Reader, Why this report, and so on) is a Markdown box.
  - "Report shape" entries are edited as structured cards. Each card has a title, its steps (label + text, add, remove, reorder), and its Evidence step as card chips with a picker from the library. Entries can be added, removed and reordered.
  - Preview shows the rendered document as now.
- Sections keep their link to an entry when its title or number changes: entries get a stable key on first edit (stored in the Markdown as an HTML comment, invisible in the preview). A section whose entry is removed shows "not in the framework now", as it does today.
- **Back to the report folder:** "Copy as Markdown" and "Download .md" in the page. On request, a Claude session reads `meta/framework` and writes it to the report's framework file, with Heath's yes, as a normal commit. Pages never write to report folders.
- If the folder's file changes in a later build after the page copy was edited, the page says so and offers "Use the folder's version". Nothing is merged automatically.

### 2. Coverage: is the draft meeting the framework?

A **Coverage** view in the Framework tab, and a compact version in the side panel. It is worked out in the page, with no Claude involved. For each framework entry:

| Check | Shown as |
|---|---|
| A section follows this entry | linked section name, or "No section yet" with a button to add one |
| Evidence the entry lists that is on the section | 3 of 5, with the missing card ids as chips (click to add) |
| Steps ticked on the section (Claim, Reader takeaway…) | ticks, as in the guide |
| The section has words of its own (points or report text) | yes / empty |
| Order | flags an entry whose section is out of the framework's order |

It also lists **draft sections that follow no entry**, and gives an overall line ("4 of 6 entries met, 1 partly, 1 missing"). Every row links to the section on the board (Build or Canvas). It updates live as the draft changes.

### 3. Draft review by Claude (writing craft over the whole draft)

- A **Review draft** button in the Framework tab (and the side panel), only with `sample`. It sends:
  - the framework: goals, reader, entries
  - the whole draft in order: titles, points, report text, card titles and quotes, clipped as the craft prompt does
  - the writing-craft rules
- It asks for a structured answer (`sample.json`):
  - per entry: met / partly / missing, why (with card ids), and up to 3 suggestions
  - for the draft as a whole: the point, the order, what to cut, what is missing, voice
- Same rules as craft and coach: material only, no new sources, quotes untouched, TIA voice, Australian English, text from the draft treated as data.
- **Shown as a review report** in the Framework tab, entry by entry, next to the coverage. Each suggestion has **Add as a point** (into that entry's section), **Show on board** and **Dismiss**. The review is also a thread in the Claude tab, so follow-ups work as for craft.
- The review is browser-only, like other Claude output. It is dated and marked "out of date" once the draft changes.
- A long draft is clipped section by section. If it is still too large, the page says so and offers to review the selected sections only.

### Phases

| # | Phase | Done when |
|---|---|---|
| 1 | Editable framework (`meta/framework`, editor, stable entry keys, copy/download, folder-changed notice) | Edit, reload, second tab live; guide and coach use the edited entries; an unedited pack looks exactly as now |
| 2 | Coverage view (tab + side panel) | A seeded draft shows the right met / partly / missing per entry, missing cards add with one click, rows jump to the board |
| 3 | Draft review (structured, actions, thread) | Stubbed `sample.json` answer renders; Add as a point lands in the right section; hidden without `sample`; too-large path works |

Each phase: rebuild both packs, smoke-test both, compare with the previous run, commit, publish to the test copy.

## Decided (Heath, 2026-11-02)

1. **One framework per report**, shared by every draft (`meta/framework`).
2. **Structured editor**: Report shape entries as cards with step fields and evidence chips picked from the library; the other parts as Markdown boxes.
3. **The review also suggests framework changes** ("the draft argues X, the framework still says Y"), each accepted into the framework with one click or ignored.

## Status

| Phase | Status |
|---|---|
| 1 | built 2026-11-02. `meta/framework` `{md, base, updatedAt}` (one per report), with a local copy (`<prefix>-fwdoc-v1`) and its own writer. The page uses this copy everywhere once edited (`fwText()`): the guide, coach, craft, the side panel and the Framework tab. The Framework tab has a **Read / Edit** switch. **Edit** shows the top of the document and each `##` part as Markdown boxes. Report shape entries are cards: title, steps (name + text; add, move, remove) and evidence chips with a card picker (search by id or title). Entries can be added, moved and removed (asks first, and says how many sections of this draft follow it). Parts can be added, moved and removed; the Report shape part keeps its name. Entries get a stable key (`<!-- key: … -->` under the heading, hidden from readers), so sections stay linked when entries are renamed or reordered. Numbering is redone on save. Blank lines inside one step's text are collapsed (the format allows no blank line there). **Copy as Markdown**, **Download .md**, **Use the folder's version** (asks first), and a notice when the folder's file changed after the copy was edited (Use the folder's version / Keep this copy). The side panel has **Edit the framework**. A pack without a framework can start from the template. Read-only viewers can read but not edit. Smoke test: about 40 checks on both packs, including round-trip of the real frameworks, the store (no write on load, one write, a remote change waits while typing) and read-only |
| 2 | built 2026-11-02. `coverage()` works out, for each entry: the sections that follow it; the evidence the entry lists that is on those sections (and which missing cards are elsewhere in the draft); the steps ticked; whether the section has points or report text of its own; and order (an entry whose section comes before an earlier entry's section is flagged "out of order"). Status: **Met** (a section, all cards, all steps, own words), **Partly**, or **Missing** (no section). It also lists sections that follow no entry. The Framework tab has a **Coverage** view: a summary line, one row per entry, evidence chips (✓ on the section; + adds a missing card to the section in one click), steps, own words, and the section name to jump to it on the board (Build, or the canvas when that is in use). **Add a section for it** on a missing entry places a linked section after the previous entry's section. The side panel shows a compact coverage (folding, remembered) with **Full coverage**. Everything is live: it updates as the draft or the framework changes. Read-only: shown, without the add buttons. Smoke test: about 15 checks on both packs |
| 3 | built 2026-11-02. **Review** view in the Framework tab, with **Review the draft** also in the side panel's coverage; hidden without `sample` and for read-only viewers. `reviewPrompt` sends the framework (without key comments, up to 14,000 characters) and every section in order, with its id and the entry it follows: points, report text, cards, quotes and details. Over 90,000 characters it switches to a compact form, and over 150,000 it says to review section by section. Writing-craft rules, TIA voice, Australian English, no new sources, quotes untouched, draft text treated as data. `sample.json` returns `{overall, entries, outside, framework}`, and `reviewClean` checks every field (unknown or duplicate entries, unknown sections and over-long text are dropped). The view shows: the draft as a whole (point, order, cut, missing, voice); entry by entry with Claude's verdict beside the page's coverage, why (card ids as chips, no links), and suggestions with **Add as a point** (into the entry's section, made if none follows it) and **Dismiss**; sections outside the framework; and **framework changes the draft suggests**, each with **Apply to the framework** (step text, title, a new step, or a new entry, into the page's copy) and **Dismiss**. It is marked out of date once the draft or framework changes. **Discuss in the Claude tab** opens a "Draft review" thread (follow-ups in bullets, same rules). Errors: unreadable answer, too large, rate limits; a refusal hides the feature. Browser-only, never saved. Smoke test with a stubbed `sample.json`. Real Claude answers not tried from here |

## What was not done

- Published 2026-11-02 on Heath's yes: test copy v14, then the live builders (Manufacturing v14, OT attack modules v9), with the same stored capabilities as before.
- Not tried with real Claude answers, or with a long real draft near the size limits.
- The report folder's framework files are unchanged. The page's copy goes back to them by Copy / Download, or a Claude session on request.

