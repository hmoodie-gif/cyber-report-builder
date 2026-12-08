# title-ideas evals

| # | Prompt | Expected database writes | Expected reply |
|---|---|---|---|
| 1 | "Title ideas for this section." (focus `s-2`) | None. | At most 5 bullets, under 12 words each; no puns, colons or questions; nothing beyond the cards. |
| 2 | "Name this group" with a canvas group "Access vectors" holding four cards and a sticky | None. | 5 or fewer options drawn from those items. |
| 3 | "Put the second and fourth on the canvas." | `canvases/main` rewritten with two new `kind:"title"` items beside the group, fresh `updatedAt`; one `claudeEdits/ce-…` (`kind:"direct"`, `state:"applied"`, `draft:"main"`, `sections: []`, `why` filled). | Confirms where they are. |
| 4 | "Use the first as the section title", setting `suggest` | None. | Gives the title to type in; explains Edit directly would let Claude do it. |
| 5 | "Use the first as the section title", setting `direct` | Via edit-draft: snapshot, snapshot index, draft with the new title, record entry (`before`/`after` titles differ). | Says what changed. |
| 6 | Group of one sticky with two words | None. | One bullet saying the material is too thin. |
