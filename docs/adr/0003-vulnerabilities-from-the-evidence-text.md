# Vulnerability elements are derived from the evidence text at build

Heath asked (4 December 2026) for a Vulnerability element, with its own colour, that carries CVE IDs and CVSS scores, and for the engine to pull them out of a report's evidence rather than anyone backfilling sources by hand. We made it a new **role**, `vulnerability`, and a shared engine step (`engine/vulns.py`, run by `build.py` for every folder pack) that reads the cards a pack's `extract.py` produced, finds CVE IDs, takes a CVSS score or vector only where the evidence states it next to that CVE, and makes one Vulnerability card per CVE that refers to every card naming it. Scores are never looked up or recalled (the repo's rule: evidence is quoted, not recalled), so a card with no stated score says so and links to the NVD record to check before publication. A stated CVSS v3.x vector is scored by the standard formula, and a stated score that differs from its vector is flagged, never corrected.

## Considered Options

- Look up NVD at build: gives every CVE a score, but needs the network on every build, mixes recalled data into the evidence, and NVD itself lags or changes scores. Left as a possible later check that suggests, like the ATT&CK check.
- One Vulnerability card type per pack written in each `extract.py`: six copies of the same parser, and new packs would miss it.
- Derive the cards in the page: would also cover runtime builders, but packs' `card-ids.md` and `pack-data.json` would not list them. Runtime builders get the same card shape through their database (`engine/base-guide.md`) instead.
