# Report builder: the framework as a guided flow

Asked for 2026-12-03 (Heath, Brisbane). **Captured, not planned.** This file records what Heath asked for, what is there today, and the open questions. It is the input for the Matt Pocock process (`/grill-with-docs`, then `/to-spec`, `/to-tickets`); nothing is built until that has run.

## What Heath asked for (his words, tidied)

A complete redesign of the framework so that it **guides the analyst through writing the report**, step by step, instead of being one document with read and edit views.

1. **A Framework tab back in the top bar**, beside Build. It still has the four familiar parts (Read, Edit, Coverage, Review), but reshaped into a flow.
2. **Why** (a tab of its own). Everything about *why we are writing this report* lives here. It is the high-level goal guide for the whole report: short and high level.
3. **Sections** (the next step). The report broken down, at a high level, into the sections that will go into it. For each section: its goal, and the structure each section and paragraph should follow. This is "heavily based on our new writing skill": the overall point of the report, and how the key takeaways are framed.
4. **Coverage becomes a canvas.** Once the Why and the Sections are in, the canvas is where you lay the report out: drag and drop pieces, and draw **arrows to and from the sections**. **Recommended elements** come in here too, based on the Why and the Sections.
5. **Review** at the end puts it all together into one clean document to read from start to finish.

The order is the point: Why → Sections → Canvas → Review. The tool becomes a guide for analysts writing the report.

## What is there today (checked 2026-12-03 on `main`, b801ac9)

- **Top bar:** `TABS` is Build plus any pack tabs (`engine/template.html:705`). The full-page Framework tab was removed on 2026-11-25 (`PLAN-desktop-and-workspaces.md`, phase 2).
- **Framework lives in the left panel** (Library · Elements · Framework · Claude, `PANEL_TABS`, line 3438), with four views, `ui.fwView`: **Read** (each entry with its coverage under it), **Edit** (`##` parts as Markdown boxes, Report shape entries as structured cards), **Coverage** (`coverage()`: Met / Partly / Missing per entry, one-click add of missing evidence), **Review** (Claude reviews the draft against the framework, needs `sample`). `renderFramework()` at line 3012.
- **Storage:** one framework per report, `meta/framework` `{md, base, updatedAt}`, as Markdown (`DATA-MODEL.md`). Starting shape: `engine/framework-template.md`: one-sentence claim, Goals, Why this report, Reader and decision, **Report shape** (`### N. Title` entries with `- **Claim / Evidence / Reader takeaway:**` steps), limits, where TIA fits, title options, open decisions. Entries carry stable keys (`<!-- key: … -->`); sections link to an entry by `fw`.
- **A canvas already exists, in Build:** Build · Canvas · Report output (`outToggle()`, line 2170). Its canvas (`canvases/<draftId>`, `PLAN-canvas.md`) holds the live **draft frame** plus loose cards, stickies, title ideas and groups. It has **no arrows**.
- **Writing model** (2026-11-27): each section has a Claim line, paper paragraphs with `uses` links, and an evidence tray (`PLAN-desktop-and-workspaces.md` §D).
- **The writing skills** (`tia-writing`, `tia-writing-orchestrator`, `tia-writing-review`) are global skills on Heath's PC, not in either repo, so this session could not read the section and paragraph structure they set out.

## How the asks map onto today

| Heath's step | Today | Change |
|---|---|---|
| Framework tab in the top bar | panel tab only | new top tab; the panel keeps a compact guide (to confirm, Q2) |
| Why | Goals, Why this report, Reader, one-sentence claim: free Markdown parts | its own step, structured fields |
| Sections | Report shape entries (Claim, Evidence, Reader takeaway) | its own step, fields taken from the writing skill (Q4) |
| Coverage as canvas | a table of Met / Partly / Missing | a separate planning canvas of sections with arrows and recommended elements; Build's canvas unchanged (Q3, Q5) |
| Review | Claude's review of the draft | one clean document of the whole thing (Q6) |

## Open questions for Heath

