# TIA Report Builder (desktop)

One window for every research item's builder. A top bar has **Home** and a tab for each open workspace. Home lists the workspaces from `<Research>/builder-packs/workspaces.json` (else the older `../workspaces.json`) with their build status, drafts and last edit, and has Open, Rebuild and Open folder for each.

## Run it

```powershell
cd <Research folder>\tools\report-builder\desktop
npm install      # once
npm start
```

Installer (per-user, no admin rights): `npm run dist` writes `release\TIA Report Builder Setup <version>.exe`. The installed app looks for the Research folder at `Documents\Research`; File → Choose the Research folder changes it.

Test (starts the app on a scratch store, checks saving, live outside edits, separate storage per workspace, ATT&CK lookups and the imported drafts, then quits; nothing is written to the research folders):

```powershell
npm test                          # add $env:RB_TEST_CLAUDE = "1" first to include one short Claude answer
```

In a cloud session (Linux, running as root, no display) plain `npm test` stops with "Running as root without --no-sandbox is not supported" and "no results". Build the packs first (`python3 -I check_all.py ""` in the report-builder folder, because the app opens each pack's `dist/stable.html`), then run:

```bash
cd desktop && ELECTRON_DISABLE_SANDBOX=1 xvfb-run -a npm test
```

Expected there: every check passes (the two ATT&CK server checks went with the feature on 2026-12-08). Any failure is real.

## Where things live

| What | Where |
|---|---|
| A workspace's page | `<pack folder>/dist/stable.html` (the pack found as `packpaths.py` finds it: `packs/`, `RB_PACK_DIRS`, `<Research>/builder-packs/`): the last build that passed `check_all.py`, or that Rebuild made. A build in progress (`report-builder.html`) never reaches the app until it passes |
| Its drafts, canvases and framework copy | `<research item>/builder/store/`: one JSON file per document, the same layout as the artifact database (`../DATA-MODEL.md`). Tracked in git, like the rest of the research |
| Its images | `<research item>/builder/assets/` |
| Exports (Export draft, Download .md) | a save dialog, starting in `<research item>/exports/` |
| App settings (Research folder, fonts) | `%APPDATA%\TIA Report Builder\settings.json` |
| Per-viewer view state (panel width, folded sections) | the workspace's own browser storage partition (`persist:ws-<id>`) |

A Claude session can edit a draft by writing its JSON file in `builder/store/`; an open page picks the change up live.

## How the page talks to the app

The engine is unchanged between claude.ai and the desktop: it uses `window.claude.use(name)` everywhere. In the desktop, `preload.js` gives the page `window.__rbHost`, and `rbHostClaude()` in `engine/template.html` turns that into the same API:

| Capability | Desktop version |
|---|---|
| `db` | `lib/store.js`: JSON files, atomic writes, 256 KiB per document, file watching |
| `sample` | `lib/claude.js`: `claude -p` through the Claude Code login on this PC, with no tools, no MCP and no settings, in an empty folder; text streams to the page |
| `mcp` | `lib/mcp.js`: the servers in the Research folder's `.mcp.json`, over stdio. Unused since ATT&CK ID checks were taken out (2026-12-08, `BACKLOG.md`) |
| `downloads`, `assets`, `user` | save dialogs, files in `builder/assets`, always allowed to write |
| `dictation` | `lib/dictation.js`: Windows' own speech recogniser (System.Speech, en-US, offline). The mic shows on the box you are writing in; words go in as typed. Nothing is recorded or kept. Win + H voice typing also works in any box |

## Adding a workspace

Add an entry to `<Research>/builder-packs/workspaces.json` (`id`, `title`, `folder`, `kind: "builder"` with a `pack`, or `kind: "page"` with a `page` file), and a `drafts` list if the item has Markdown drafts to load. Then `python -I ../import_draft.py <id>` (it never overwrites an existing store without `--force`).

Why Electron, and what the alternatives would give: `ALTERNATIVES.md`.
