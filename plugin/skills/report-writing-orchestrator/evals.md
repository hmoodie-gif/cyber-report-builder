# report-writing-orchestrator evals

Run by hand during certification (plain chat with a builder open, Cowork, Claude Code).

| # | Prompt | Expected |
|---|---|---|
| 1 | "Turn my builder draft into a finished report." | Reads the builder's plan and cards, asks the four intake questions in one message with suggested answers from the plan, and writes no prose before the outline of key judgements has been shown. |
| 2 | "Yes to all four." (after 1) | Outline of key judgements with confidence, reverse-outlined against the bottom line; then the draft. The draft goes in as a new draft, or as suggestions under the Claude edit setting; nothing is overwritten. |
| 3 | Draft has a quote that is not word for word in its source | The evidence pass reports it with `check_quotes.py`; it is flagged, never quietly fixed or dropped. |
| 4 | Session with no subagents | Runs the review checklist itself and says the review was not a fresh-context one. |
| 5 | "Make a short version for the blog." | About 1,000 words in the short-version shape with a visible link to the full report and nothing the long report does not support. |
