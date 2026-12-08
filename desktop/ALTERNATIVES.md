# The desktop app's base: Electron, and what switching would give you

Written 2026-11-25 for Heath. The app is built on **Electron 45** (`desktop/`). This note says what each other base would give you, what it would cost, and when it would be worth switching. Short version: stay on Electron unless the install size or memory use starts to bother you, and then Tauri is the one to look at.

## What the app needs from its base

These needs decide which base fits:

1. **Run the builder pages exactly as they are.** The engine is a single 4,000-line HTML page, tested in headless Chrome (`check_all.py`, `run_overflow.py`).
2. **Give each workspace its own browser storage and its own page** (partitions), all in one window with a top bar.
3. **Start local programs:** Python for `build.py`, the ATT&CK MCP server over stdio, and the `claude` command for Claude.
4. **Read and write the Research folder,** and notice when files change outside the app (a Claude session, git).
5. **A Windows installer** that needs no admin rights.

## The options

| | Electron (now) | Tauri 2 | pywebview | Browser + local server | Progressive web app |
|---|---|---|---|---|---|
| Rendering engine | Its own Chromium, same as the tests | WebView2 (Edge's Chromium, already on Windows 11) | WebView2 on Windows | Your browser | Your browser |
| App language | JavaScript (Node) | Rust, plus JavaScript in the page | Python | Python | JavaScript only |
| Installer size | ~100 MB | ~5–10 MB | ~15–30 MB (with Python) or needs Python installed | nothing to install beyond Python | nothing |
| Memory with three workspaces open | ~400–600 MB | ~250–400 MB | similar to Tauri | your browser's | your browser's |
| Pages behave as in the tests | Yes, identical | Nearly: same engine family, different version and settings | Nearly | Yes in Chrome or Edge | Yes |
| Separate storage per workspace | Built in (partitions) | Per-window data folders; workable, more setup | Limited; one storage per app unless you run separate windows with separate profiles | One origin per workspace (different ports) | One origin, so the engine's storage prefixes would be the only separation |
| Start Python, MCP and `claude` | Easy (Node `child_process`) | Easy (Rust sidecars or shell plugin, with a permission list) | Easiest (it is Python) | Easy (it is Python) | Not possible from the page |
| File watching | Built in | Plugin | Python `watchdog` | Python `watchdog` | No |
| Auto-update and signing | Mature (electron-builder) | Mature (built-in updater) | Do it yourself | n/a | Automatic |
| Effort to switch from today | none | ~1–2 days: rewrite `main.js` and the stores in Rust or keep logic in a Node sidecar | ~1 day: port `main.js` to Python; partitions are the hard part | ~1 day; loses the single window and native dialogs | Most work and loses local programs |

## What each switch would give you

**Tauri 2.** A much smaller install (about a tenth) and lower memory, because it uses the WebView2 that Windows already has. Good security defaults: the page can only call commands you list. The costs: the app logic moves to Rust (or a Node sidecar, which gives back some of the size win); per-workspace storage takes more work than Electron's partitions; and the pages run on a different Chromium build from the one the tests use, so a layout or behaviour difference is possible and the tests would need a WebView2 run. **Worth it if** you want to share the app with others, or if 100 MB and the memory use start to matter.

**pywebview.** Everything in Python, the language the rest of the repo uses (`build.py`, `extract.py`, the ATT&CK toolkit), so the app could call the build and the store code directly instead of starting processes. The costs: weakest isolation between workspaces (the main thing you asked for), and packaging a Python app for Windows is fiddlier. **Worth it if** you want one language for everything and are happy with one workspace per window.

**A browser tab and a local server** (`python -m` something serving the pages and the store). No install at all, and it runs in Chrome exactly as the tests do. The costs: no single window with your own top bar (each workspace a tab), no native save dialogs, a server to start, and other programs on the PC can reach the local port unless it is locked down. **Worth it if** you want the lightest possible thing and do not mind browser tabs.

**A progressive web app.** Installs from the browser and updates itself. It cannot start Python, the ATT&CK server or `claude`, so it would lose Claude, ATT&CK lookups and rebuilds. **Not a fit** while the tool depends on local programs.

## Recommendation

Stay on Electron for now. It is the only base where the pages run on exactly the engine the tests use, partitions give each workspace its own storage for free, and starting Python, the ATT&CK server and `claude` is simple. Its costs are install size and memory, which matter little for one user on one PC.

Revisit when one of these becomes true: the app goes to other people (then Tauri, for size, updates and its permission model), or you want the app logic in Python next to the rest of the repo (then pywebview, accepting one workspace per window). The parts that would move are small: `main.js`, `lib/store.js`, `lib/mcp.js` and `lib/claude.js` (about 500 lines). The engine, the packs and the workspace stores would not change, because the page only talks to its host through `window.__rbHost`.
