"""Base pack: the report builder with no report in it.

`"runtime": true` in pack.json makes the page load its evidence from its own artifact database
(pack/manifest, cards/<id>, tables/<name>) instead of from a folder, so this extractor reads nothing.
A builder made from the base page is filled in the page (Evidence) or by a Claude session (engine/base-guide.md).
"""


def extract(repo_root):
    return {"built": "", "cards": [], "tables": {}, "framework": ""}
