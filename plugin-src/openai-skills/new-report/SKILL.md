---
name: new-report
description: Start a new report in the Report Builder, in its own folder on this PC, and help plan it. Use when someone says "make a builder for <topic>", "start a new report", "new report on <topic>", or "set up a report builder".
---

# Start a new report

## Steps

1. **Name it.** Ask for the topic if it is not given. Make an id from it: 1 to 40 lowercase letters, digits or hyphens (for example `ransomware-manufacturing-2026`). Check `open_report` with no `report` that the id is free.
2. **Make and open it**: `open_report` with `report` = the id and `create: true`. It makes the folder (`Documents\Report Builder\<id>`) and opens the empty builder full screen.
3. **Next steps**, in two or three lines: load sources as evidence cards (`load-evidence`), then plan it on the Framework tab, starting from a working hypothesis (`framework` helps), then write in the Build view.

## Rules

- One report per folder. Never reuse the id of a report that exists.
- Nothing is uploaded: the report lives in its folder on this PC.
