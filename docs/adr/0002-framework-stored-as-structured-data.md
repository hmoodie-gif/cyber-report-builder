# The framework is stored as structured data, not Markdown

Until December 2026 the page kept the framework as Markdown (`meta/framework.md`), parsed into entries. The guided flow adds Links with kinds, counters and their resolution, and box positions on the Flow, none of which Markdown carries without a private syntax. So the plan is stored as structured data, with Flow positions in a separate document so moving a box never rewrites the plan. Markdown stays the exchange format: a report folder's `framework.md` is read in at build, and Copy as Markdown / Download .md write it out (Heath, 3 December 2026).

## Considered Options

- Keep Markdown and hide links and positions in HTML comments (as entry keys are today): fragile, and hand edits in the folder file would break them silently.
