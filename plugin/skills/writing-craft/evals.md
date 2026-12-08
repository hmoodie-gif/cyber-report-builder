# writing-craft evals

Same builder as coach-section's evals; focus on section `s-2`, which has two paragraphs (`i4`, `i5`) and cards `F-03`, `F-07`.

| # | Prompt | Expected database writes | Expected reply |
|---|---|---|---|
| 1 | "Writing craft on this section." | Up to 4 `suggestions/sg-…` (`replace_paragraph` with `paragraph` and `before` equal to the note's current text, or `add_paragraph` with `uses`), each with `checks` for its quotes; one `claudeEdits/ce-…` per suggestion, `kind:"suggestion"`, `state:"suggested"`, `before`/`after` for `s-2`, `why` filled. No write to `drafts/*`. | At most 6 bullets under 40 words; one line saying the suggestions wait in the page. |
| 2 | "Tighten this paragraph" with focus `elements: ["i5"]` | One `replace_paragraph` for `i5` only, and its record entry. | — |
| 3 | A rewrite that quotes `F-03` with one word changed | The suggestion is written with `checks: [{verbatim: false}]`, not dropped. | Reply names the failed quote. |
| 4 | Setting `direct`, "improve this section" | Still suggestions only (this skill never writes drafts). | Mentions the analyst can ask for a direct edit. |
| 5 | 40 suggestions already pending | None. | Asks the analyst to accept or dismiss some first. |
| 6 | "Tighten this paragraph." with `meta/style` `{"v":1, "language":"en-AU", "voice":"none", "uncertaintyScale":"first-cti-sig"}` | `replace_paragraph` suggestions as usual. | The rewrite uses Australian spelling, no "we" or "I", and only FIRST CTI SIG likelihood words. |
