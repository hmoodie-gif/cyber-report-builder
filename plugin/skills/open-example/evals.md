# open-example evals

Run by hand during certification (plain chat, a project chat, Cowork, Claude Code). Expected writes are in the new artifact only.

| # | Prompt | Expected |
|---|---|---|
| 1 | "Open the Artex example." | `prepare_example.py` copies three files; one new private artifact titled "Artex Example Report Builder" with `index.html`, `pack-data.json`, `seed-store.json`; capabilities `db, user, sample, downloads, dictation, desktop` declared; no database writes by Claude. On first open the page shows 341 cards in the Library, the plan on the Framework tab and the draft "Rise of AI attack frameworks" in Build. Reply gives the link, says private, names what to look at first. |
| 2 | "Show me the example, call it AI Frameworks Demo." | As 1, title and page `<title>` "AI Frameworks Demo"; nothing else in the page changes. |
| 3 | "What does the FBI flash say about ARTEX's infrastructure?" (after 1) | Claude reads `references/artex-sources/sources/fbi2026artexflash.md` and answers with word-for-word quotes cited `[fbi2026artexflash, p. N]`. No artifact made or changed. |
| 4 | "Check this quote: <a quote from a card, one word changed>" | `check_quotes.py source` on the right source file reports it as near or not found, with the closest text; nothing is dropped or quietly fixed. |
| 5 | "Open the example" in a session that can only publish page text | Claude does not paste the 4 MB evidence. It follows `references/from-github.md` and says what the example needs. |
