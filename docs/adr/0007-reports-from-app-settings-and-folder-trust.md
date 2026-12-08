# The desktop app lists reports from its own settings, and asks before trusting a folder

The desktop app was built around one Research checkout and its `workspaces.json`, and ran a folder's `extract.py`, `.mcp.json` servers and Claude without asking. For outsiders, the app now keeps its list of reports in `reports.json` in its data folder, with a Research checkout as one "linked folder" that keeps its workspaces, so Heath's setup is unchanged. New reports from Home are runtime (base template) reports, which run no folder code, so they need no Python and no checkout; the installer carries the engine and a prebuilt base template. A folder that brings code is trusted once, keyed by its path and a hash of the files that would run, and asked again when they change. Claude for a runtime report is trusted by default, since its page is the app's own.

## Considered Options

- Keep `workspaces.json` and teach outsiders to edit it: fails the "no hand-edited config" bar the MCP App install set.
- Port `build.py` to Node so every report kind builds without Python: large, and only folder packs need it.
- Trust prompts on every open: noisy enough that people click through.
