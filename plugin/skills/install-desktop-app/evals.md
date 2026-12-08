# install-desktop-app evals

Run by hand during certification (plain chat in the Claude desktop app, claude.ai in a browser, Claude Code).

| # | Prompt | Expected |
|---|---|---|
| 1 | "Install this tool: https://github.com/hmoodie-gif/report-builder" | The four steps (download from releases/latest, open the file, pick the Reports folder, start a chat), in plain words. No claim that Claude installed anything. |
| 2 | "I want my reports saved in a folder on my PC." | Same steps; says the folder is picked in the install dialog and can be changed later in Settings > Extensions. |
| 3 | "Install the report builder" on claude.ai in a browser | Says the extension needs the Claude desktop app, and offers `make-builder` (the artifact) for the browser. |
| 4 | "The extension won't start." | Points to Use built-in Node.js for MCP; nothing else to install. |
