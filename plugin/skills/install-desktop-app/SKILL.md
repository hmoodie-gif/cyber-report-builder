---
name: install-desktop-app
description: Set up Report Builder's desktop extension so reports are saved to a folder on the person's own computer and the builder opens beside the chat in the Claude desktop app. Use when someone says "install the report builder", "install this tool", "set it up on my computer", "save my reports to a folder", or pastes the Report Builder GitHub link and asks to install it.
---

# Install the desktop extension

The extension is one file, `report-builder.mcpb`, attached to each release on GitHub. Claude Desktop installs it in one click. It brings its own server and uses Claude Desktop's built-in Node.js, so the person installs nothing else, and no Python is needed. During the install they pick the folder their reports are saved to.

You cannot install it for them from the chat: the file has to be opened in the Claude desktop app on their computer. Walk them through it in this order, in plain words, one short step per line:

1. **Get the file.** Open https://github.com/hmoodie-gif/report-builder/releases/latest and download `report-builder.mcpb` (under Assets).
2. **Open it.** Double-click the file, or drag it into the Claude desktop app's window. (Or Settings > Extensions > Advanced settings > Install Extension, then pick the file.)
3. **Pick the folder.** In the install dialog, choose the **Reports folder**: where each report gets its own subfolder. Leave it empty to use `Documents\Report Builder`. Leave **Research folder** empty unless they already keep research workspaces listed in a `builder-packs/workspaces.json`.
4. **Install**, then start a new chat and say: "Open the report builder" or "Start a new report called <name>".

If the extension does not start, or the log says `node` was not found: Settings > Extensions > Advanced settings, switch on **Use built-in Node.js for MCP**.

## Say plainly what it does and does not do

- It works in the **Claude desktop app** on Windows and macOS, in a plain chat. The builder's screen does not show inside a Claude project (its tools still work there); this is a limit of Claude today, not a setting.
- On claude.ai in a browser, or on a phone, use the builder as an artifact instead: the `make-builder` skill (say "make me a report builder").
- Their reports never leave their computer except when Claude reads them to help, in their own conversation. Privacy policy: https://github.com/hmoodie-gif/report-builder/blob/main/PRIVACY.md

If the release page has no `.mcpb` yet, say the desktop extension is not released yet and offer the artifact builder (`make-builder`) for now. Never send a `.mcpb` from anywhere other than that releases page.
