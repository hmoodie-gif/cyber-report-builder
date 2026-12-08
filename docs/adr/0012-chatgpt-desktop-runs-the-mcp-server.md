# In ChatGPT the builder is our MCP server opened from the sidebar, with the report folder as the master

Status: accepted, 8 December 2026 (milestone M6, after M0). Heath: an analyst uses either Claude or ChatGPT, and the local report folder the analyst picks is the master copy in every app (Claude included, whatever the host); Windows only for now (ChatGPT Plus). Research: `docs/research/openai-chatgpt-codex.md`.

OpenAI has no artifact, artifact database or Install as app, so ADR 0011's shape cannot be copied. What OpenAI does have is the MCP Apps standard our `mcp/` server already serves (ADR 0004), local stdio servers in the ChatGPT desktop app's local threads (Codex merged into it in July 2026), and OpenAI MCP Extensions that let a plugin's app open from the sidebar without the model.

**The ChatGPT desktop app is one more MCP host for the same server, not a new product.** The same `mcp/` server, page, bridge and store run there. The bridge already speaks the standard bridge; it gains the few OpenAI extension messages it needs (display mode hints, entrypoints, settings) as plain JSON-RPC behind feature checks, so Claude Desktop is unchanged.

**The report folder is the master copy in ChatGPT.** The server keeps each report's Drafts, Framework and Canvases in `<item>/builder/store/`, as for the desktop app and the MCP App in Claude. An analyst works in one app or the other, so there is no sync or move between a Claude Builder artifact and a folder in M6.

**The Sidebar app replaces opening the artifact.** A global entrypoint ("Report Builder") lists the reports the server knows and opens one full screen. Small tasks keep the inline views (show_card, show_section), so the routing rule holds: "open a report" goes full screen, small tasks stay in the chat.

**ChatGPT edits under the same Claude edit setting.** The setting is shown on the plugin's settings page through OpenAI structured settings and stored per report in the store. Suggest only is the default (suggest_edit, as today). Edit directly goes through a server tool that writes a Snapshot of the Draft first and returns the diff; the page's own outside-change Snapshot still applies.

**Released as a desktop-only OpenAI plugin from the same repo.** Skills are kept once, in provider-neutral wording, and built into both the Claude plugin and the OpenAI plugin (`plugin.json` with `extensions.com.openai`, `mcp.json` with a stdio server under `${PLUGIN_ROOT}`). Users install it from GitHub through a marketplace file; OpenAI's public directory takes local servers only from approved partners, so that is a later application.

## Considered Options

- **Host the server (HTTPS) for ChatGPT web and mobile.** Reaches every OpenAI surface, but means running a service holding analysts' reports, auth, and a privacy story; contrary to the local-first release. Later, if there is demand.
- **Secure MCP Tunnel to the PC's server.** Lets ChatGPT web reach a local server, but needs a Platform organisation with Tunnels permissions and a second process kept running. A power-user note in the docs, not the install path.
- **Widget state or the frame's `localStorage` as the store.** Per instance and tied to an origin that changes with the server URL; OpenAI says not to use it as the source of truth.
- **WebMCP tools registered by the page for the model to edit drafts.** Desktop only and needs the app open; server tools work whether or not the view is open.
- **A separate OpenAI copy of each skill.** Quick, but two copies drift.

## Consequences

- Nothing ships until a real ChatGPT desktop app shows the view from the local server: Codex Desktop's MCP Apps rendering regressed several times in 2026.
- Coach and the review buttons stay off in ChatGPT (no sampling); they are chat skills already since M0.
- The `.mcpb` and the OpenAI plugin carry the same server; the release workflow builds both from a tag.
- Codex CLI gets the tools with no UI, which needs no work.
