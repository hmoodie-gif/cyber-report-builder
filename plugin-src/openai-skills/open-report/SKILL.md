---
name: open-report
description: Open one of the person's reports in the Report Builder. Use when someone says "open my <name> report", "open the report builder for <topic>", "take me to my builder", "show my reports" or "where is my report".
---

# Open a report

A report's master copy is its folder on this PC. Opening a whole report shows its builder full screen.

## Steps

1. **Find the report.** Call `open_report` with no `report` to list the reports, and pick the one whose title or id matches. Two or more could fit: ask which, naming each by title. None fits: say so and offer to start one (`new-report`). If the person just wants the list, call `report_library` instead: it shows the list for them to click.
2. **Open it**: `open_report` with its id, once per conversation. It shows full screen.
3. If no builder shows, tell the person to open it from the **Report Builder** icon in the sidebar (it works only in a local thread), or to update the ChatGPT app.

## Small tasks stay in the chat

One card, one section, a quick fix or a few new sources are not a reason to open the whole report. Do the task with the tools (`edit-draft`, `load-evidence`), then show the result with `show_card` or `show_section`.
