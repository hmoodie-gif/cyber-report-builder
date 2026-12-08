# Repo skills

Every folder here is a copy of one of Matt Pocock's skills (https://github.com/mattpocock/skills, MIT licence in `MATTPOCOCK-LICENSE`), taken from plugin `mattpocock-skills` v1.3.2, commit `fe3b143d813e0d9f0b22531e4e4c5f239745d643` (30 Nov 2026). They are committed so they work in every Claude Code session opened on this repo, cloud or desktop, without a plugin install.

- **Don't also install the plugin** for this repo, or every skill shows up twice (plugin copies appear as `mattpocock-skills:<name>`).
- **Update:** clone the upstream repo, copy each folder listed in its `.claude-plugin/plugin.json` over the one here, update the commit above, and review the diff before committing. Local edits to a skill are fine; note them here so an update doesn't lose them.
- **Per-repo config** the skills read: `docs/agents/` (issue tracker, triage labels, domain docs), set up by `/setup-matt-pocock-skills` on 2026-12-03.
- **`code-review`** has the same name as Claude Code's built-in `/code-review`. In this repo the skill here is the one Matt's `/implement` and `/implement-spec` expect.

Process order: `/grill-with-docs` → `/prototype` (open design questions) → `/to-spec` → `/to-tickets` → `/implement` or `/implement-spec` (drives `/tdd`, closes with `/code-review`) → `/retro`. Run `/improve-codebase-architecture` every few days and `/wayfinder` for work bigger than one session. `/ask-matt` routes to the right one.
