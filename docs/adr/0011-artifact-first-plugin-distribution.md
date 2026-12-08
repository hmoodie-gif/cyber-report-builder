# The builder is a Claude artifact first, released as a plugin, with Claude's edits behind a setting and a Snapshot

Heath, 7 December 2026: the builder running as a Claude artifact, doing natively what an artifact can do in Claude and the Claude desktop app, is the must-complete milestone (M0). Everything else waits for it. Grilled in two rounds the same day; the review is the Claude Doc "Report builder as a Claude artifact: review and release path".

**The artifact is the product.** One builder per report is an artifact made from the base template (the runtime pack), owned by the analyst who uses it. Its own database is the master for that report's evidence, Framework, Drafts and Canvases. The engine already talks only to `window.claude.use(name)`, so the claude.ai runtime is the first host; the desktop app and the MCP App stay adapters onto the same page. Electron is paused. The MCP App is not dropped: it comes straight after the artifact runs cleanly.

**Claude works on it from the chat.** Claude in the same conversation reads and writes the artifact's database. A per-report setting, "How Claude edits", decides what it may do: **Suggest only** (the default; Claude writes suggestions the page shows with Accept and Dismiss, as the MCP App tools already do) or **Edit directly** (when asked, Claude may write and delete parts of a Draft). A direct edit is always preceded by a **Snapshot** of the Draft it starts from, and the page shows what changed as a diff with Restore. The page also takes a Snapshot itself when a Draft changes from outside, so the guarantee holds even if a Claude session forgets.

**Local files through Install as app.** The Claude desktop app installs an artifact as a Windows or Mac app. With full access the installed builder copies each save to the report's `builder/store/` folder, the same layout the desktop app and MCP App use, plus a "Back up now" button. Full access is granted only on an artifact of the person's own organisation that no outsider has written, so every person publishes their own copy; nobody works in someone else's builder to get file access.

**Released as a plugin.** The Claude directory takes plugin bundles and remote connectors, and no longer `.mcpb` extensions. The release is one plugin: skills (make a builder, load evidence, review or edit a Draft), commands, the built base page, and later the MCP App server for the surfaces that run local servers. A public template artifact is the try-before-you-install path. Testers outside TIA's organisation make their own builder from the template.

## Considered Options

- The MCP App as the product: tested 7 December, its UI does not render in project threads, and a page cannot reach a local server from there (`host:` calls fail).
- A local web server (`--serve`) opened in a browser: works with no AI, but is not inside Claude. Paused.
- One shared builder per team: anyone opening it works in its owner's drafts, and outsiders can never get full access. Kept for review and comments only.
- Claude writing directly with no setting: fast, but one wrong write loses an analyst's words. The Snapshot plus setting keeps the speed and makes every change reversible.

## Consequences

- ATT&CK checks and image upload are out of M0 (Heath, round 1); the page hides them where the host does not offer them, as it does today.
- Snapshots (#61) move into M0 for the direct-edit guarantee; automatic ones are capped at 20 per Draft beside the named ones.
- The OT attack modules report is the real-world test: its cards and drafts are copied once into a new private artifact, and the folder-built OT builder keeps working until the new one passes the certification checklist.
