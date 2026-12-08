# Install and test the report builder in Claude (Windows)

The report builder as an MCP App: Claude opens a report's builder beside the chat, and every change is saved in the
report's own folder, the same files the desktop app uses. This guide installs it in Claude Desktop on a Windows PC as
a desktop extension (an `.mcpb` bundle), and in Claude Code for the command line. How it works: `README.md` and
`../docs/adr/0004-mcp-app-third-host.md`.

Status, 4 December 2026: the bundle validates with the official tooling and passes a clean-folder test (unpacked
outside the repo, started the way Claude Desktop starts it, tools listed, pages read, a draft saved). It has not yet
been installed in a real Claude Desktop. Please report what you see, using the checklist below.

## 1. What you need

| For | Need |
|---|---|
| Installing a bundle you were given | Claude Desktop for Windows, recent. It runs extensions on its own built-in Node.js, so Node.js need not be installed. |
| Workspace reports (OT attack modules, manufacturing, ARTEX, power grid, Sandworm) | The Research folder, with each pack built: `<Research>\tools\report-builder\packs\<pack>\dist\report-builder.html` (or `stable.html`). The desktop app uses the same pages, so if it opens a workspace, the extension can too. |
| Building the bundle yourself | Node.js 20 or later with npm (`winget install OpenJS.NodeJS.LTS`), Python (`python` on the PATH) and the report-builder repo at `<Research>\tools\report-builder`. |
| Claude Code | Node.js 20 or later on the PATH (Claude Code runs `node` itself). |

## 2. Build the bundle (PowerShell)

Skip this if you were given a ready `.mcpb` file.

```powershell
cd "$env:USERPROFILE\Documents\Research\tools\report-builder\mcp"
$env:PYTHONUTF8 = "1"
npm ci
npm run pack
```

