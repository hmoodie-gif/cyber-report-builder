# Skills for the ChatGPT desktop app plugin

`mcp/pack-openai.js` writes `openai-plugin/skills/` from two places (ticket #145, spec #141):

- **Shared skills, one copy for both apps:** `report-writing`, `report-writing-orchestrator` and `report-writing-review` are copied from `plugin/skills/` as they are (with their `references/`). Keep their wording free of any one assistant's name.
- **The skills in this folder:** the ones that work on a report. In Claude they work through a Builder artifact's database; in ChatGPT there is no artifact, so they work through the Report Builder server's tools (`list_drafts`, `read_draft`, `read_plan`, `find_evidence`, `check_quote`, `suggest_edit`, `suggest_plan`, `apply_edit`, `add_cards`, `open_report`, `show_card`, `show_section`) on the report's own folder. Same steps and rules as the Claude copies; only the way in differs. `setup` is the plugin's onboarding skill. `install-desktop-app` has no ChatGPT copy (ChatGPT is the app).

When you change a rule in a Claude skill under `plugin/skills/`, change it here too. `mcp/test/openai-plugin.test.js` checks that no skill here names Claude, an artifact or a Claude-only setting.
