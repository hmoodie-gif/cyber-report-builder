# Elements: roles and extensions

Decided 2026-11-25 (Heath): one fixed set of **roles**, and packs **extend** them with their own types. This keeps every builder readable the same way, and lets a report like OT attack modules keep its custom elements. The colours themselves are still under review (Friday 27 Nov colour and element alignment session); roles do not change any colour.

## The roles

Every card type in a pack names one role (`"role"` in `pack.json`; `validate_pack.py` refuses a type without one). The role says what the element *is*; the type says what the report calls it.

| Role | What it is | Default glyph | Inserted into writing as (planned, except quote) |
|---|---|---|---|
| `quote` | Verbatim words from a source, with its citation | quote | the quote, unchanged, with its citation |
| `incident` | A real event: who, what, when, impact | triangle | its one-line summary and citation |
| `finding` | A claim the evidence supports (ours or a source's) | disc | the claim, with its supporting quote |
| `entity` | Something in the model: an actor, module, asset, framework, cluster | square | its name and short description |
| `defence` | A control, detection or piece of guidance | target | the guidance line |
| `analysis` | TIA's reasoning, an assessment, a claim in the draft | half | the reasoning |
| `limit` | A caveat, gap, conflict or out-of-scope item | bracket | the caveat |
| `source` | A source document | ring | its citation |
| `vulnerability` | A CVE the evidence names, with its CVSS score and vector where the evidence states them (added 2026-12-04) | shield | its CVE ID and stated score |

"Your point" (`note`), the Table element (`table`, #158) and the Visual element are built in and need no role: they are the author's own writing and notes. A Table element holds one Markdown table and a caption, shows formatted on the Build board, and can be switched to **Wide** so it runs wider than the text in Report output (`DATA-MODEL.md`).

## Extending a role

A pack adds as many types as it needs under a role, each with its own `k`, `label`, `colour` and, optionally, its own `glyph` (one of `square diamond triangle disc quote hexagon target ring half bracket shield`). A type without a glyph takes its role's. Give a type its own glyph when two types of one role sit side by side, so they stay apart in greyscale (the design system's rule 2).

| Pack | Types by role |
|---|---|
| OT attack modules | entity: Module (square), Pre-positioning (diamond), Asset (hexagon) · quote: Quoted behaviour · incident · finding · defence: Detection strategy · analysis · limit: Limit, Outside the 10 (ring) |
| Manufacturing | finding: Finding, Access & sector (diamond) · incident · analysis: Why production stops · defence: Guidance · quote: Outcome evidence · limit |
| ARTEX | finding: Finding, Censys measurement (hexagon) · entity: Framework profile, Activity cluster (diamond) · limit: Conflict (triangle), Limit · source · analysis: Assessment |
| Power grid, Sandworm | analysis: Claim in the draft (Sandworm) · finding: Corpus finding · source |
| Base template | incident, finding, analysis, source, limit, entity: Module, limit: Conflict (diamond) |

## Vulnerability: made by the engine

Every pack has a Vulnerability type (`vuln`, #8C9EFF, provisional until the colour session). Its cards are not written by a pack's `extract.py`: at every build the **Vulnerability check** (`engine/vulns.py`, run by `build.py` for every folder pack) reads all the pack's cards and makes one card per CVE ID they name.

- Id and title: the CVE ID. `refs` and a "Named in" chip row: every card that names it, so those cards show the CVE under "Referenced by".
- CVSS: a score, version or vector only where the evidence states it in a sentence that names that CVE alone. Nothing is looked up or recalled (`docs/adr/0003`). A stated v3.x vector is scored by the FIRST formula; v2 and v4.0 vectors are kept as stated.
- Check (a fact): flags a stated score that differs from its vector's score, different scores for one CVE across cards, and a CVE with no stated score. It never changes or removes a card.
- Quote and citation: copied word for word from the first card whose quote names the CVE. Link: the NVD record, to resolve before publication.
- A pack may make its own card with a CVE id and Vulnerability type: the check keeps it and adds only what it lacks (refs, facts, link).
- CVE IDs in a draft link to their cards in any builder with a Vulnerability type, whatever the pack's `idPattern`.
- Runtime builders (base template) get the same card shape through their database (`engine/base-guide.md`).

## What the role does in the page

- The type's glyph on every chip, filter and tag comes from the role unless the pack names one (`typeGlyph` in `engine/template.html`).
- The role and glyph lists live in `engine/template.html`, `validate_pack.py` and `engine/design-console.css` (`--g-<glyph>`), and are listed here and in `engine/base-guide.md`. `tests/test_roles.py` (run by `check_all.py`) fails when any of them disagrees. Adding a role or glyph means changing all of them.
- The type's filter chip in the Library says which role it is (hover).
- The writing model (built 2026-11-27) has **Insert quote** (a card's verbatim quote and citation) and **Cite** for every card. Inserting by role as in the table's last column is planned.

## Custom layouts

An extension changes what its cards carry (`sub`, `snip`, `facts`, `refs`, tables), not the card's anatomy. The anatomy is the same everywhere: chip row (glyph, type, copyable ID, which wraps instead of widening the box), a title of up to three lines, a sub-line and a two-line snippet. A new kind of layout goes into the engine as a named layout for all packs, not as HTML in one pack.

## For the colour session (Friday 27 November 2026)

Colours are unchanged by the roles. Today each pack sets its own colours, so one role can carry several hues across packs. A starting point for the session, one hue family per role (the OT colours where OT already uses the role):

| Role | Proposed base | Types using it now (colour) |
|---|---|---|
| quote | #FACC15 | OT Quoted behaviour (#FACC15), Manufacturing Outcome evidence (#E3F26D) |
| incident | #F86F84 | OT, Manufacturing, base Incident (#F86F84) |
| finding | #FB923C | OT Finding (#FB923C), Manufacturing Finding (#B985FF) and Access & sector (#5AA6FF), ARTEX Finding (#B985FF) and Censys measurement (#FCD34D), power grid and Sandworm Corpus finding (#FB923C) |
| entity | #B985FF | OT Module (#B985FF), Pre-positioning (#5AA6FF), Asset (#34D399); ARTEX Framework profile (#7EE0A1), Activity cluster (#F86F84); base Module (#5EEAD4) |
| defence | #F472B6 | OT Detection strategy (#F472B6), Manufacturing Guidance (#92E6FB) |
| analysis | #92E6FB | OT Analysis (#92E6FB), Manufacturing Why production stops (#FB923C), ARTEX Assessment (#92E6FB), Sandworm Claim (#B985FF) |
| limit | #E3F26D | OT Limit (#E3F26D) and Outside the 10 (#8B8B97), Manufacturing and ARTEX Limit (#A1A1AB), ARTEX Conflict (#FB923C), base Conflict (#F472B6) |
| source | #5AA6FF | ARTEX, power grid, Sandworm Source (#5AA6FF), base Source (#B985FF) |
