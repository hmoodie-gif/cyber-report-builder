# TIA Report Builder: dedicated session

This folder is the home of the TIA report builder. Open Claude with this folder as the working directory to work on the builder itself. The repo-wide rules in `../../CLAUDE.md` still apply (ATT&CK lookups, quoted evidence, TIA report style, no force-push).

## What lives where

- One engine (`engine/template.html`), one pack per report (`<name>/pack.json` + `extract.py`). A change to the engine or `build.py` reaches every pack; a change to a pack touches only that report.
- `packs/base` is the base template (`"runtime": true`): no folder, no baked-in cards. A builder made from it loads its evidence from its own artifact database (`DATA-MODEL.md`, "Runtime pack"; `engine/base-guide.md` is the note embedded in the page for a Claude session). Prefer it for a new report unless the evidence must be re-extracted from registers.
- **Where packs live (since 2026-12-08, #74, Heath's decision):** this repo ships only `packs/base` and `packs/artex` (the AI attack frameworks builder, the public pack that comes with the release; its evidence is in `packs/artex/evidence/`, copied from `<Research>/artex/` on 2026-12-08, so it builds with no Research folder; that copy is what the pack reads). Heath's private packs (manufacturing, ot-modules, power-grid, sandworm, parked fridge-attacks) live in the Research repo's `builder-packs/`; never add a private report's pack to this repo. `packpaths.py` is the one place packs are found: `packs/`, then `RB_PACK_DIRS`, then `<Research>/builder-packs/` (`RB_RESEARCH`, or this folder sitting at `<Research>/tools/report-builder`); `desktop/lib/workspaces.js` mirrors it. Folder packs read their report's own files and never write to them; a moved pack finds the Research folder from where it sits and engine helpers through `RB_BUILDER` (`PACK-SPEC.md`).
- **Desktop app (since 2026-11-25, Heath's decision):** `desktop/` (Electron) opens every workspace listed in `<Research>/builder-packs/workspaces.json` (the older `workspaces.json` here is read when that is missing, until #63). A workspace's drafts, canvases and framework copy live in its research folder, `<item>/builder/store/` (one JSON file per document, same layout as the artifact database), images in `<item>/builder/assets/`. This replaces the old rule that report folders keep no builder files. `import_draft.py` loads an item's Markdown drafts into its store (never overwrites without `--force`). Docs: `desktop/README.md`; why Electron: `desktop/ALTERNATIVES.md`.
- Builders (25 Nov 2026): OT attack modules, manufacturing, ARTEX, power grid four gaps, Sandworm consequence modelling, and the base template. fridge-attacks stays parked in `<Research>/builder-packs/archive/`. The OT pack falls back to `<Research>/builder-packs/ot-modules/data-snapshot.json` (git-ignored, the last good build) while corpus rows from the laptop are missing; the build says so.
- **ChatGPT desktop app (#141, tracer #142):** `openai-plugin/` is the OpenAI plugin (portable `plugin.json`, `mcp.json` with a local stdio server), written by `npm run pack:openai` in `mcp/` and committed because it installs from GitHub through `.agents/plugins/marketplace.json`. Rerun it after any server, bridge, engine or skill change; `npm test` fails while it is stale. The server runs there with `RB_HOST=openai` (sidebar entrypoint `report_library`, settings page tools, ChatGPT wording, no artifact links). Its report skills are `plugin-src/openai-skills/` (they use the server's tools); the three writing skills are shared from `plugin/skills/` (ADR 0014). Steps: `mcp/INSTALL.md` §11; checklist `CERTIFY-openai.md` (#149).
- **Cloud sessions:** the clone sits beside the Research repo, so `scripts/cloud-setup.sh` (SessionStart hook in `.claude/settings.json`) adds a worktree at `<Research>/tools/report-builder`; build and test there (or set `RB_RESEARCH=<Research>` and work in the clone). Silent when Research is not beside the clone.
- Docs: `README.md` (build, test, add a report), `PACK-SPEC.md`, `DATA-MODEL.md`, `ELEMENTS.md` (element roles), and the plans (`PLAN.md`, `PLAN-claude-features.md`, `PLAN-canvas.md`, `PLAN-framework.md`, `PLAN-ui-elements.md`: all built; `PLAN-desktop-and-workspaces.md`: built, writing model included on 2026-11-27; the approved example is `mockups/writing-model.html`).
- New report: use the `report-builder-pack` skill. The public copy is this repo's `.claude/skills/report-builder-pack/` (works from a plain clone); Heath's private-pack copy stays in the Research repo's `.claude/skills/`.
- **What a public install carries (Heath, 2026-12-08):** everything except the paused Electron app and Install as app: the plugin (builder, `open-example` with the Artex example's evidence, plan, draft and full source text, the three public `report-writing*` skills), the Python pack tools and `report-builder-pack`, and the MCP App as an optional GitHub install. ATT&CK ID checks were taken out of the builder on 2026-12-08 (Heath; on `BACKLOG.md`): no button, the pack `attack` block is ignored, the MCP App has no `mcp.*` ops. The example's plan and draft are `packs/artex/example/store/` (cleaned of reviewer notes and names); `plugin_build.py` regenerates the plugin's copies.

## Design

- Builder design work uses only the **Report Builder Console** design system. Its source is local (`design-system/` and `engine/design-console.css`) until it is republished from this account; the old-account artifact (Rq4qe4bmX2A8bUED4EgXAw) no longer opens. Never apply the organisation's default design system to a builder: name Report Builder Console explicitly in any design request. The builder is an internal tool, not a brand surface.
- The code source is `engine/design-console.css`; `design-system/project/` holds the design system's files (tokens, README, component previews) as published. Change a value in both, then republish the design system with `root: design-system`.
- A pack opts in with `"design": "console"` in `pack.json`: every pack does since 2026-11-25 (Heath moved manufacturing over). Every card type names a role (`ELEMENTS.md`); its glyph comes from the role unless the pack names one. Dark on every load; the Settings menu (far top right, after Export draft) switches theme, and future settings go there.
- The ten element colours are under review: see the Friday 27 Nov colour and element alignment session in Heath's tasks before changing them.

## Working rules

- After any engine change, rebuild **every** pack and test each: `python -I check_all.py <fonts dir>` does it (smoke test per built pack, compared with `tests/out/<pack>-last-good.txt`; the no-sideways-scroll test `tests/run_overflow.py` at 1366 and 1920 px; `tests/run_runtime.py` for the base template). `tests/smoke_debug.py <pack>` maps a smoke failure to its line. Then `npm test` in `desktop/`. Don't ship an engine change checked against one pack.
- Data a runtime builder reads from its database is untrusted: anything new that reaches HTML, CSS or a link from `pack/manifest`, `cards/*` or `tables/*` goes through `rtManifest`/`rtCard`/`rtTable` first.
- Build: `python -I build.py <pack> <fonts dir>` (the fonts argument is ignored: the Console design's IBM Plex Sans Condensed and IBM Plex Mono are bundled in `engine/fonts/` and inlined into every page, so a page loads nothing from the network, #76). `dist/` is git-ignored.
- Heath works desktop-only from 2026-11-25: builders are no longer published as artifacts by default (the engine still runs as one). Publishing or changing a published artifact needs Heath's yes first. Jira keys are optional and no longer used. The old standing exception (republish the base template's test artifact 3tpL… after each passing build) lapsed with the old account (2026-11-27). Each pack keeps its own storage prefix and store, so drafts never cross packs.
- Draft text and coach output belong to the report, not the builder. Coach output is browser-only and is never saved.
- **This folder is its own repo** (public, https://github.com/hmoodie-gif/report-builder, since 2026-12-08; earlier history is in the private archive hmoodie-gif/tia-report-builder). It stays cloned at `<Research>/tools/report-builder` because packs and the desktop app read `../../`. The Research repo ignores it. Commit here with clear messages; push only when Heath asks; never force-push.

## Agent skills

Matt Pocock's engineering and productivity skills are committed in `.claude/skills/` (source, version and how to update: `.claude/skills/README.md`). Use his process for speccing, building and releasing: `/grill-with-docs` → `/to-spec` → `/to-tickets` → `/implement` → `/retro`.

### Issue tracker

GitHub Issues on hmoodie-gif/report-builder (cloud sessions use `gh api` REST calls). See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root, created when the first term or decision is settled. See `docs/agents/domain.md`.
