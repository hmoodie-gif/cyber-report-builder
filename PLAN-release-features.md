# Report builder: the remaining release features

Asked for 2026-12-04 (Heath, Brisbane): write up every remaining planned feature on the living plan so another agent can build it, with Matt Pocock's process (`/grill-with-docs` → `/to-spec` → `/to-tickets`). Nothing here is built yet.

**Scope.** Every plan row that is not shipped, not in Backlog, and not already ticketed under the MCP App spec (#31, tickets #32 to #37), the framework flow spec (#9, tickets #14 to #19) or the chores (#27 to #30). That leaves F33, F36, F37, F42 to F53, F60 to F67 and F74 to F76.

**How the grilling ran.** Heath asked for this to run without him, so the grilling was done by Claude against the code, the plan and project memory. Every call below is a recommendation Heath has not yet confirmed. Each is marked **Check** where it changes what the release is, and the specs and tickets say which call they rest on, so a changed answer points straight at the tickets to edit.

## The specs

| Spec | Issue | Plan rows | Tickets |
|---|---|---|---|
| Sources you can check: quote check, references, add from URL or PDF | #43 | F42, F43, F60 | 5: #44 to #48 |
| The evidence model: versions, schema, CSV import, grading, frameworks | #49 | F45, F46, F47, F65 | 5: #50 to #54 |
| Report output: one export model, HTML, PDF, Word, indicators, ATT&CK, snapshots | #55 | F61, F62, F63, F64 | 6: #56 to #61 |
| The desktop app for anyone: reports on Home, trust, installer, backup | #62 | F48, F49, F50, F67 | 5: #63 to #67 |
| House style and Claude: style settings, neutral skills, coach setup, mapping skill | #68 | F33, F44, F66, F74 | 4: #69 to #72 |
| Release readiness: packs out, example report, offline fonts, tests, toolchain, CI, versions | #73 | F36, F37, F51, F52, F53, F76 | 7: #74 to #80 |
| Engine in modules (after release) | #81 | F75 | 5: #82 to #86 |

Each plan row links its issue on the living plan. Every ticket is labelled `ready-for-agent`, is a sub-issue of its spec, and has native "blocked by" links.

## Calls made (for Heath to check)

### Naming and voice

1. **Check. Neutral product name.** The app, window title and header mark say "Report Builder" by default; the header mark and author name come from the style settings (call 8). TIA stays only in NOTICE and in Heath's own packs' settings. *Why:* the audience is any CTI team; a TIA mark in their reports is wrong for them. *If Heath wants TIA kept:* only the defaults in the style ticket change.
2. **Check. Example report subject:** the CISA advisory on Volt Typhoon (AA24-038A, February 2024) and the other US government advisories it cites. *Why:* US federal government works are public domain, so the source text and the quotes can ship in the repo with no licence question. It is OT-relevant without overlapping Heath's private Sandworm or power grid reports. *Alternative:* any CISA or NCSC advisory; only the example pack ticket changes.
3. **Check. Platforms:** the first release builds a Windows installer only. The code stays portable (no Windows-only paths), and macOS and Linux run from source. *Why:* Heath can test only on Windows; an unsigned macOS build would fail Gatekeeper anyway.

### Sources and checking

4. **A Source is a first-class record per report**, stored as `sources/<citekey>` (title, publisher, date, URL, accessed date, licence note) with its text, when the analyst has it, in `sourcetext/<citekey>` documents (chunked by location when over the store's 256 KiB limit). The text uses the Research corpus convention: `<!-- page: N -->` and `<!-- section: N | heading -->` markers. *Why:* both the quote check (F42) and the references list (F43) need the same record, and the convention is already proven in the private corpus tools.
5. **One quote matcher, in JavaScript, shared by the page and the MCP server**, with the matching rule ported from the Research tool `cti_add_source.py` (NFKC, link targets and HTML removed, soft hyphens removed, lower case, only letters and digits kept, an ellipsis splits the quote into parts that must all match in order). A shared JSON file of test vectors lets the private Python tool be held to the same rule. *Why:* the page, the desktop app and the MCP server all run JavaScript; one rule avoids "verified here, not there". #35's check-a-citation tool calls it.
6. **The quote check suggests, never removes.** Results are *verified*, *found at another location* (with where), *not found*, or *no source text*. Nothing blocks an export; the pre-export check lists problems and the analyst decides.
7. **Fetching a URL or reading a PDF happens in the host (desktop app or MCP server), never in the page**, and only on an explicit action. In a claude.ai artifact the buttons are hidden. *Why:* the page has no network or file access by design, and evidence text is untrusted.

### Style and Claude

8. **Style settings per report, defaulted from an app-wide style:** author name (organisation or none), voice (third person "the organisation" or "we"), language variant (en-AU default for Heath, en-US for a new install), date format, uncertainty scale (FIRST CTI SIG by default), header mark. Every Claude prompt is built by one helper that reads them. Heath's private packs set the TIA style in their pack.json.
9. **Writing skills ship neutral under Apache-2.0**, reading the same style; TIA's voice becomes a style profile kept in the private Research repo.
10. **Coach without Claude Code:** a setup panel explains what is missing; an Anthropic API key can be stored with the OS keychain (Electron `safeStorage`), never in the store or the page. Default model: the current Sonnet model, checked against the Claude API docs when built. The key never reaches the page.

### Evidence model

11. **Every stored document carries a format version** (`v`, an integer), and each document kind has an ordered list of pure migrations. A document newer than the page knows opens read-only with a message. Today's documents count as version 1. *Why:* F47; also a prerequisite for report bundles (F67) and outside contributors changing shapes.
12. **JSON Schema (2020-12) is the published contract** for the pack manifest, card, table and draft, in a `schema/` folder. The page keeps its own fast checks (`rtCard` and friends); a parity test runs the same fixtures through the schema, `validate_pack.py` and the page and fails if they disagree. Import errors list every skipped card and why, and can be downloaded.
13. **CSV (and TSV) import only** in this round, into a runtime (base template) report, with a column-mapping step that is saved for the next import. Excel users save as CSV. STIX, MISP and Zotero imports stay ideas.
14. **Confidence and source reliability** are optional card fields. Reliability uses the Admiralty code (A to F, 1 to 6) by default; confidence uses the report's uncertainty scale (call 8). Both scales are settings.
15. **ATT&CK becomes one entry in a list of frameworks** (`PACK.frameworks`), each with an ID pattern, a label and an optional check server. Only ATT&CK ships configured. *Why:* F65 asks for frameworks beyond ATT&CK; generalising the mechanism is the release work, adding D3FEND or others is configuration.

### Output

16. **One export model.** The draft is turned once into a neutral document model (headings, paragraphs, quotes, lists, tables, images, citations, appendices); Markdown, HTML, Word and print all render from it. Today's Markdown export is rebuilt on it first with no visible change. *Why:* F61, F63, F64 and F43 would otherwise each touch four exporters.
17. **Word export is written by the engine itself** (a small WordprocessingML writer covering what the model holds), not a library, so it works in every host including the artifact runtime. PDF is the host's print-to-PDF (desktop `printToPDF`; elsewhere the browser's print with the print stylesheet).
18. **Indicators are defanged in exports by default** (a setting), never in stored text. A URL in draft text that resolves to a Source is a citation, not an indicator. Card `links` stay live.
19. **ATT&CK names in the technique table come only from the ATT&CK check server.** Without it the table shows IDs with "names not checked". Never recalled (repo rule).
20. **Snapshots** are named, stored per draft (`snapshots/<draftId>~<n>`), capped at 50 per draft; restoring first snapshots the current state.

### Desktop

21. **A user config file replaces `workspaces.json`** for anyone but Heath: `reports.json` in the app's data folder. Heath's Research checkout becomes a "linked folder" entry that keeps reading its `workspaces.json`, so his setup keeps working.
22. **A new report from Home is a runtime (base template) report** in a folder the analyst picks: `<folder>/builder/store`, `<folder>/builder/assets`. Remove forgets the report on Home and never deletes files.
23. **Trust is asked once per folder** that can run code (an `extract.py`, an `.mcp.json`, or a page that calls Claude), keyed by path and a hash of those files; a changed file asks again. An untrusted folder opens with build, MCP servers and Claude switched off.
24. **The installer ships the engine and a prebuilt base template**, so runtime reports need neither Python nor a source checkout. Folder packs (`extract.py`) stay a developer feature that needs Python; Rebuild explains when it is missing.
25. **A report bundle** is a zip (`.rbreport`) of the store, assets and a manifest with format versions. Import goes into a new folder and never overwrites.

### Release

26. **Heath's five packs move to the Research repo** (`Research/builder-packs/`), and the builder reads extra pack folders from the user config and an environment variable for scripts. `check_all.py` builds them when present and says when they are skipped.
27. **Fonts are bundled** (IBM Plex Sans Condensed and Mono, SIL OFL 1.1), with their licence in NOTICE. Nothing is fetched on page load. A `PRIVACY.md` says what leaves the machine: Claude requests (only when the analyst asks), URL fetches (only when asked), nothing else; no telemetry.
28. **Toolchain:** Python 3.11 or later, Node 20 LTS, pinned with `.python-version`, `.nvmrc` and `engines`. Tests use Playwright's Chromium, not a system Chrome. README commands for PowerShell and bash.
29. **CI on GitHub Actions** (Windows and Ubuntu) runs `check_all.py` on the shipped packs and the desktop tests. Private packs are skipped when absent.
30. **Versions:** SemVer for the app; formats carry their own integer versions (call 11). `CHANGELOG.md` in Keep a Changelog form. Issue and PR templates under `.github/`.
31. **Engine split after release, expand and contract.** `build.py` inlines ordered `engine/src/*.js` modules into the one page, so the output stays a single HTML file; modules move in batches; `// @ts-check` with JSDoc and ESLint guard them.

## Open questions left for later

- How outsiders get ATT&CK data for the check (the toolkit lives in the private Research repo). Not a plan row; the button stays hidden without a server. Worth a plan row of its own.
- Republishing the Report Builder Console design system from this account (M4 note); needs Heath's yes to publish.
