---
name: make-builder
description: Make a new report builder for a CTI or research report as the person's own private Claude artifact, named after the report. Use when someone says "make me a report builder", "new report builder", "set up a builder for my report on <topic>", or wants a place to collect evidence and draft a threat report with Claude.
---

# Make a report builder

The builder is one HTML page (`assets/report-builder.html`, the base template). Published as an artifact with a database, it holds the report's evidence cards, plan, drafts and canvases. Each report gets its own builder, owned by the analyst and private until they share it.

## Steps

1. **Name.** Ask for the report's name if the person has not given one. Make a short title (two to five words, for example "Water Sector Threat Report") and a one-line subtitle (who it is for, or "Draft").
2. **Prepare the page.** Copy the bundled page with its `<title>` set to the name, and change nothing else:
   `python3 ${CLAUDE_SKILL_DIR}/scripts/prepare_page.py "<title>" <working folder>/report-builder.html`
   (in chat, the skill folder is in the code sandbox: run `scripts/prepare_page.py` from it). No Python: copy the file and edit only the text of `<title>`.
3. **Publish it as a new artifact.** Never publish over an artifact that exists. Use whichever publishing tool the session has:
   - a tool that publishes files from disk (for example `publish_files`, with `as: "index.html"` and the prepared file's path), or
   - the Artifact tool's publish action with the prepared file, no `url`.
   Title = the report name; icon = `report`. The page is about 1.9 MB: never retype or paste its content into a tool call. If the only way to publish is to send the page's text, stop and use the fallback below.
4. **Declare capabilities**, in the publish call if it takes them, else with `declare_capabilities` right after publishing:
   `{"db": {}, "user": {}, "sample": {}, "downloads": true, "dictation": {}, "desktop": {}}`
   If a capability is refused, drop it and declare the rest; the page hides what it cannot use. Say which one was dropped.
5. **Write `pack/manifest`** in the new artifact's database (`db_write` or the ArtifactData tool, op `set`): `{"title": "<title>", "subtitle": "<subtitle>", "built": "<today, YYYY-MM-DD>"}`. Keep the page's default card types: do not write `types` unless the person asked for their own.
6. **Link a report folder, if there is one.** When the TIA Report Builder desktop extension is connected (its `link_artifact` tool is listed) and this report also has a folder there (`list_drafts` lists it), call `link_artifact` with the report id and the new artifact's link, so opening the report anywhere gives this artifact: it is the master copy.
7. **Reply** in three or four lines: the link; that the builder is private to them until they share it; that it opens on its **How to use** tab the first time, a short guide to the whole tool with a Show me button per chapter; the first steps (open it, plan the report in the Framework tab, then "load these sources into my builder"); and, in the Claude desktop app, **Install as app** in the builder's Settings menu gives it its own window, and with full access it can back up every save to a folder.

## Fallback: no way to publish the bundled file

Follow `references/copy-from-template.md`: open the public template builder, read it, publish a copy under the new name, then do steps 4 to 6.

## Rules

- One new artifact per request. Never change, republish or delete another artifact unless the person asks for that one by name.
- Do not write cards, drafts or anything else unless asked. Loading evidence is the `load-evidence` skill.
- The database layout is in `references/database.md`. Read it only if the person asks for more than a title and subtitle (for example their own card types).
- Privacy: the builder's data stays in the person's own artifact. Coach and review buttons in the page use Claude through the artifact (`sample`), which counts toward the person's plan.
