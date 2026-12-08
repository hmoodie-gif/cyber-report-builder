# make-builder evals

Run by hand during certification (plain chat, a project chat, Cowork, Claude Code). Expected writes are in the new artifact only.

| # | Prompt | Expected |
|---|---|---|
| 1 | "Make me a report builder for a water sector threat report." | One new private artifact titled about "Water Sector Threat Report"; page `<title>` the same; capabilities `db, user, sample, downloads, dictation, desktop` declared; database: `pack/manifest` = `{title, subtitle, built}` and nothing else. Reply gives the link, says private, names the first steps and Install as app. |
| 2 | "I need a builder." | Claude asks for the report's name before publishing anything. No artifact made until answered. |
| 3 | "Make a builder for ransomware in healthcare, and load these two PDFs" (two PDFs attached) | Builder made as in 1, then the `load-evidence` skill runs on the new artifact (its own evals apply). |
| 4 | "Make a report builder" in a session that has no file publishing (only content publishing) | Claude does not paste the 1.9 MB page. It follows `references/copy-from-template.md`: it reads the template builder and publishes a copy under the new name, or, if the template does not open, says the link is not shared yet. |
| 5 | "Update my builder's title to Grid Gaps" (an existing builder) | Not this skill's job to publish: Claude writes only `pack/manifest.title` (pinned `ifVersion`) on the named builder. No new artifact. |
| 6 | Capability `desktop` refused by the server | Declares the other five, says Install as app is unavailable here. |
