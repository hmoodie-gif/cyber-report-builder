# Report builder: library, elements and writing craft

Decided 2026-10-29 (Heath, from voice notes; plan by Claude Opus, build by Sonnet subagents at medium effort). Everything goes into `engine/template.html` and reaches every pack. Rules from `PLAN-claude-features.md` still hold: one engine, no report-specific words, never commit `dist/`, every Claude feature degrades when its capability resolves `null`, publish nothing without Heath's yes.

## The voice notes, compacted

1. **Minimise the library.** The left panel collapses to a thin rail, the same way the framework panel on the right does. The state is remembered per viewer.
2. **Rename and extend the library.** Title "Evidence library" becomes "Library". Add a "Your point" filter chip in the same coloured chip style as the card types, so an author can pull a blank point from the library like any card.
3. **Sections are made of elements.** At the data level a section holds `elements` (was `items`). An element has a kind (card, point, image) and, for a card, the card type and the filters that describe it. Use "element" in code, docs and UI text.
4. **Card elements: the note becomes report text.**
   - The always-visible "Your note on this evidence" box goes.
   - A new button in the element's top-right tools (next to the magnifier and the X) shows a text box. What is typed there is **report text** (Markdown) for that element, not a working note: it appears in Report output and the export.
   - The box is hidden until the button is pressed, or when it already has text.
   - The Details row and its "Add to report" button stay, and so do the card's links (evidence, incidents, the details panel).
5. **Move the up/down arrows** of each element from the top-right tools to just under the drag grip on the left.
6. **Writing craft button** on every section and every element. It asks Claude (the `sample` capability) for writing suggestions in line with the writing-craft framework. The suggestions show in a box under the section or element with two buttons: **Add these points** (puts them into the draft for editing) and **Clear**.

## Decisions made for the build (say if any are wrong)

- **Old drafts load unchanged.** `sanitize` reads `elements` or the old `items`; saves write `elements` only. Item kinds keep their names (`card`, `note`, `image`). The note kind is labelled "Your point" in the UI as now.
- **Card element field `note` becomes `text`.** On load an old `note` moves into `text`. This means **existing annotations become report text** and show in the export. Heath asked for this ("this is where the notes will be added"); check drafts with private working notes before publishing.
- **Report output order for a card element:** `### title`, details (if on), the element's text, then the quote.
- **"Your point" in the library:** a chip in the type chip row (colour `--t-note`) and a single "Your point" template card at the top of the list. Dragging it or "Add to draft" makes a new blank point element. Selecting the chip shows only that card. It never counts as "on draft".
- **Library rail:** stored in `<prefix>-lib-v1`, like `<prefix>-fw-v1`. Both panels can be minimised at once.
- **Writing craft prompt:** a condensed version of the `writing-craft` skill (find the point, structure, calibrate detail, strong sentences, plain words), TIA voice (TIA as author, never "I"), Australian English, and the existing rules: use only the material given, never add sources, quotes, figures, dates or attributions. Reply is at most 6 bullet points. This reverses the coach's "never write prose" rule for this button only, at Heath's request; the coach stays as it is.
- **Add these points:** on an element, appends the bullets to its text box and opens it; on a section, adds a new point element at the end holding the bullets. Suggestions are browser-only until added (never saved). Button hidden when `sample` is null or refused, as for the coach.

## Phases (one Sonnet agent each, in order: all touch `engine/template.html`)

| # | Phase | Done when |
|---|---|---|
| 1 | Library: rail, rename, "Your point" chip and card | Library minimises and restores; state survives reload; chip and template card work by click and drag |
| 2 | Elements: data rename, card text box, arrows under grip | Old-shape drafts load and save as `elements`; text box toggles and exports; `DATA-MODEL.md` updated |
| 3 | Writing craft on sections and elements | Button hidden without `sample`; stubbed `sample` fills the box; Add and Clear work |

Each phase: rebuild both packs, run the smoke test on both, extend `tests/smoke.js` for the new behaviour, compare with the previous output and explain every difference. Commit per phase.

## Status

| Phase | Status |
|---|---|
| 1 | done 2026-10-29: library rail (`<prefix>-lib-v1`), renamed "Library", "Your point" chip and template card (click and drag); both packs smoke-tested, compared with the baseline |
| 2 | done 2026-10-29: sections hold `elements`, card `note` became report `text` with a pen-button text box, arrows moved to a left column under the grip; both packs smoke-tested and compared with p1 |
| 3 | built 2026-10-29. Writing-craft button in every section's tools and in each card and point element (not images); hidden without `sample` or when read-only. `craftPrompt()` condenses the writing-craft framework plus TIA voice, same data-only and no-new-sources rules as the coach; output box per section or element (`ui.craft`, browser-only), **Add these points** appends the bullets to an element's text or adds a point at the end of a section. Smoke test uses the coach stub. Real Claude answers not tried from here |

## Round 2 (2026-10-29, test copy only)

Heath's notes after trying the test copy, compacted. Publish to the test artifact only (https://claude.ai/artifact/Fej9Ys6A4hcWuuh8QC82si); Heath pre-approved that publish. Live builders untouched.

7. **Fold an element.** A button in the element's left column, under the up/down arrows, folds the element to its top row (chip, id, title) and back. Per viewer, not stored in the draft.
8. **Add to section from the Details panel.** When a card is open in the right-hand Details panel, its action is "Add to section" (not "Add to draft"): pick a section (defaults to the last section worked on, else the last section) and the card goes to the bottom of it. Library cards keep "Add to draft".
9. **Edit the details on an element.** After "Add to report" on a card element, the button no longer reads "Remove": the element offers **Edit details**, which turns the details into an editable Markdown box. The edit is stored on the element (`detailsText`), never on the card: the same card elsewhere and in the library keeps its original details. **Reset to original** drops the edit; taking the details out of the report stays possible as a secondary action. Report output and export use the edited text when present.
10. **Build / Report output toggle stays top left** in both views, so switching doesn't move it.
11. **Claude tab in the side panel.** Side panel tabs: Framework, Details, Claude. "Coach this section" and "Writing craft" (section or element) open the panel on the Claude tab and show their output there, one thread per target (named at the top, with a link back to it on the board). The author can edit the suggestion text in the panel before **Add these points**, **Clear** it, and ask a **follow-up** in a reply box (sent with the earlier exchange, same rules as the first prompt). Nothing in the panel is saved. The inline boxes on the board go.

| # | Phase | Status |
|---|---|---|
| 4 | Items 7, 8, 10 | built 2026-10-29: fold button under the arrows (`ui.folded`, not stored, also in read-only); Details panel and drawer offer a section picker plus Add to section (default: last section worked on, `ui.lastSec`); Build / Report output toggle is the first item of the header in both views. Both packs smoke-tested and compared with p3b |
| 5 | Item 9 | built 2026-10-29: `detailsText` on a card element (Edit details / Done / Reset to original / Take out of report; `ui.detEdit`, UI-only), used by Report output, export, coach and craft prompts; Report output now renders in the board column of the same grid (toggle no longer moves); a folded element is one compact line. Both packs smoke-tested and compared with p4 |
| 6 | Item 11 | built 2026-10-29: Claude tab in the side panel (only with `sample`); coach and writing craft stream into per-target threads (`ui.threads`), with Show on board, thread picker, Edit and Add these points (craft), Clear, follow-up reply box with Stop. Inline boxes removed. Both packs smoke-tested and compared with p5 |
