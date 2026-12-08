# Report builder: Claude features

Decided 2026-10-29 (Heath, Claude). Builds on `PLAN.md` (one engine, one pack per report). Everything here goes into `engine/template.html` and so reaches every pack.

## Goals and why

| # | Goal | Why |
|---|---|---|
| 1 | **Report guide**: a semi-structured flow for each draft section | The framework already says what each section must do (claim, evidence, reader takeaway), but it sits in a side panel. The guide puts those steps on the section itself, so a draft follows the framework instead of drifting from it. |
| 2 | **Claude in the builder: section coach** | A second reader for each section while it is written: it checks the section against its framework entry and asks what is missing or unsupported. It asks questions and never writes the report, so the words and the evidence stay the author's. |
| 3 | **Images in sections** | Reports need diagrams and screenshots next to the evidence they explain, and today a draft is text only. |
| 4 | **New data over MCP**: ATT&CK lookups and repo files | Technique IDs must be looked up, never recalled (repo rule). Checking them from the page saves a round trip to a Claude session. Pulling a verbatim excerpt from `corpus/` or `working-drafts/` adds evidence that the pack's build missed, with its path. |
| 5 | **Voice dictation** for notes and annotations | Faster capture when reading or reviewing. Not known to work inside an artifact, so it starts as a spike. |

Dropped: the Claude dashboards tutorial (Heath, 2026-10-29). Not wanted: Claude drafting prose, an evidence chat, claim checking, Jira or M365 data, a desktop-only setting.

## How (one phase per goal, in this order)

Each phase: build both packs, run the smoke test on both, check existing drafts still load, commit. New draft fields are optional, so old drafts load unchanged. Update `DATA-MODEL.md` and `PACK-SPEC.md` for any change to the store or the card contract.

1. **Report guide.** A draft section can be linked to a framework section (`### N. ...` under "Report shape"). A linked section shows the steps from its framework entry: state the claim, add the evidence (the cards the framework lists, ticked off as they land on the board), write the reader takeaway. Works with no Claude and no framework (then hidden).
2. **Section coach** (`sample` capability). A "Coach" button per section sends the framework entry, the section's cards (titles, quotes, sources) and notes, and returns a short list of gaps and questions. The prompt tells Claude: no new sources, no invented quotes, figures or attributions, ask rather than write; Australian English. Hide the button when `claude.use("sample")` resolves `null` or consent is refused.
3. **Images** (`assets` capability). Upload an image into a section with a caption and alt text. New item kind `{"uid", "kind":"image", "asset":"<id>", "caption":"", "alt":""}`: store the asset id, never a data URL (a draft document is capped at 256 KiB). Shown on the board, in Report output and in the Markdown export. Hidden for viewers who can't upload.
4. **MCP data.**
   - ATT&CK: `mcp` capability with `host:attack` (the local `attack` server: `attack_get`, `attack_validate`). Technique IDs on cards and in notes can be looked up and validated against ATT&CK v20.0 (ICS). Only answers in the Claude desktop app with the server connected; the page works without it.
   - Repo files: `files` capability. Browse `corpus/` and `working-drafts/`, select a passage, add it to a section as `{"uid", "kind":"excerpt", "path", "loc", "text"}`, word for word. Needs the Claude Code project id (`chan_...`): if it can't be found, skip this half and report it.
5. **Voice spike, then dictation.** Test whether the Web Speech API or `getUserMedia` works in a published artifact, on claude.ai and in the desktop app. If yes, add a microphone button to note and annotation fields. If no, write down what failed and stop: no workaround.

## Rules

- One engine: no report-specific words in `engine/template.html`.
- Publish only to a new **test artifact** built from the `ot-modules` pack (it has a framework). The live Manufacturing and OT builders and their drafts stay untouched until Heath approves.
- Never commit `dist/` (it embeds licensed fonts).
- Every feature degrades: the page must work when a capability resolves `null`.

## Status

