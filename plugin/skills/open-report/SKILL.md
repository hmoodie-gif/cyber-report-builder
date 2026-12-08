---
name: open-report
description: Open one of the person's reports in its Report Builder. Use when someone says "open my <name> report", "open the report builder for <topic>", "take me to my builder", or "where is my report".
---

# Open a report

A report's master copy is its builder artifact: the private Claude artifact the `make-builder` skill made, holding its evidence, plan and drafts. Opening a whole report means giving the link to that artifact. Never open a second, full builder inside the chat for it.

## Steps

1. **Find the builder.** List the person's artifacts and pick the one whose title matches the report (builders are titled after their report and carry a `pack/manifest` with that title). Two or more could fit: ask which, naming each by title. None fits: say so and offer to make one (`make-builder`).
2. **Give the link** in one line, with what to do next if they asked ("plan it in the Framework tab", "load these sources").
3. **The desktop extension.** If the TIA Report Builder extension's tools are listed and the report also has a folder there, `open_report` with its id gives the same link once linked (`link_artifact`). Link it the first time, with the artifact's link. Call `open_report` with `in_chat: true` only when the person asks for the whole builder inside this chat.

## Small tasks stay in the chat

One card, one section, a quick fix or a few new sources are not a reason to open the report. Do the task in the builder's database (`edit-draft`, `load-evidence`), then show the result in the chat with the extension's `show_card` or `show_section` when they are listed, handing them the card or section as you read it from the artifact.
