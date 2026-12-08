# Report builder: Canvas mode

Asked for 2026-11-02 (Heath). Plan by Claude Opus; decisions answered the same day (see the end). Built 2026-11-02, all five phases, on the test copy only (see Status). Like the other plans, everything goes into `engine/template.html` and reaches every pack. The usual rules still apply: one engine, no report-specific words, never commit `dist/`, publish nothing without Heath's yes, and every Claude feature degrades when its capability resolves `null`.

## What Heath asked for

Bring back the large whiteboard from the first version of the tool, the **Sandworm Report Build Board** (https://claude.ai/artifact/SV4YH4Pt9jAm4YTrtZBQDG). That board had three areas: *Requirements*, a *"Report build: drag options here"* column, and *Draft options*, which held about 60 colour-coded stickies (one per option: fact sheets, questions A/B/C, narratives, include or leave out). Heath dragged options into the build column. In the new tool:

- A very large canvas where report pieces can be dragged, placed freely and grouped.
- On the canvas, a **structured, sectioned box that is the current draft**, in its current order. Anything outside the box is not in the report.
- Switching between Canvas, Build and Report output is seamless.
- The aim is visual freedom: try out titles and findings, and group them, before committing them to the draft.

## The idea in one paragraph

Canvas becomes a third view in the existing toggle: **Build · Canvas · Report output**. All three views show the same draft. The box on the canvas, called the **draft frame**, is a live view of `state.sections`: the same sections and elements in the same order. A change made in Build shows in the frame, and the reverse. The space around the frame holds **loose items**: library cards, stickies (your points), title ideas, and groups. These are stored with the draft but never exported. Moving an item into the frame puts it in the draft. Moving an element out of the frame takes it out of the draft and leaves it on the canvas, so it isn't lost. Report output and the export read the frame only, which is what they read today.

```
┌──────────────── canvas (pan, zoom) ─────────────────────────────────┐
│  [title idea]  [title idea]          ┌─ DRAFT FRAME ───────────┐    │
│                                      │ 1. Why production stops │    │
│  ┌─ Group: access vectors ─┐         │   • M-03 card           │    │
│  │ [A-02] [A-05] [sticky]  │  ──▶    │   • your point          │    │
│  └─────────────────────────┘         │ 2. ...                  │    │
│  [F4 card]   [sticky: maybe?]        └─────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────┘
```

## Decisions made for the plan (say if any are wrong)

1. **One canvas per draft.** The frame is that draft. Copying a draft copies its canvas too, so an "Executive cut" can start from the same set of ideas. Deleting a draft deletes its canvas.
2. **Canvas data lives in its own document, `canvases/<draftId>`, not inside `drafts/<id>`.** A draft document is capped at 256 KiB, and moving a sticky shouldn't rewrite the draft or race with typing in Build. The draft document stays exactly as it is, so old drafts and `DATA-MODEL.md`'s draft shape don't change.
3. **The frame lays itself out.** Element positions inside the frame are never stored. Order is the draft's order, and the frame grows and shrinks with its content. Only the frame's position on the canvas is stored.
4. **Full editing inside the frame** (Heath, 2026-11-02). The frame is the Build board itself, drawn on the canvas. It uses the same `renderBoard` / `elementHTML` markup and the same handlers, so the frame can do everything Build can:
   - section titles, the guide, coach and writing craft
   - report text, Edit details, images and ATT&CK lookups
   - fold, the up/down arrows and drag to reorder.

   There is no second copy of any editor, so any later change to Build reaches the frame for free. The frame has a fixed width (about 760 px at 100%) and grows downwards. Fold and "Collapse all" keep a long draft manageable on the canvas. The side panel (Framework, Details, Claude) works as in Build. "Show on board" from a Claude thread pans the canvas to its target when Canvas is the current view. Build stays as the plain, no-canvas way to write.
5. **Loose item kinds:**
   - **Card**: a library card (`ref`), shown compactly. The same card can sit loose and in the frame at once. "On draft" in the library still counts the frame only.
   - **Sticky**: free text (Markdown), with a colour from a fixed palette (grey, purple, blue, orange, red, green), like the old board's colour coding. Dropped into a section, it becomes a `note` element ("Your point"), and its text carries over.
   - **Title idea**: one line, shown large. Dropped into a gap between sections, it becomes a new empty section with that title. Dropped onto an existing section's heading, it replaces the title, and the old title goes back to the canvas as a title idea beside the frame, so nothing is lost.
   - **Group**: a labelled rectangle. Items dropped inside belong to it and move with it (by position, not a stored field; see phase 4). Dropped into the frame, a whole group becomes a new section: the group's label is the title, and its items become elements in reading order (top to bottom, then left to right). This is the "group findings, then promote the group" path.
6. **Taking things out.** Dragging an element out of the frame turns it back into a loose item where it was dropped. A card element keeps its `text` and `detailsText` on the loose item, so pulling it back in restores them. Removing an element in Build (the X) works as it does today and deletes it; it does not go to the canvas.
7. **The library and the side panel stay.** The canvas fills the board column. Minimising both panels gives it almost the full width. Dragging a card from the library onto empty canvas makes a loose card; dragging it onto the frame adds it to a section, as in Build. A **Full screen** button hides the header and both panels while on the canvas.
8. **Navigation:**
   - Drag on empty canvas, or hold Space and drag, to pan.
   - Ctrl/⌘ + wheel or the +/− buttons to zoom (25% to 200%).
   - Buttons: **Fit all**, **Go to draft** (centres the frame) and **100%**.
   - The view (pan, zoom, full screen) is per viewer, in `<prefix>-canvas-v1:<draftId>`, and never stored in the draft.
9. **Saving.**
   - Positions are written only when a drag finishes, never during it. They are debounced like `scheduleSave`, and last writer wins, as with drafts.
   - Moving an item into or out of the frame changes both documents. The draft is written first, then the canvas. If the second write fails, the worst case is an item in both places, never a lost item.
   - Without `db`, the canvas falls back to localStorage, as drafts do.
10. **Read-only viewers** can pan, zoom and open items, but can't move or edit anything (`edit-only`, as in Build).
11. **Limits:** up to 400 loose items and 40 groups per canvas, and sticky text up to 4,000 characters. The canvas is about 20,000 × 20,000 px of coordinate space; items outside it are clamped back in on load.
12. **Never exported.** Report output, the Markdown export, coach and craft prompts read the draft only. Stickies are working space and may hold private thinking.
13. **Not DOM drag-and-drop for moving.** HTML5 drag stays for library → canvas and library → frame, because that code already exists. Moving, panning and zooming on the canvas use pointer events and a CSS transform on one inner layer. During a drag, only the moving node is updated, and `render()` runs once on drop.

## Data: `canvases/<draftId>`

```json
{
  "frame": {"x": 1200, "y": 0},
  "items": [
    {"uid": "c1", "kind": "card", "ref": "M-03", "x": 80, "y": 120, "group": "g1", "text": "", "detailsText": "..."},
    {"uid": "c2", "kind": "sticky", "text": "Maybe lead with JLR?", "colour": "orange", "x": 300, "y": 120, "w": 220},
    {"uid": "c3", "kind": "title", "text": "Why production stops, not why it starts", "x": 80, "y": -200}
  ],
  "groups": [
    {"id": "g1", "label": "Access vectors", "colour": "blue", "x": 40, "y": 60, "w": 900, "h": 480}
  ],
  "updatedAt": "2026-11-02T00:00:00.000Z"
}
```

`sanitize` rules, which go into `DATA-MODEL.md` with the build:
- An unknown `ref` drops the item.
- Ids and uids are `[\w-]{1,64}`. A uid that clashes with a draft element's uid is replaced.
- A missing `frame` puts the frame at `{x:0, y:0}`.
- A missing document means an empty canvas. The page creates the document only on the first move, never on load.

## Phases (one Sonnet agent each, in order; all touch `engine/template.html`)

| # | Phase | Done when |
|---|---|---|
| 1 | **Canvas shell and an editable frame.** Third toggle button. Pan, zoom, Fit, Go to draft, full screen. The frame is the Build board inside the canvas layer, with every Build action working there (typing, Edit details, coach, craft, images, reorder, library → section drops at any zoom). Per-viewer view state | Toggle doesn't move between the three views. A draft of 10 sections renders in the frame in order. Typing in the frame never loses focus or jumps the view. The smoke test runs the Build checks a second time inside the frame. No store change |
| 2 | **Loose items and their store.** `canvases/<id>` with sanitize and local fallback. Library card → canvas. New sticky, new title idea (toolbar and double-click on empty canvas). Move, edit, recolour, delete. Copying or deleting a draft carries its canvas. `DATA-MODEL.md` updated | Items survive reload and show live in a second tab. An old draft with no canvas opens with an empty canvas and writes nothing on load |
| 3 | **Frame ⇄ canvas.** Drop a loose item into a section at a position, or into a gap to start a section. Title idea onto a heading. Drag an element out to the canvas. Reorder elements and sections inside the frame | Every move is visible straight away in Build and Report output. A forced failure of the second write leaves a duplicate, not a loss |
| 4 | **Groups and selection.** Draw or create a group, label and colour it, items join by drop. Shift-click and marquee select, move many at once, "Group selection". Promote a group into the frame as a section | A group of 6 items becomes one section with its label as the title and the items in reading order |
| 5 | **Claude on the canvas** (`sample`; in scope, Heath 2026-11-02). "Suggest titles" on a group or the selection: up to 5 title ideas, streamed into a Claude-tab thread (`ui.threads`, as for craft). **Place on canvas** drops the chosen ones as title stickies beside the group. Same data-only and no-new-sources rules as craft, plus TIA voice and Australian English. Hidden without `sample` or for read-only viewers. Nothing is saved until placed | A stubbed `sample` fills the thread. Place on canvas adds title items next to the group. Without `sample`, no button and no tab |

Each phase:
- Rebuild **both** packs and run the smoke test on each. Extend `tests/smoke.js` for the new behaviour: toggle, pan and zoom maths, sanitize of a bad canvas document, the move-in and move-out writes.
- Compare with the previous output (`tests/compare.py`) and explain every difference.
- Commit.
- Publish to the **test artifact only** (https://claude.ai/artifact/Fej9Ys6A4hcWuuh8QC82si), after Heath's yes, so Heath can try it before the live Manufacturing and OT builders change.

## Risks

- **Engine size and re-render cost.** The engine is 1,864 lines now; the canvas adds perhaps 600–800. `render()` rebuilds `#main` wholesale, which is too slow for a canvas with hundreds of items. The canvas gets its own paint path: repaint the canvas layer only, and the frame only when the draft changes.
- **Two documents per draft** means two subscriptions and a write order to get right. Phase 3 tests the failure case on purpose.
- **Touch and trackpad.** Pinch-zoom and two-finger pan on a Mac trackpad arrive as wheel events with `ctrlKey`; this needs testing in the real viewer, not only the smoke test.
- **Private thinking on stickies.** Anyone with the artifact can see the canvas (same store rules as drafts). Say so in the empty-canvas hint.

- **Editing under a zoom transform.** Text boxes, selects and HTML5 drop-line maths have to work at 25%–200%. Below about 60%, typing is impractical, so the frame shows a hint to zoom in. Drop positions use `getBoundingClientRect`, which already takes the transform into account.

## Answered (Heath, 2026-11-02)

1. Full editing inside the frame (decision 4).
2. One canvas per draft for now (decision 1). A shared canvas per report, with several frames, can come later; the `canvases/<draftId>` key leaves room for it.
3. Phase 5 is in.

## Status

| Phase | Status |
|---|---|
| 1 | built 2026-11-02. Toggle reads Build · Canvas · Report output (`ui.out = 'canvas'`). `renderCanvas()` draws the canvas: a dotted background, then one transformed layer holding the draft frame, which is `boardBody()`, the same markup and handlers as Build. Pan by dragging empty canvas, by Space and drag, by middle button, by the wheel or trackpad, and by the arrow keys on the focused canvas. Zoom from 10% to 200% with Ctrl or Command and the wheel (around the pointer), the − / % / + buttons, or + and − keys. Fit all, Go to draft (also the `0` key), Full screen (Esc leaves it). The view is saved per viewer and per draft in `<prefix>-canvas-v1:<draftId>`, never in the draft. Focusing a control in the frame pans it into view; Show on board pans to the target on the canvas. Canvas → Build opens Build at the section that was in view. Below 60% a note suggests zooming in. The floor is 10%, not the planned 25%, so Fit all can show a long draft. Smoke test: about 40 canvas checks on both packs (editing in the frame, reorder, add section, library add, a drop at 50%, zoom maths, pan, keys, view saved, full screen, read-only). Every existing check is identical to the pre-canvas run except the new button text. Manufacturing's one step error is older: it comes from the ATT&CK step since `pack.json` turned ATT&CK on |
| 2 | built 2026-11-02. `canvases/<draftId>` with `sanitizeCanvas`, a local copy (`<prefix>-cvdata-v1:<id>`) and its own one-at-a-time writer (`flushCv`), subscribed alongside the draft. The status shows Saved only when both documents are idle. **Sticky** and **Title idea** buttons put a new item in the middle of the view; double-click on empty canvas adds a sticky there. A library card dragged onto empty canvas becomes a loose card, and the "Your point" template becomes a sticky. Items move by their top bar, and the frame moves by its "Draft frame" label. Sticky colour comes from a menu of 6 colours; the × removes an item. Fit all takes in every item. Copy draft copies the canvas, and delete removes it. Read-only viewers can look but not change anything. Also fixed: deleting a draft called `localStorage.removeElement` (a leftover of the items → elements rename), so its local copy was never removed. Smoke test: about 35 more checks on both packs, including a fake database (no write on load, one write per change, a remote change waits while typing, copy and delete). Everything else is identical to phase 1 |
| 3 | built 2026-11-02. A loose item dragged by its bar onto the frame goes into the draft where it is released, with the same drop line and outline as a library drag: into a section at that point, at the end of a section when over its heading or guide, or into a new section below the last one. A sticky becomes "Your point"; a card keeps its report text, details and edited details. A title idea on a section heading renames it, and the old title goes back onto the canvas left of the frame. Anywhere else on the frame, a title starts a new section at that point. Released on the frame but not on a section, a sticky or card goes back where it was, with a message (nothing loose rests on the frame). Out of the frame: drag an element by its grip onto empty canvas, or use the new "Take out of the draft" button (Canvas view only). Images stay in the draft. Keyboard and click route: the "Put into the draft" button on each loose item opens a menu of sections. A uid already used on the other side is replaced. **Write order:** the side that gains is written first (the draft for a move in, the canvas for a move out), using one shared marker (`xFirst`) so the two writers can never wait on each other. That deadlock was found by the smoke test with two separate flags. If the first write fails, the second is held back, so a failure leaves a copy, never a loss. New stickies and titles are never placed on the frame. Smoke test: about 25 more checks on both packs, including write order with a failing write in each direction. Everything outside the canvas is identical to the pre-canvas baseline apart from the new button |
| 4 | built 2026-11-02. Groups (`canvasState.groups`, up to 40): **+ Group** puts one in the middle of the view (never on the frame), and the name box is focused. Drag the group by its bar, and everything inside moves with it. A corner handle resizes it (at least 200×120). Colour and remove (what is in it stays) work as for stickies. The group body behaves as canvas: drag there to pan, double-click for a sticky. Membership comes from position (the smallest group holding the item's grip), not a stored field, so it can't drift. Selection (per viewer, never stored): Shift+click an item's bar, or Shift+drag on empty canvas for a box. Moving one selected item moves them all. **Group selection** draws a group around them. Escape or a click on empty canvas clears the selection. Several items dropped on the frame go back with a message (group them first). A group dragged onto the frame becomes a section where it is dropped (a drop line shows between sections), or at the end with its "Put into the draft" button. The label becomes the title, or the first title idea in the group when it has no label. Items go in reading order, cards keep their text and details, and the group and its items leave the canvas. Smoke test: about 25 more checks on both packs. Everything outside the canvas is identical to the pre-canvas baseline |
| 5 | built 2026-11-02. A "titles" thread kind in the Claude tab. **Suggest titles** is on each group's bar and in the selection bar, hidden without `sample` and for read-only viewers. The prompt sends the group's items in reading order (or the selected items) and adds no sources, quotes, figures, dates or attributions. It uses TIA voice and Australian English, asks for at most 5 titles under 12 words each, and treats item text as data. The reply's bullets show as ticked boxes. **Place on canvas** puts the ticked ones on the canvas as title ideas: right of the group, else below it, else left of it, never on the frame or inside the group. Edit, follow-up, Clear and Show on board work as for writing craft (Show on board opens the canvas). A thread goes when its group or all its items go. Smoke test with a stubbed `sample`. Real Claude answers not tried from here |

| 6 | built 2026-11-02, after Heath tried phases 1–5: "drag and drop an element onto the canvas that also has all the same buttons to expand and click through for all the connected information". A card on the canvas (from the library, or out of the frame) is now the same element as in Build (`cvCardHTML`): fold and unfold; the eye opens the Details panel (quotes, sources, facts and the chips for connected cards, each clickable); the pen for report text; Add to report, Edit details, Reset to original and Take out of report; writing craft (target `cv:<uid>`, the prompt says the card is not in the draft yet, and Add these points goes into its report text); plus Put into the draft and Remove. It moves by its grip or its top row. Its UI state is keyed `cv:<uid>`; what is written on it (`text`, `details`, `detailsText`, already in the `canvases` shape) goes with it into the draft. Zoom floor lowered from 10% to 5% so Fit all can show a board the size of the Sandworm one. Smoke test: 20 more checks on both packs |

| 7 | built 2026-11-02 (Heath): (a) a card on the canvas, outside the frame, has **Expand / Collapse** in its Details row in place of Add to report. It shows the card's own details on the canvas and changes nothing in the report (`ui.cvExpand`, per viewer, never stored). `details`/`detailsText` carried out of the frame are kept, noted as "Your report settings are kept for the draft", and go back in with the card. (b) The Details panel has a drag grip like a library card: drag it onto empty canvas for a loose card, or into a section. In the Canvas view the panel also has **Add to canvas** (middle of the view, never on the frame). Smoke test: about 15 more checks on both packs |

| 8 | built 2026-11-06 (Heath): sections outside the draft frame. **+ Section** puts an empty section beside the draft (up to 20, `canvasState.sections`, `canvases/<id>.sections`). It is the same markup as a draft section (`secHTML`), with the same tools: title, points, cards from the library, images, ATT&CK check, coach, writing craft, fold and reorder inside it, and elements dragged to and from the draft. `findSec` and `findElement` look in both places, so every existing handler works on it. It is not in Report output or Coverage. **Into the report:** drag it by its top bar onto the frame (drop line between sections), or use its Put into the draft menu (at the start, or after a section). **Out:** the new Take out button on a draft section's head, or drag its grip onto empty canvas. A loose sticky, title or card dropped on a section beside the draft joins it. Write order as for elements (the side that gains is written first); typing inside one writes the canvas document only. Smoke test: about 40 more checks on both packs. `run_smoke.py` now exits 1 when the page ends in a FATAL, which it used to report as ok |

## What was not done

- Published 2026-11-02 on Heath's yes: test copy v14, then the live builders (Manufacturing v14, OT attack modules v9), with the same stored capabilities as before.
- Not checked in the real viewer: trackpad pinch-zoom and two-finger pan (wheel with `ctrlKey`), real Claude title answers, and `canvases/` writes from two browsers at once. The smoke test covers each with stubs and synthetic events.
- Keyboard: every move has a button route (Put into the draft, Take out of the draft, Group selection, the zoom buttons and arrow keys on the focused canvas). Moving an item to an exact spot needs a pointer.
