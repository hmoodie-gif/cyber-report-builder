# Backlog

Work agreed for later. Each item says what is wrong, what is in place meanwhile, and what done looks like.

## ATT&CK ID checks (taken out 2026-12-08)

**Why.** Heath, 8 December 2026: take the ATT&CK ID check out of the feature set and the release; build it out later if wanted.

**What went.** The Check ATT&CK IDs button and panel on each section (`engine/template.html`), the page's use of the artifact `mcp` capability, the pack `attack` block (`validate_pack.py` now warns that it is ignored; Heath's OT pack still carries one), the MCP App's `mcp.listTools` / `mcp.callTool` ops and their tests, the smoke test's `--attack` steps, and the docs that pointed at a server (CTI Butler was the suggested option). `desktop/lib/mcp.js` stays, unused, with the paused desktop app. The code is in git history: main at 4e913ff (8 December 2026) still has it.

**Done when.** Heath decides to bring it back: pick the server (his own ATT&CK toolkit, CTI Butler through a wrapper, or another ATT&CK MCP server), restore the button against that server's tools, document it as an optional prerequisite, and test it in the Claude desktop app.

## Flow, the Framework tab's third step (taken out 2026-12-08)

**Why.** Heath, 8 December 2026: take Flow out for now and stop working on it. The Framework tab goes Why / Hypothesis, Sections, Review.

**Meanwhile.** The step is hidden, not deleted (`flowOn()` and `plSteps()` in `engine/template.html`). Its code, its document (`meta/flow`) and its tests stay: the tests switch it on with `window.__RB_FLOW__ = true`, and anyone can see it again in a browser with `localStorage.setItem('rb-flow', '1')`. With Flow off, Review leaves out the two checks only Flow could answer (counters not dealt with, a section that supports nothing yet). Links already made in Flow are kept and still count as evidence gathered.

**Done when.** Heath picks it up again and decides what Flow should be; then remove the switch, put the checks back and update PLAN-framework-flow.md.

## Image upload (switched off 2026-12-02)

**Problem.** Images uploaded in the desktop app get ids like `a1b2c3…` (`desktop/main.js`, `assets.upload`), but the engine's Markdown renderer only recognises claude.ai asset ids, 32 hex characters (`inl()` in `engine/template.html`: `/_blob/[0-9a-f]{32}`). An image exported from a section and pasted into the framework, or any Markdown that carries it, shows as raw text. Found in the code review of 2 December 2026.

**Meanwhile.** `IMAGE_UPLOAD = false` in `engine/template.html`: no page offers the upload button. Images already in a draft still show. The desktop host still answers `assets.upload`, and uploaded files are served with a CSP sandbox.

**Done when.**
- One id format for desktop and claude.ai uploads, or a renderer that accepts both (the desktop serves `[A-Za-z0-9_-]{1,80}`).
- An image survives the round trip: upload, export to Markdown, paste into the framework, render.
- `IMAGE_UPLOAD` back to true, every pack rebuilt and tested (`check_all.py`), and `npm test` in `desktop/` passes.
