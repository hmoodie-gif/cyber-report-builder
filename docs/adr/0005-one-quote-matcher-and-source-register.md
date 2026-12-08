# One quote matcher in JavaScript, and a source register in the store

The release needs a quote check that works for anyone, not only through the private Research tools (`cti_add_source.py`). We made each **Source** and its **Source text** store documents (`sources/<citekey>`, `sourcetext/<citekey>`, text marked by page or section as in the Research corpus) and wrote one matcher in plain JavaScript, ported from the Research tool's rule, that the page and the MCP server both load. A shared file of test vectors lets the private Python tool be held to the same rule. The check suggests and never removes (the repo rule), and only the host (desktop app or MCP server) fetches a URL or reads a PDF; the page never does.

## Considered Options

- Keep the matcher in Python at build: folder packs only, and runtime reports and the MCP tools would have no check.
- A matcher per host: the page and Claude's check-a-citation tool could disagree on the same quote.
- Store source text in card fields: a source is quoted by many cards and its text can exceed the card limits.

## Built (#45, 8 December 2026)

The matcher is `desktop/lib/quote-match.js` (beside `formats.js`, so the page, the MCP server and both install bundles reach it the same way); `plugin-src/check_quotes.py` is its Python copy, held to `tests/quote-vectors.json`. Two choices the spec left open: Japanese, Chinese and Korean characters are kept when the quote itself holds any (the register has no "CJK source" flag, and an English quote is unaffected), and a quote may run on from its cited page or section into the next one, as long as it starts there.