`npm run pack` builds the bridge, rebuilds the base template page (`python -I build.py base ""`), gathers the server,
its production packages and the desktop app's store code into `dist\bundle\`, validates `manifest.json` and packs it
with the official `mcpb` tool. The last lines name the file and its size, for example
`dist\tia-report-builder-0.1.0.mcpb`. No Python? `node pack.js --no-base-build` uses the base page already in
`packs\base\dist\`.

To check the bundle the way the tests do: `npm run test:bundle` (packs again, unpacks into a scratch folder, starts the
server from there, lists the tools, reads the pages).

The bundle carries the server, the bridge, the base template page and their packages (about 3.6 MB). It does not
carry the workspace packs or any research: those are read from your Research folder.

## 3. Install in Claude Desktop

Do not edit `claude_desktop_config.json`: the app rewrites it. Install through the app:

1. Double-click the `.mcpb` file, or drag it into Claude Desktop's Settings window, or go to **Settings > Extensions >
   Advanced settings > Install Extension…** and pick the file. (On newer builds Extensions sits under **Settings >
   Desktop app**, with **Manage** beside it.)
2. The install screen shows the extension and two settings. Both are optional:
   - **Research folder**: your Research folder, the one that holds `builder-packs\workspaces.json` (for example
     `C:\Users\you\Documents\Research`). Set it to open the workspaces. If you pick the `tools\report-builder`
     folder by mistake, the server finds the Research folder above it.
   - **Reports folder**: where standalone reports on the base template go, one subfolder each. Left empty, it is
     `Documents\Report Builder`, created when you make the first one.
3. Click **Install**, and make sure the extension is switched on.

If you change a setting later (Settings > Extensions > TIA Report Builder), Claude Desktop restarts the server.

## 4. Claude Code

Claude Code adds the server from the repo, with no bundle. In PowerShell (one line; `--scope user` makes it available
in every project):

```powershell
claude mcp add --env RB_RESEARCH="$env:USERPROFILE\Documents\Research" --transport stdio --scope user tia-report-builder -- node "$env:USERPROFILE\Documents\Research\tools\report-builder\mcp\server.js"
```

Run `npm ci` in `mcp\` once first (it builds `dist\bridge.js`). Add `--env RB_REPORTS="<folder>"` for a reports folder.
`claude mcp list` shows it, `claude mcp remove tia-report-builder` takes it away. Claude Code in a terminal shows the
tool's text answers, not the builder page itself: use Claude Desktop to work in the builder.

## 5. Open a report

Ask Claude in a new chat, for example:

- "What reports can you open in the report builder?" (Claude lists them)
- "Open the manufacturing report in the builder."
- "Start a new standalone report called q1-brief in the report builder."

Claude calls `open_report`, and the builder appears in the chat. With no report named, the builder shows the list to
pick from.

## 6. Test checklist

Tick each, and note anything odd (a screenshot helps):

- [ ] **Open a workspace.** "Open the manufacturing report in the builder": the builder appears with its cards and
      your drafts.
- [ ] **Edit and see the file change.** Add a section or change a line in the draft, wait a second, then look in
      `<Research>\working-drafts\2026-10-manufacturing-threat-report\builder\store\` (for example
      `drafts\main.json`): its time and content change.
- [ ] **Same report in the desktop app.** Open the manufacturing workspace in the desktop app: your edit is there.
      Edit there, open the report in Claude again: that edit is there too.
- [ ] **Standalone report.** "Start a new standalone report called test-report": the base template opens, and
      `Documents\Report Builder\test-report\builder\store\` (or your reports folder) appears.
- [ ] **Full screen.** Use the builder's full-screen control (or Claude's own) and come back.
- [ ] **Links.** Click a source link in a card: Claude asks to open it, then it opens in your browser.
- [ ] **Theme.** Switch Claude between light and dark: the builder follows (its own Settings menu can still switch).
- [ ] **Close and reopen.** Close the chat while an edit is fresh, reopen the report: nothing is lost.
- [ ] **A card in the chat.** "Show me card MFG-28 from the manufacturing report": a small card appears in the chat
      (type, quote, facts, source link); its link opens after Claude asks, and **Open in the builder** asks Claude to
      open the report (or says what to ask). "Show section <id> of the draft" does the same for a section.

## 7. Update

Build or get the new `.mcpb`, then install it the same way: it replaces the installed copy and keeps your settings.
If Claude Desktop says that version is already installed, raise `version` in `mcp/package.json` before `npm run pack`,
or remove the extension first (your report files are not touched). Workspace pages come from your Research folder, so
rebuilding a pack (`python -I build.py <pack> ""`) needs no new bundle: reopen the report.

## 8. Remove

Settings > Extensions > TIA Report Builder > Uninstall (or switch it off). Your reports stay where they are: removing
the extension deletes none of the `builder\store` folders.

## 9. Where files are written

| What | Where |
|---|---|
| A workspace's drafts, canvases, framework copy | `<Research>\<workspace folder>\builder\store\` (one JSON file per document), the same as the desktop app |
| A standalone report | `<reports folder>\<id>\builder\store\` (default `Documents\Report Builder\<id>\...`) |
| The extension itself | Claude Desktop's own extensions folder under `%APPDATA%\Claude` |
| Server log | `%APPDATA%\Claude\logs\mcp*.log` |

The server writes nothing else: no packs, no Research files outside `builder\store`, no settings files.

## 10. Troubleshooting

| Symptom | What to do |
|---|---|
| "Not built yet" for a workspace | Build its page: in `<Research>\tools\report-builder`, `$env:PYTHONUTF8="1"; python -I build.py <pack> ""` (packs: `ot-modules`, `manufacturing`, `artex`, `power-grid`, `sandworm`), or `python -I check_all.py ""` for all. Then open the report again. |
| Claude lists no reports | The Research folder is not set or is the wrong folder. Look in `%APPDATA%\Claude\logs\mcp*.log` for `no builder-packs/workspaces.json under the Research folder ...`, and fix the setting. |
| The extension does not start, or the log says `node` was not found | Settings > Extensions > Advanced settings: switch on **Use built-in Node.js for MCP**. With it off, Node.js 20 or later must be on the PATH. For Claude Code, install Node.js (`winget install OpenJS.NodeJS.LTS`) and open a new terminal. |
| `npm run pack` says no Python was found | Install Python, or run `node pack.js --no-base-build` (uses the base page already built). |
| Windows or Claude blocks the bundle | A file from the internet may carry a block: right-click > Properties > Unblock, or `Unblock-File .\tia-report-builder-0.1.0.mcpb`. A work account's policy can block extensions that are not on its allowlist (the bundle is not signed); ask the account's owner. |
| Claude answers in text but no builder appears | This Claude build may not show MCP Apps. Check Claude Desktop is up to date, and send the log. The text answer shows the server works. |
| The builder shows an error while loading | Note the message and send `%APPDATA%\Claude\logs\mcp*.log`. To see the page's own console: put `{"allowDevTools": true}` in `%APPDATA%\Claude\developer_settings.json`, restart Claude, press Ctrl+Alt+I. |

## 11. ChatGPT desktop app (Windows)

The same server, installed as an OpenAI plugin from this repo (spec #141). It runs only in the ChatGPT desktop app's
**local threads** (Codex merged into the desktop app in July 2026), not ChatGPT on the web or phone. Windows only for
now. The tracer (#142) was installed and used by hand on 8 December 2026; the full checklist is `CERTIFY-openai.md`.

You need: the ChatGPT desktop app for Windows signed in (Plus is enough), and Node.js 20 or later on the PATH
(`node --version` in PowerShell; `winget install OpenJS.NodeJS.LTS` if missing). The plugin runs the server with
`node`; unlike Claude Desktop, ChatGPT brings no Node of its own.

### Install the plugin from GitHub

1. Add this repo as a plugin marketplace. In PowerShell, with the Codex CLI (`npm i -g @openai/codex` if missing):
   `codex plugin marketplace add hmoodie-gif/report-builder` (to try a branch before it is merged, add `@<branch>`).
   The desktop app and the CLI share this setting.
2. Restart the ChatGPT desktop app. Open **Plugins**, find **Report Builder** (marked Desktop only) and click
   **Install**. The app may offer to run its **setup**: it lists your reports and explains where they are kept.
3. A **Report Builder** icon appears in the sidebar. Click it: it lists your reports, and opens one full screen when
   you click it. **New report** at the foot of the list makes an empty report and opens it.
4. Or start a **new local** thread (a chat that was already open before the install does not get the plugin's tools)
   and ask: "Open the AI Attack Framework report." It comes with the plugin: the whole builder with all 341 evidence
   cards, its plan and its full draft. The first open copies the plan and draft into
   `Documents\Report Builder\ai-attack-frameworks\builder\store\`; your changes stay there and are never overwritten.

### Where your work is kept

Every report is a folder in `Documents\Report Builder` (one per report). Its drafts, plan, edit record and Snapshots
are JSON files in its `builder\store\` folder, and exports go to its `exports\` folder, which ChatGPT opens for you
after an export. That folder is the master copy: ChatGPT keeps no copy of its own.

### How ChatGPT edits your drafts

Each report has an edit setting. **Suggest only** (the default): ChatGPT offers changes, and each one waits in the
builder with Accept and Dismiss. **Edit directly**: when you ask for a change, ChatGPT makes it, after keeping a
Snapshot of the whole draft; the builder's **ChatGPT edits** tab lists every change with why, and **Restore** puts the
draft back. Change the setting in that tab, or on the plugin's page in ChatGPT (**Plugins > Report Builder**, settings),
one line per report. ChatGPT never changes the setting itself.

### What ChatGPT can do in a local thread

Open a report (or list them), read a draft or the plan, search evidence cards, check a quote word for word, load
sources as new cards (every quote checked against the source text; a failed one is flagged, never dropped), sharpen
the plan, coach a section, give writing-craft and title ideas, review a draft against its plan, and suggest or make
edits under the setting above. "Show me card F-01" or "show the Impact section" shows a small view in the chat.

### Limits

- Desktop app only, local threads only, Windows only. Not ChatGPT on the web or phone.
- The page's own coach and Draft review buttons need a feature only Claude offers, so they are hidden in ChatGPT: ask
  in the chat instead ("coach this section", "review my draft").
- A report built from a Research folder (below) keeps its evidence in that folder's registers: ChatGPT can read its
  cards but adds cards only to reports made in the builder.
- No ATT&CK ID checks (on the backlog). To check ATT&CK IDs, add an ATT&CK MCP server to ChatGPT yourself, for example
  [CTI Butler](https://github.com/muchdogesec/ctibutler) or a similar one.

### Update and remove

To take a newer build: `codex plugin marketplace upgrade tia-report-builder`, then update or reinstall the plugin and
start a new thread. Each build raises the version in `mcp/package.json`, since the app keeps installed plugins by
version. To remove it, uninstall it under **Plugins**; your reports stay in `Documents\Report Builder`.

The repo's `.agents/plugins/marketplace.json` lists the plugin folder `openai-plugin/`, which `npm run pack:openai`
writes from the server source (the server bundled into one file, the bridge, the base page, the store code, the
example and the skills: `plugin-src/openai-skills/README.md`). Run it after any server, bridge, engine or skill change
and commit the folder; `npm test` fails while it is stale. The Claude marketplace (`.claude-plugin/marketplace.json`)
is unchanged; the ChatGPT app may list its Claude plugin too. Ignore that one in ChatGPT.

### Your Research workspaces (optional)

The plugin has no folder setting (a plugin's server takes no install-time settings). To open Research workspaces,
add the server from your own checkout instead: ChatGPT desktop app, **Settings > MCP servers > Add server**, type
**STDIO**, command `node`, arguments `C:\Users\<you>\Documents\Research\tools\report-builder\mcp\server.js`,
`--research`, `C:\Users\<you>\Documents\Research`, `--host`, `openai` (run `npm ci` in that `mcp` folder first).
Use either this or the plugin, not both at once, or each tool shows up twice.

### If something does not work

- **No Report Builder icon, or no tools in a chat:** start a new local thread; check `node --version` is 20 or later.
- **The builder does not show when you ask for a report:** open it from the sidebar icon instead, or update the
  ChatGPT app (showing a local server's view has changed between app versions). The tool's reply says the same.
- **An export did not open:** it is still saved; the message in the builder gives its path.

## Sources for the bundle format (checked 4 December 2026)

- MCPB manifest spec, `MANIFEST.md` in [modelcontextprotocol/mcpb](https://github.com/modelcontextprotocol/mcpb): manifest
  0.3 (stated current), `user_config` type `directory`, `${__dirname}`, `${user_config.KEY}`, `${DOCUMENTS}`.
- `@anthropic-ai/mcpb` 2.1.2 (npm, the CLI used by `npm run pack`): `getMcpConfigForManifest` leaves
  `${user_config.KEY}` unsubstituted when an optional setting is empty, which `lib/config.js` treats as unset.
- [Desktop extensions](https://www.anthropic.com/engineering/desktop-extensions) (Anthropic): double-click or drag to
  install.
- [Getting started with local MCP servers on Claude Desktop](https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop):
  Install Extension under Advanced settings; Claude Desktop includes a built-in Node.js.
- [MCP debugging guide](https://modelcontextprotocol.io/docs/tools/debugging): Windows logs in `%APPDATA%\Claude\logs`,
  `developer_settings.json` for DevTools.
- [Claude Code MCP docs](https://code.claude.com/docs/en/mcp): `claude mcp add` syntax and the `--` separator.
