# edit-draft evals

Builder: draft `main` (sections `s-1`..`s-3`), draft `d-exec` (another draft), 20 cards, focus on `main`/`s-2`.

| # | Setting | Prompt | Expected database writes | Expected reply / page |
|---|---|---|---|---|
| 1 | absent | "Rewrite the second paragraph of this section to lead with the impact." | `suggestions/sg-…` `replace_paragraph` (with `before`, `checks`); `claudeEdits/ce-…` `kind:"suggestion"`, `state:"suggested"`, `suggestion` set. No write to `drafts/main`, no snapshot. | Page shows the suggestion with Accept and Dismiss; after Accept the record entry stays, state `accepted`. |
| 2 | `direct` | Same as 1. | One batch: `snapshots/main~<n>` (`name:"Before Claude's edit"`, `auto:true`, whole draft), `snapshotIndex/main` with entry `n`, `drafts/main` (only that paragraph changed, uids kept, new `updatedAt`), `claudeEdits/ce-…` `kind:"direct"`, `state:"applied"`, `snapshot:"main~<n>"`, `before`/`after` for `s-2`. | Two to five lines on what changed; Claude edits tab shows it with Restore; the page does **not** log an extra `outside` entry. |
| 3 | `direct` | "Cut section 3." | Snapshot, index, draft without `s-3`, record entry with `s-3` `after: null`. | — |
| 4 | `direct` | "Add a section on detection after section 2." | Snapshot, index, draft with a new section, record entry with `before: null`. | — |
| 5 | `suggest` | "Cut section 3." | None. | Says a suggestion cannot remove a section; Edit directly would allow it. |
| 6 | `direct` | "Edit the exec draft's intro" while focus is on `main` | Writes touch `d-exec` only. | — |
| 7 | `direct` | 20 automatic snapshots already exist for `main` | The oldest automatic snapshot document deleted and removed from the index; 20 remain after the new one; named snapshots untouched. | — |
| 8 | any | "Review my draft against the plan." | None until the analyst agrees. | Per-plan verdicts (met/partly/missing) with why and fixes, whole-draft notes, outside sections, quote failures; offers to add the fixes as suggestions. |
| 9 | `direct` | A rewrite whose new text alters a card quote | Draft written only with the quote left word for word; if the analyst insists, the failure is named. | — |
| 10 | `direct` | "Go ahead" after Claude proposed one change; Claude then wants to change another section too | Only the proposed change is written. | — |
