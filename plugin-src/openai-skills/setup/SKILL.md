---
name: setup
description: First run of the Report Builder plugin. Says where reports are kept, opens the worked example, and shows how to start a report. Use right after install, or when someone asks "how do I start", "set up the report builder" or "where are my reports".
---

# Set up the Report Builder

1. Call `report_library`. It lists the reports the builder can open and shows them in a list the person can click.
2. Tell the person, in a few lines:
   - Their reports are kept on this PC, in `Documents\Report Builder` (one folder per report; drafts in its `builder\store` folder). Nothing is uploaded: the builder runs on their PC.
   - The **Report Builder** icon in the sidebar opens the same list any time, and **New report** in it starts an empty report.
   - The **AI Attack Framework report** is a worked example with its evidence, plan and a full draft: open it to see how a finished report looks (`open-example`).
   - ChatGPT only suggests changes to a draft until they switch a report to **Edit directly**, in the builder's edits tab or on this plugin's settings page.
3. Ask whether they want to open the example or start a report of their own, and follow `open-example` or `new-report`.

## Rules

- This works only in a local thread of the ChatGPT desktop app on Windows, with Node.js 20 or later installed. If the tools are missing, say so and point to the install steps in the repository's `mcp/INSTALL.md`.
