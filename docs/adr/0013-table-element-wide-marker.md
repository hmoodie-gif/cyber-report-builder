# Tables are their own element, and Wide travels as an HTML comment in the Markdown

Heath asked (8 December 2026) for a Table element that shows the formatted table while building, and for tables in Report output that can run wider than the text. We added a built-in element kind, `table`, that keeps the table as Markdown (`md`), with a `caption` and a `wide` switch, rather than a grid of cells. The page renders it through the same Markdown renderer as Report output, so Build and Report output always show the same table. The Markdown export stays plain Markdown: a wide table gets a `<!-- table: wide -->` line right above it, which other Markdown tools hide and the builder's renderer and `import_draft.py` read back. In Report output a wide table breaks out of the 880 px text column, centred on it, up to `min(view width, 1360 px)`.

## Considered Options

- Store rows and columns as structured cells: allows a click-to-edit grid later, but every export, Claude prompt and import would need a converter, and analysts already write tables in Markdown. A grid editor can still be added on top of `md`.
- Make wide automatic (any table over N columns): simpler, but the analyst loses the call; we suggest Wide at five or more columns instead.
- Carry Wide in a Markdown extension (attribute syntax such as `{.wide}`): shows as stray text in most tools and CMSs, unlike an HTML comment.
- Convert tables inside paragraphs automatically when a draft loads: would change drafts nobody touched; the paragraph offers **Make table element** instead.
