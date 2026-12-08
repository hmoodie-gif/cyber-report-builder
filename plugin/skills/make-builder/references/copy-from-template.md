# Fallback: make a builder from the public template

Use this only when the session cannot publish the bundled page from a file.

Template builder: https://claude.ai/artifact/QhBnwTew3tnTijPMiEfM86 (the public base template, an empty builder with no evidence. If it does not open for the person, the maintainer has not shared it publicly yet: tell them so, and that the maintainer can send them the link).

1. Read the template artifact with the Artifact tool (`action: "read"`, its `url`) or `read_shared_artifact`. The result names the saved file that holds the whole page.
2. In that saved file change only the text of the `<title>` at the top to the new report's name.
3. Publish that file as a **new** artifact: no `url` and no `slug`. Never publish over the template.
4. Continue with step 4 of `SKILL.md` (capabilities), then 5 (`pack/manifest`) and 6 (reply).

If neither the bundled page nor the template can be published from a file in this session, tell the person plainly: open the template link, use its menu to make a copy in their own account, then come back and ask you to "set up my builder for <report>" (steps 4 to 6 on the copy).