1. **Which canvas?** The framework canvas could be a *planning* canvas (sections as boxes, arrows between them, recommended elements beside each) that stays separate from Build's canvas, or it could replace Build's canvas, or be the same canvas seen through the framework. **Decided (Heath, 2026-12-03): a separate planning canvas** in the Framework tab (sections as boxes, arrows between them, recommended elements beside each). Build's canvas stays as it is for drafting.
2. **The left panel's Framework tab:** keep a compact version (the current section's goal and structure while writing), or remove it now that the top tab exists? *Proposed default: keep it compact.*
3. **What an arrow means:** reading order (this section leads to that one), argument (this one supports that one), or evidence (this element feeds that section)? Can arrows carry a label? *Proposed default: section-to-section arrows for the argument, with an optional label; element-to-section links are placement, not arrows.*
4. **The writing skill's structure:** which fields each section gets (goal, claim, paragraph pattern, takeaway, …). Heath to point at the skill, or let a session read it from his PC (`~/.claude/skills/tia-writing*`).
5. **Recommended elements:** from rules in the page (each section's goal and element roles, as coverage does now), from Claude (`sample`), or both? *Proposed default: rules first, Claude as an extra when available.*
6. **Review:** a clean document of the *plan* (Why, Sections, flow), of the *draft report* written against it, or both together? And does Claude's current review (verdicts and suggestions) stay inside it?
7. **How guided:** must Why be filled before Sections opens (a gated wizard), or is it a soft order with progress marks? *Proposed default: soft order with progress marks.*
8. **Existing frameworks:** the five packs' frameworks are Markdown in the current shape. Migrate them into the new steps automatically, keep Markdown as the stored form, or move to structured JSON? *Proposed default: migrate on load, keep the old shape readable, as the writing model did.*
9. **Read / Edit:** do Why and Sections each become edit-in-place (no separate Read and Edit), with Review as the one read-only view?

## Constraints that carry over

- One engine: this goes into `engine/template.html` and reaches every pack; `check_all.py` and `npm test` in `desktop/` after any engine change.
- Report Builder Console design system only.
- Runtime-pack data stays untrusted (`rtManifest`/`rtCard`/`rtTable`).
- Open-source goal: no TIA-specific words in the engine; the flow should work for any analyst (see project memory, open-source release).

## Grilling, round 1 (Heath, 3 December 2026)

Terms are in `GLOSSARY.md`; the canvas decision is ADR 0001.

1. The Framework's planning canvas is called **Flow**; Build's keeps the name **Canvas**.
2. The Framework's parts are **Section plans**; each guides at most one draft **Section**. "Entry" goes.
3. The Framework tab has four steps, **Why · Sections · Flow · Review**, each edited in place (no separate Read and Edit).
4. Soft order: progress marks on each step, the tab opens on the first step not done, no locked wizard.
5. Why and Section plan fields come from the writing skills, whose public versions ship in `plugin/skills/report-writing*/` (round 2 proposes the fields).
6. **Framework review reviews the framework only. Draft review reviews the report only, from Build.** They are separate.
7. The left panel keeps a compact Framework tab: the current section's plan, with "Open in Framework".

## Grilling, round 2 (Heath, 3 December 2026)

1. **Why** holds the writing orchestrator's intake: key judgement, confidence and basis, audience, the decision it supports, one priority action, why now, format.
2. **Section plan** holds: message heading, opening key judgement (confidence; likelihood only if forward-looking), evidence wanted, closing key judgement (adds the implication, what would change it, or what to watch). A "no judgement" kind (methodology, detections, indicators, appendices) has a heading and purpose only.
3. **Starting sections are suggestions, never rules.** The format's shape can be offered, but an analyst may structure the report differently if they can justify it. Nothing in the builder insists on the method.
4. **Links in Flow:** Supports, Qualifies and **Counters** (Heath's addition: material from the data set that cuts against a section, so the analyst rereads, rewrites or answers it). Reading order is separate from the links. Visual layout to be worked out (spacing).
5. **Recommended Elements in Flow** come from rules matching each section's evidence wanted; Claude adds suggestions when you click a section. Elements in Flow look and behave exactly like the Elements elsewhere in the builder.
6. **Framework review**: the plan as one document, plus optional Claude checks of the plan (skim test, repeats, sections that don't support the key judgement).
7. **Existing frameworks:** every pack's framework moves to the new format **without any change to its written content** (no writing-craft rewrite of layout or substance), and stays readable and workable. **Exception: the OT attack modules framework is rewritten with the writing skills in the new format.**

## Grilling, round 3 (Heath, 3 December 2026)

1. Counters links can start from an Element or a Section plan.
2. A counter is a flag **in the Framework only**. Once it is dealt with there (answered, judgement narrowed, or set aside with a reason), it is settled; Build never shows or changes it.
3. Drawing a Supports link from an Element puts it in that plan's evidence wanted; a Counters link records it as counter-evidence. One action.
4. One Flow per report, shared by every draft. Build's Canvas stays one per draft.
5. Free placement in Flow, an Arrange button that lays out in reading order, positions saved.
6. Coverage shows on each Section plan box in Flow and in the compact left panel; the separate Coverage view goes.
7. "Start the draft from the framework" adds one Section per Section plan in reading order (heading, opening judgement as the claim, evidence wanted in the tray). It only adds, never overwrites; afterwards plan and draft change independently.
8. The OT attack modules framework rewrite is its own ticket after the new format works; Heath reviews the diff before it is saved.

## Grilling, round 4 (Heath, 3 December 2026)

1. The framework is stored as structured data, not Markdown: the plan in one document, Flow positions in another (ADR 0002). Report folders keep their `framework.md`, read in at build and written out by Copy as Markdown / Download .md.
2. Flow holds Section plans, the report's key judgement, library Elements **and stickies**. Title ideas and groups stay on Build's Canvas.
3. It goes into the shared engine: desktop app, artifact and the later MCP App. Claude features hide when Claude isn't available.
4. A throwaway clickable prototype of the four steps and Flow comes before `/to-spec`.

The design tree is settled. Next: `/prototype`, then `/to-spec`.

## Prototype verdict (Heath, 3 December 2026)

Question: what should Flow look like? Prototype: `mockups/prototype-framework-flow.html` on the local branch `prototype/framework-flow` (copy in project files, `prototypes/`).

- **Layout A (free board with arrows), but flowing down the page**, not left to right. The report's title and key judgement sit at the top; section 1 below them, linked up to the key judgement; the next section below that, linking back to section 1 where it builds on it. You scroll down to see the whole report, with each section's Elements around it, still flowing down.
- **Spacing needs to be much better** than the prototype.
- **Clicking a section shows how it relates back to the goal**: its path up to the key judgement.
- **Several judgements per section.** A Section plan can hold more than one judgement, stacked inside it; judgements can link to each other within a section and across sections.
- The arrow-drawing in the prototype didn't work well for Heath; the real build needs a clearer way to draw links.
- Build on the base template (`packs/base`) first, then every pack.

## Grilling, round 5: start from a working hypothesis (Heath, 7 December 2026)

Asked as part of the artifact push (M0): the steps read as if the analyst already has a full assessment; they should start from an initial hypothesis, the report's intention and the actions readers should take, then help narrow it, collect data and write as context grows. Flow stays as it is apart from two asks below. Terms in `GLOSSARY.md`; decision in ADR 0010. Spec and tickets on GitHub.

1. Step 1 is named **Why / Hypothesis**. The heading stays "Why are we writing this report?"; help text says to start from what you think is going on.
2. Fields, in order: **working hypothesis**; **key judgement** with today's wording ("What we assess, in one sentence"), its confidence and basis; **intention** (warn, explain, correct a belief, support a decision; takes in "Decision it supports"); audience; **reader actions** (a list, one marked as the priority); why now; format.
3. The step counts as done when the hypothesis, intention, audience and priority action are filled; the key judgement may stay empty early.
4. **Hypothesis history:** earlier wordings kept with date and an optional "what changed it" note, shown in Why and Review (last 20). No "Narrow the hypothesis" button: Heath declined it, so versions are kept automatically.
5. **Section plans stay as they are.** Optional **Questions to answer** in step 1 (suggested per format) help build them out and can be pinned to a section plan as a prompt above its judgements.
6. Each section plan gets a **where to look** note and a count of evidence gathered so far. The page fetches nothing; collecting happens in the chat with Claude, which adds cards and links them.
7. Claude helps from the chat (a framework skill), not new page buttons: it suggests a narrower hypothesis, questions, sections and later a draft key judgement, as suggestions the analyst accepts in the page (and that show in Claude edits). Framework review's Claude check stays.
8. A **stage strip** in the Framework bar: Hypothesis → Questions → Evidence → Judgements → Writing, worked out from what is filled, never locking.
9. Existing reports: nothing is rewritten.
10. Flow: its top box shows the working hypothesis, labelled as such, when there is no key judgement. Review adds hypothesis, intention, actions, questions and history; a missing key judgement reads "not yet" until the judgements are written.
11. **Flow's panels move left (Heath's new ask):** one left panel, like Build's, with two tabs, Library and Inspector. Clicking a box or line opens the Inspector there, with a Back button at the top to return; the board takes the rest of the width. Built after #94 and #95.
