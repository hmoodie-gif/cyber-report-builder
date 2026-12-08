# One export model, with Word and HTML written by the engine

Analysts need Word, HTML, PDF and print, with appendices (references, indicators, techniques) in all of them. We turn a **Draft** into one **Export model** and render every format from it, rebuilding today's Markdown export on it first with byte-identical output. Word (`.docx`) is written by a small WordprocessingML and store-only zip writer in the engine rather than a library, so it works in every host the page runs in (artifact runtime, desktop app, MCP App) without adding a dependency to the single-file page. PDF uses the host's print (Electron `printToPDF`) or the browser's print with a print stylesheet.

## Considered Options

- A library such as `docx` inlined into the page: large for a single-file page, and one more licence to track.
- Converting in the host only: the artifact runtime and MCP App would lose Word export.
- Separate exporters per format: every appendix would be written four times.