| Phase | Status |
|---|---|
| 1 Report guide | built 2026-10-29. Section field `fw` (+ `done`), guide block per section, "Start from the framework" on an empty board. Smoke test extended (guide, old-draft shape). Not yet published |
| 2 Section coach | built 2026-10-29. "Coach this section" in the guide block of a linked section; hidden when `use("sample")` is null or a call is refused (`not_granted` etc.). Prompt built by `coachPrompt()`. Smoke test uses a stub for `sample` and checks the prompt. Real Claude answers not yet tried: needs a person to click it in the test artifact (consent dialog) |
| 3 Images | built 2026-10-29. Item kind `image`; "Add an image" button per section only when `use("assets")` is non-null; shown on the board, in Report output and in the Markdown export (as `/_blob/<id>`, so the file itself still goes to the CMS separately). Smoke test: no capability, stubbed upload, errors, refusal. Real upload not tried from here |
| 4 MCP data | ATT&CK half built 2026-10-29: `attack` block in `pack.json` (ot-modules only), "Check ATT&CK IDs" per section (`attack_validate`) and ID lookup (`attack_get`), hidden unless `host:attack` answers. Argument names taken from this session's `mcp__attack__*` schemas and one real call of each. **Repo files half skipped:** no Claude Code project id (`chan_...`) is available to this session (not in the environment, session metadata, notes or repo), so the `files` capability can't be declared. Page not yet tried against the live server: needs the desktop app opened on the test artifact |
| 5 Voice | spike done 2026-10-29, **stopped: no dictation built.** Not testable from this session. What is known: the artifact capability list for this account (`artifact, assets, comments, db, downloads, files, mcp, room, sample, self, user`, plus built-in `permissions`) has no microphone or speech capability, and `permissions.d.ts`/the other type definitions never mention one. The artifact page contract says camera, microphone and similar device APIs are "refused without a prompt" in the viewer frame unless the user has a runtime capability for that device. So `getUserMedia` and the Web Speech API are expected to fail in the published artifact, on claude.ai and in the desktop app. Not confirmed first-hand: that needs a person to open a probe page in each viewer, and the frame is sandboxed so this session can't drive it. To confirm later: publish a probe page that calls `navigator.mediaDevices.getUserMedia({audio:true})` and `new webkitSpeechRecognition()` and prints the error names, open it on claude.ai and in the desktop app. If both refuse, dictation would need a platform capability, not a workaround | **Built 2026-11-25** once the runtime gained a `dictation` capability (contract 0.2.99): see "Dictation" below.

Writing craft (2026-10-29): a second `sample` button on every section and on each card or point element. Unlike the coach, it suggests content (up to 6 bullets) at Heath's request, still using only the material on the page; **Add these points** puts them in the author's text. Same hiding rules as the coach.

Claude tab (2026-10-29, round 2 phase 6): coach and writing-craft output no longer show on the board. Both buttons open the side panel on a third tab, **Claude** (present only when `sample` resolves), and stream into a thread there: one per target and kind (`coach:<section>`, `craft:<section or element>`), shown with a header, a "Show on board" link and a picker to switch threads. Coach threads offer **Clear** only; craft threads add **Edit** (textarea) and **Add these points** (uses the edited text). Both have a reply box: a follow-up sends the original prompt (rebuilt from the current draft), then the earlier exchange (last 6 messages) and the new question, each inside markers and treated as data, under the same rules (coach: questions and gaps only; craft: suggestions, at most 6 bullets). Threads are browser-only (`ui.threads`), capped at 8 messages, and dropped when their target goes or `sample` is refused. `prompt_too_large` on a follow-up gives the question back and asks the author to clear the thread.

## Round 3 (2026-11-25): coach tools and dictation

Came out of a review of agent UI SDKs (AG-UI, A2UI, MCP Apps, the Claude Agent SDK). None fits a claude.ai artifact: they assume a hosted agent backend. The same ideas (an agent that calls front-end functions, with the author approving changes) are available natively through `sample`'s `tools` option, so the builder uses that instead.

**Coach tools.** Where `sample.limits()` reports `tools`, the section coach (start and follow-ups) gets four page functions: `search_library` (words, optional type; up to 10 cards with the sections each is on), `get_card` (verbatim quote, source, loc, body), `get_draft_outline` (sections, framework links, card ids) and `suggest_card` (id and reason). `suggest_card` changes nothing: it puts a "Cards Claude suggests" list in the thread, each with an **Add** button that adds the card to the section as a supporting card. At most 3 suggestions per answer, 6 per thread. The prompt gets a tools section and says tool results are data. A collapsed "What Claude looked up" list shows each call; the status line shows the current one while it runs. If the call rejects `tools_unavailable`, the coach asks again without tools and stops offering them for the page load. Writing craft, titles and the draft review have no tools. Cost: each tool round is a separate request on the viewer's Claude usage; a coach with tools typically takes 30-90 s.

**Dictation.** `dictation` capability (declare `{dictation: {}}`). A round mic button sits in the bottom-right corner of whichever text box (any editable `textarea`) has focus; clicking it calls `start()` straight from the click. The live guess shows under the box; settled phrases go in at the caret (or at the end if the box has lost focus) through the box's own input handler, so they save like typing. It follows the box across re-renders. `not_granted` or `unavailable` hides the mic for the page load; other failures show a short message. Nothing is stored beyond the text the author keeps. Absent outside Chromium tabs and the desktop app's main window, and for viewers outside the organisation.

Tests: `tests/smoke.js` (coach with tools: tool results, escaping, Add, `tools_unavailable` fallback; dictation: no capability, focus, partial, final, a re-render while listening, stop, refusal) and `tests/runtime.js` (library search over database cards, no mic without the capability). Not tried against the real platform from this session: both need a person to click in the published test artifact (consent dialogs).
