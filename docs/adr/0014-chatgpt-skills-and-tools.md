# In ChatGPT the report skills work through server tools; only the writing skills are shared word for word

Status: accepted, 8 December 2026 (tickets #143, #144, #145, spec #141). Builds on ADR 0012.

ADR 0012 said each skill is kept once, in provider-neutral wording, and built into both plugins. Building it showed that only part of that holds. The three writing skills (`report-writing`, `report-writing-orchestrator`, `report-writing-review`) work on text alone, so one copy in `plugin/skills/` now serves both plugins: `mcp/pack-openai.js` copies them byte for byte, and their wording names no assistant. The skills that work on a report (open, new report, example, load evidence, edit, coach, craft, titles, framework) cannot share a body: in Claude their way in is a Builder artifact's database (`db_*` calls, documents by path); in ChatGPT there is no artifact, so their way in is this server's tools. They keep the same steps and rules, written twice: `plugin/skills/` for Claude, `plugin-src/openai-skills/` for ChatGPT, with a test that the ChatGPT copies name no Claude-only thing and only tools the server has.

To make that possible the server gained the tools those skills need, for both hosts: `read_plan`, `suggest_plan` (plan suggestions, never the plan), `add_cards` (cards into a standalone report, every quote checked against the source text, a failure flagged, never dropped), `get_edit_setting` and `apply_edit` (refused under Suggest only; under Edit directly a Snapshot first, then the draft, then the edit record entry, as DATA-MODEL.md "Claude edits" says). The sidebar app is one more tool, `report_library`, with the global entrypoint.

**No thread entrypoint.** A thread tab would show a second copy of the same report list beside one conversation; the sidebar opens any report full screen, and the inline card and section views already cover work inside a thread. Revisit if testers ask for the builder beside a chat.

**The settings page writes the same `meta/settings` the page writes.** One property per report (`edits_<id>`, Suggest only or Edit directly). The update tool is hidden from the model (`_meta.ui.visibility: ["app"]`), so the assistant can never change a report's setting itself; whether ChatGPT's settings page still calls it is a certification line.

**The host is a server flag, not a guess.** The ChatGPT plugin starts the server with `RB_HOST=openai`: the settings tools and capability appear, `open_report` never answers with a Claude artifact link, tool text and the page's words name ChatGPT, the page's coach is off, and an export opens through `openai/files/open` where the host offers it. Without the flag the server behaves as before in Claude.

## Considered Options

- **One skill body with host blocks** (`<!-- claude -->…<!-- openai -->` cut at build time). One file, but each skill would be two skills interleaved, harder to read and test than two short files; and it would change the Claude plugin's files during M0 certification.
- **Let the ChatGPT model write the store's JSON files directly** (local threads can touch the disk). No new tools, but no quote checks, no Snapshot guarantee, and the folder may sit outside the thread's workspace.

## Consequences

- A rule changed in a Claude report skill must be changed in its ChatGPT copy (`plugin-src/openai-skills/README.md` says so).
- Claude Desktop's MCP App gets `apply_edit`, `read_plan`, `suggest_plan`, `add_cards` and `report_library` too; nothing it had changes.
