# Licence check for the release

Checked 8 December 2026 against the versions locked in `mcp/package-lock.json`. Report Builder itself is Apache-2.0 (`LICENSE`); `NOTICE` names the third-party material. Rerun the check before each release: `npm ls --omit=dev --all` in `mcp/` lists the runtime packages, and `npm run pack:openai` lists what esbuild bundles in `openai-plugin/THIRD-PARTY-LICENSES.txt`.

## What ships, and where

| Install | What it carries |
|---|---|
| Claude plugin (`plugin/`) | TIA's own skills and scripts, the base page, the Artex example (built page, evidence, plan, draft) and the example's source text. No third-party code. |
| Claude Desktop extension (`.mcpb`, built by `npm run pack` on a release tag) | The MCP server, the production `node_modules` below with their own licence files, and `dist/bridge.js` and `dist/card-view.html`, which bundle some of them. |
| ChatGPT desktop app plugin (`openai-plugin/`) | One esbuild file for the server (`mcp/lib/server.mjs`), the same bridge and card view, no `node_modules`. `THIRD-PARTY-LICENSES.txt` carries the licence text of each bundled package. |
| A clone | All of the above plus the Python tools (standard library only), the dev tools and `.claude/skills/`. |

## Third-party items

| Item | Version | Licence | Ships in | Apache-2.0 redistribution |
|---|---|---|---|---|
| @modelcontextprotocol/server | 2.4.0 | Apache-2.0, with MIT for contributions not yet relicensed (both texts in its LICENSE) | .mcpb (node_modules); ChatGPT plugin (bundled) | Compatible |
| @modelcontextprotocol/core | 2.4.0 | As above | .mcpb (node_modules, bundled in the bridge); ChatGPT plugin (bundled) | Compatible |
| @modelcontextprotocol/client | 2.4.0 | As above | .mcpb (node_modules, bundled in the bridge); ChatGPT plugin (bundled in the bridge) | Compatible |
| @modelcontextprotocol/ext-apps | 2.1.0 | package.json says MIT; its LICENSE file is the same Apache-2.0 plus MIT transition text as the SDKs | .mcpb (node_modules, bundled in the bridge); ChatGPT plugin (bundled) | Compatible either way |
| zod | 4.6.7 | MIT | .mcpb (node_modules, bundled in the bridge); ChatGPT plugin (bundled) | Compatible |
| jose | 6.2.19 | MIT | .mcpb (node_modules); bundled in the bridge and card view | Compatible |
| eventsource | 3.0.7 | MIT | .mcpb (node_modules); bundled in the bridge and card view | Compatible |
| eventsource-parser | 3.1.1 | MIT | .mcpb (node_modules); bundled in the bridge and card view | Compatible |
| pkce-challenge | 5.0.2 | MIT | .mcpb (node_modules); bundled in the bridge and card view | Compatible |
| cross-spawn | 7.1.2 | MIT | .mcpb (node_modules) | Compatible |
| path-key | 3.1.1 | MIT | .mcpb (node_modules) | Compatible |
| shebang-command | 2.0.0 | MIT | .mcpb (node_modules) | Compatible |
| shebang-regex | 3.0.0 | MIT | .mcpb (node_modules) | Compatible |
| @standard-schema/spec | 1.1.0 | MIT | .mcpb (node_modules) | Compatible |
| which | 2.0.2 | ISC | .mcpb (node_modules) | Compatible |
| isexe | 2.0.0 | ISC | .mcpb (node_modules) | Compatible |
| IBM Plex Sans Condensed, IBM Plex Mono | Google Fonts, at run time | SIL OFL 1.1 | Nothing: the page loads them from Google Fonts | Compatible (no font files shipped) |
| Matt Pocock's skills (`.claude/skills/`, all but `report-builder-pack`) | mattpocock-skills v1.3.2, commit fe3b143 | MIT (`.claude/skills/MATTPOCOCK-LICENSE`) | A clone only | Compatible; the licence file sits beside them |
| Source text of the Artex example (`packs/artex/evidence/sources/`, copied to `plugin/skills/open-example/references/artex-sources/`) | 39 files, clipped 2026-11 | Each publisher's own copyright; no open licence | Claude plugin; a clone | **Not covered by Apache-2.0.** See "Flagged" |
| Censys search results (`packs/artex/evidence/data/censys-2026-11-16/`) | 16 November 2026 run | Censys terms of service | A clone only (the built cards carry counts and query text, not the raw capture) | **Check.** See "Flagged" |

Development only, not in any install: esbuild 0.28.2 (MIT), @anthropic-ai/mcpb 2.1.2 (MIT), Playwright 1.65.2 (Apache-2.0, npm and pip), Electron and electron-builder (MIT, `desktop/`, paused). The Python tools use the standard library only. The icon (`assets/icon/`) is drawn for this project.

## Flagged

1. **Bundled code had no licence text (fixed in this change).** esbuild drops each package's LICENSE file, and the ChatGPT plugin has no `node_modules`, so its server and bridge carried MIT and Apache-2.0 code without the notices those licences require. `pack-openai.js` now writes `openai-plugin/THIRD-PARTY-LICENSES.txt` from esbuild's metafile, and the openai-plugin test checks it. The `.mcpb` was already fine: its `node_modules` keep their licence files.
2. **The Claude plugin had no NOTICE (fixed).** `plugin_build.py` now copies `NOTICE` into `plugin/`, so the note on the example's source text travels with it.
3. **The example's source text (decision for Heath).** The plugin and the repo redistribute the full text of about 40 public vendor, government and researcher pages. They are third-party copyright, not open-licensed, and Apache-2.0 cannot relicense them. `NOTICE` now says so. Heath decided to ship them as they are; the remaining risk is a publisher objecting to full-text copies (Australian fair dealing covers research, criticism and review, but whole-article copies are the weak point). Options if that changes: ship only the quoted passages with links, or ship links and let the quote checker fetch.
4. **Censys data in the repo.** The raw capture and result cards from the 16 November Censys run are in the public repo. Censys's terms limit redistribution of platform data; check them, or keep only the counts and queries (what the built cards use).
5. **MCP SDK licence transition.** The MCP packages are part Apache-2.0, part MIT while the project relicenses. Both are compatible; `NOTICE` and the licence files carry both texts.
