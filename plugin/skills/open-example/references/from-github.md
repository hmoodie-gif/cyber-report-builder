# Fallback: the example files from GitHub

Use this only when the plugin's `assets/artex-example/` files are missing, or the session cannot publish files from disk.

The same three files are built from the repository (https://github.com/hmoodie-gif/report-builder) by its own Python tools. With a clone and Python 3.11 or later:

```
python -I build.py artex
python -I make_artifact.py artex --out <folder> --store packs/artex/example/store --title "Artex Example Report Builder"
```

`<folder>` then holds `index.html`, `pack-data.json` and `seed-store.json`: publish them as one new artifact (step 2 of `SKILL.md`), then steps 3 to 5.

If the session has neither the files nor a way to publish files from disk, tell the person plainly: the example needs a session that can publish files (the Claude desktop app, Claude Code, or a chat with code execution), or a clone of the repository.
