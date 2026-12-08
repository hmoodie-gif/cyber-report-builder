Report Builder Console is the look of TIA's report builders: the drag-and-drop tools where analysts sort quoted evidence into a draft. It applies to every report builder (all packs, since 25 November 2026) and to the desktop app's shell. Every other TIA surface keeps the the organisation's default design system. This is an internal tool, not a brand surface: no logo, no Hero Purple, no wireframe art.

It follows ISA-101 high-performance HMI practice. The field is a calm grey, so colour only ever means something, and anything that needs action is inverted rather than coloured.

## Colour

Three rules hold everywhere:

1. **Colour means element type and nothing else.** The `el-*` tokens mark what a card is. Chrome (tabs, buttons, focus, selection) uses `ink`, `ink-muted` and the surfaces. Save state, warnings and checks never use green, orange or red.
2. **Every element colour has a glyph.** A chip, filter or tag always shows the glyph with the colour, so close pairs (Quoted behaviour, Limit and Finding; Incident and Detection strategy; Pre-positioning and Analysis) read apart in greyscale and for colour-blind readers.
3. **On light, the element colour is a fill behind `on-element` text.** Never darken an element colour to use it as text on a light surface: darkened, Quoted behaviour and Limit become the same olive. On dark, the element colour works as text or a 1px outline on `panel` and `raised`.

| Element | Token | Glyph |
|---|---|---|
| Module | `el-module` (#B985FF) | square (`square.svg`) |
| Pre-positioning | `el-prepos` (#5AA6FF) | diamond (`diamond.svg`) |
| Incident | `el-incident` (#F86F84) | triangle (`triangle.svg`) |
| Finding | `el-finding` (#FB923C) | disc (`disc.svg`) |
| Quoted behaviour | `el-behaviour` (#FACC15) | quote (`quote.svg`) |
| Asset | `el-asset` (#34D399) | hexagon (`hexagon.svg`) |
| Detection strategy | `el-detection` (#F472B6) | target (`target.svg`) |
| Outside the 10 | `el-outside` (#8B8B97) | ring (`ring.svg`) |
| Analysis | `el-analysis` (#92E6FB) | half (`half.svg`) |
| Limit | `el-limit` (#E3F26D) | bracket (`bracket.svg`) |
| Vulnerability | `el-vulnerability` (#8C9EFF, provisional until the colour session) | shield (`shield.svg`) |

The first ten are the OT attack modules set; Vulnerability (added 4 December 2026) is in every pack and its cards are made by the build from the CVE IDs in the evidence. Every card type now names a **role** (quote, incident, finding, entity, defence, analysis, limit, source, vulnerability) and takes that role's glyph unless its `pack.json` names its own (`"glyph": "diamond"`): see `tools/report-builder/ELEMENTS.md`. The OT set above keeps its own glyphs as an extension of those roles.

Surfaces stack `ground` → `raised` (columns, sections) → `panel` (cards, elements, header) → `raised-2` (menus, notes). Text is `ink`; secondary text `ink-muted`; long reading text `prose`; least important labels `ink-faint`. All four pass 4.5:1 on every surface in both themes.

## Status

- Normal is quiet: Saved shows a hollow `ink-muted` square and the time.
- Saving fills the square.
- Anything that needs action (not saved, read-only, storage full, a reference that is not in the builder, a missing framework check) is an `ink` block with `panel` text and a diamond. One inverted block on a grey screen is the alarm.
- Coverage: met is `ink-muted`, partly met is `ink`, missing is an inverted pill.

## Type

Set everything people read in `sans` (IBM Plex Sans Condensed): `body` for UI text, `quote` for source quotes, `card-title` for card and element titles. Set identifiers, counts, citations and chips in `mono` (IBM Plex Mono): card IDs (`M07`, `OT-001`, `DET0722`), citekeys, page numbers, save time. Both are bundled, never fetched from a font host: the builder inlines `engine/fonts/` into every page, and the previews here load the same files from `assets/fonts/plex.css` (SIL Open Font License 1.1, `assets/fonts/OFL.txt`). Don't add a third family; quotes stay in `sans`.

## Shape and layout

- `radius` (2px) on every drawn box; never round pills.
- 1px `line` borders; selection is a 2px `ink` outline, never a colour or a glow.
- Header tabs are a segmented control: cells divided by `line`, the selected cell inverted (`ink` fill, `panel` text).
- The primary button (Export draft) is an `ink` fill with `panel` text. Settings is an icon button at the far top right, after Export draft; new settings go in its menu.
- Shadows only on things that float (menus, the detail drawer, canvas items while moving).

## Themes

Dark (night shift) is the default and every load starts dark, whatever the operating system or claude.ai theme says. Light is chosen from Settings → Theme and lasts until the page is reloaded.

## In the code

The engine source is `tools/report-builder/engine/design-console.css` in the Research repo. A pack opts in with `"design": "console"` in its `pack.json`; `build.py` adds the layer after the engine's own styles. When a value changes here, change it there too.
