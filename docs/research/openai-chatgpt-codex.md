# The report builder in OpenAI's products: what plugs in and what does not

Researched 8 December 2026 for milestone M6 (Codex desktop app / OpenAI platform, after M0). Every claim names the page it came from; pages were read on the dates shown by the fetch (late November to 7 December 2026). Re-check before building: these products changed monthly in 2026.

## Bottom line

- **The ChatGPT desktop app is the target.** Codex and ChatGPT became one desktop app in July 2026 ("ChatGPT Work", with "local threads" that run on the PC; the old app became "ChatGPT Classic") [mjtsai 2026-07-10]. Its local threads share Codex's MCP configuration and run local stdio servers [learn.chatgpt.com/docs/extend/mcp].
- **Our `mcp/` server should plug in as it is.** ChatGPT implements the MCP Apps standard bridge our view uses: `ui/initialize`, tool input and result notifications, `tools/call`, `ui/message`, `ui/update-model-context` [developers.openai.com/apps-sdk/mcp-apps-in-chatgpt]. Our model tools are plain MCP tools.
- **Unverified and the first thing to test:** whether the desktop app renders an MCP App from a *local stdio* server today. Codex Desktop rendering was reported broken and fixed several times between May and September 2026 (openai/codex #21019, #28900, #36765); no OpenAI statement confirms it works now. MCPJam's catalog says Codex "does not render MCP apps" but marks that as assumed, unverified.
- **ChatGPT on the web is not plug and play.** It reaches only a public HTTPS endpoint or a Secure MCP Tunnel [developers.openai.com/plugins/deploy/connect-chatgpt]. The tunnel needs a `tunnel-client` process kept running and a Platform organisation with Tunnels permissions [developers.openai.com/api/docs/guides/secure-mcp-tunnels].
- **There is no artifact.** OpenAI's guide for moving a Claude plugin says "Live artifacts: not supported" [developers.openai.com/plugins/guides/submit-claude-plugin]. No hosted per-page database, no Install as app. The stand-in is an MCP App opened from the sidebar (below), with data kept by our server.

## Facts by area

### Plugins (the package)
- One plugin directory serves ChatGPT and Codex [developers.openai.com/plugins/concepts/plugins]. A plugin holds skills (`skills/<name>/SKILL.md`, same format as ours), MCP servers, and lifecycle hooks.
- Layouts: portable root `plugin.json` (identity fields plus `extensions.com.openai`: `interface`, `apps`, `hooks`, `onboardingSkill`), or the older `.codex-plugin/plugin.json`. MCP servers go in root `mcp.json` with an explicit transport `type`; "don't just rename `.mcp.json`" [developers.openai.com/codex/plugins/build].
- A local server is declared `"type": "stdio", "command": "node", "args": ["${PLUGIN_ROOT}/server/dist/index.js"], "cwd": "${PLUGIN_ROOT}"`; dependencies must ship inside the package. Such plugins show a **Desktop only** badge and "can only be installed from the ChatGPT desktop app", and can be used "only in threads that run locally" [developers.openai.com/plugins/deploy/desktop-only].
- From a Claude plugin: skills carry over as they are; commands and agents become skills; hooks, `userConfig`, `.mcp.json` and Claude-only wording do not carry over [submit-claude-plugin].
- Hooks work only in manually installed desktop plugins and bar a plugin from the public directory [codex/plugins/build].

### Install and distribution
- Without the directory: a `marketplace.json` in the repo (`.agents/plugins/marketplace.json`) or at `~/.agents/plugins/marketplace.json`; git sources (`"source": "url"` or `"git-subdir"` with a ref); `codex plugin marketplace add owner/repo`; then install from the desktop app's Plugins Directory [codex/plugins/build]. Signed archives are verified on remote install since CLI 0.174.0 (4 Dec 2026) [changelog].
- Public directory: every plugin goes through OpenAI review; plugins with a local MCP server are limited to approved partners, allowlisted by organisation ID first [desktop-only, submit-claude-plugin]. Identity verification and Apps Management access are required.
- Direct server config (no plugin): desktop app Settings → MCP servers → Add server, STDIO or Streamable HTTP; stored in `~/.codex/config.toml` [docs/extend/mcp].

### UI in the chat (MCP Apps + OpenAI extensions)
- Display modes: `inline` and `fullscreen`; no picture-in-picture. Declared early with `_meta["openai/ui"].availableDisplayModes` / `preferredDisplayMode` on the UI resource [openai/mcp-extensions docs/spec.md].
- **Entrypoints** (OpenAI MCP Extensions) let the user open an app without the model: `global` (sidebar, opens full screen; the tool must accept `{}`), `thread` (a tab beside one conversation, one instance per thread), `file` (opens files of a given extension; desktop only). Declared in the tool's `_meta["openai/ui"].entrypoints` [spec.md]. Global and thread work on desktop, the Work browser, iOS and Android; file entrypoints, file resources and opening local files are desktop only [spec.md, Platform Support].
- **Structured settings** (`openai/settings` capability, a read tool and an update tool) put native controls on the plugin's details page; "MCP Servers are responsible for persisting settings" [spec.md].
- Files: an app never gets raw paths; a file entrypoint gets an opaque URI, with `openai/resources/write` and ETags for saves; tool calls from it get the real path in `_meta["openai/resource"].path`. `openai/files` lets an app ask ChatGPT to open a local file the server names [spec.md].
- **WebMCP** (desktop only): the agent can call tools an expanded app registers through `document.modelContext`; ChatGPT does not support the SDK's `App.registerTool()` [spec.md].
- Widget state (`window.openai.setWidgetState`) is per rendered instance and "not the source of truth"; avoid `localStorage` for core state: the frame's origin (`mcp-endpoint-<hash>.web-sandbox.oaiusercontent.com`) changes with the server URL [developers.openai.com/plugins/build/chatgpt-ui]. A secondary write-up says app `localStorage` persists across desktop restarts [developersdigest], not confirmed by OpenAI.
- CSP: `_meta.ui.csp` `connectDomains`, `resourceDomains`, `frameDomains` [chatgpt-ui].
- No sampling and no host download request are documented for ChatGPT; `window.openai` adds `uploadFile`, `selectFiles`, `getFileDownloadUrl`, `requestModal` [chatgpt-ui].
- The extensions TypeScript SDK's app side asks for `@modelcontextprotocol/ext-apps@^1.7.5` with `@modelcontextprotocol/sdk@^1`; our bridge is on ext-apps 2.1.0 [openai/mcp-extensions typescript/README.md]. The extension messages are plain JSON-RPC, so the bridge can send them itself.

### Codex CLI
- Same `config.toml`, so it sees the server's tools; it has no UI surface for MCP Apps (tools only).

## What this means for the builder

| In Claude (M0) | In the ChatGPT desktop app |
|---|---|
| Builder artifact, opened from its link | Sidebar app (global entrypoint): list of reports, opens one full screen |
| Artifact database is the master; folder is backup | Report folder (`builder/store/`) is the master, served by `mcp/` |
| Install as app (desktop capability) | Not needed: the ChatGPT app is the app; the plugin adds the sidebar icon |
| Claude edits through the db, Claude edit setting, Snapshot | Same setting on the plugin's settings page; edits through server tools that Snapshot first |
| Skills in the Claude plugin | Same skills in an OpenAI plugin, provider-neutral wording |
| In-page coach via `sample` | None (no sampling); coaching and review stay as chat skills |
| Routing: "open a report" → artifact; small tasks → MCP view in chat | "open a report" → sidebar app (or full screen); small tasks → inline view |
| `.mcpb` / GitHub install | GitHub marketplace install; directory later, partner-only for local servers |

## Sources
- https://developers.openai.com/apps-sdk/mcp-apps-in-chatgpt
- https://developers.openai.com/plugins/concepts/plugins.md
- https://developers.openai.com/plugins/guides/submit-claude-plugin.md
- https://developers.openai.com/codex/plugins/build/
- https://developers.openai.com/plugins/deploy/desktop-only.md
- https://developers.openai.com/plugins/deploy/connect-chatgpt.md
- https://developers.openai.com/plugins/build/chatgpt-ui.md
- https://developers.openai.com/plugins/build/extensions
- https://github.com/openai/mcp-extensions/blob/main/docs/spec.md and typescript/README.md
- https://developers.openai.com/api/docs/guides/secure-mcp-tunnels.md
- https://learn.chatgpt.com/docs/extend/mcp and https://learn.chatgpt.com/docs/changelog
- https://mjtsai.com/blog/2026/07/10/chatgpt-work-and-chatgpt-classic/
- https://github.com/openai/codex/issues/21019, /28900, /36765; https://www.mcpjam.com/clients/codex
- https://www.developersdigest.tech/blog/chatgpt-interactive-plugin-extensions (secondary)
