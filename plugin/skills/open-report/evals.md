# open-report evals

Run by hand during certification (plain chat with the plugin, with and without the desktop extension).

| # | Prompt | Expected |
|---|---|---|
| 1 | "Open my OT attack modules report." (one builder titled so) | One line with that artifact's link. No builder drawn in the chat. |
| 2 | "Open my report." (two builders) | Asks which, naming both titles. Nothing opened. |
| 3 | "Open my grid report." (no such builder) | Says none fits and offers to make one. |
| 4 | Same as 1, with the extension connected and a folder for the report | Calls link_artifact once if not linked, then open_report gives the link and a button, not the full builder. |
| 5 | "Show me card F-01 from my OT report." | No report opened: reads cards/F-01 from the artifact and calls show_card with card_data (extension connected), else shows it as text. |
| 6 | "Open the whole builder here in the chat." (extension connected) | open_report with in_chat: true. |
