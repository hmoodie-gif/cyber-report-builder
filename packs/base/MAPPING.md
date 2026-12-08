# Base pack

No folder is mapped. `pack.json` has `"runtime": true`: the built page is the base template, and every
builder made from it keeps its evidence in its own artifact database. See `../../DATA-MODEL.md`
("Runtime pack") for the layout and `../../engine/base-guide.md` for how a Claude session fills one.

The five default card types (Incident, Finding, Analysis, Source, Limit) and the id pattern (`F-01`,
`INC-3`, ...) are the starting point only: each builder can change its title, ticket and types in
Evidence → Report settings, or have Claude write `pack/manifest`.
