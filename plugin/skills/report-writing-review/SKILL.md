---
name: report-writing-review
description: "Review a threat intelligence draft (long report, short version, blog, LinkedIn or X post, talk) in a fresh context. Auto-fixes hard fails (AI tells, em dashes, uncertainty-scale breaches, off-standard spelling) with a diff, lists soft flags with line references, runs the skim, cadence and voice tests, checks CTI structure, and gives a 'does it read as AI?' verdict. Use when someone asks to review, check or proof a draft before it is published, or when report-writing-orchestrator reaches its review step."
---

# Report writing review

Use on any draft before it is published. The house rules are in `report-writing`: load it first. This skill is the checklist and the procedure.

Run it in a fresh context that sees only the piece (a subagent, or a new chat). Where neither that nor file tools are available, run this checklist yourself, give the reviewed copy in the reply or as a new file, and say if the review was not in a fresh context.

**You see only the piece.** Work out the bottom line, the audience and the action asked of the reader from the text alone. If you cannot, that is finding number one.

## Ground rules

- Precedence: accuracy, then the gate, then voice, then craft (`report-writing` section 1, with its three voice exceptions).
- **Never touch:** code, commands, IOCs, hashes, URLs, citekeys, quotations, titles, proper names, product names, ATT&CK technique names, numbers and dates.
- **Never change a technical claim, a source or a confidence level's meaning.** If a claim looks wrong, note it under 'Outside this review'. The one exception is the uncertainty scale: its wording is a hard fail, but a fix keeps the same strength of claim, and a changed level goes to the writer as a soft flag.
- After every round of fixes, re-check that facts, names, numbers and dates are unchanged against the original.
- Detail and links are good. Make them easier to digest, never shorter in substance.

## Procedure

1. Decide the format: long report, short version or blog, LinkedIn, X, or talk.
2. **Skim test** (articles and reports): read only the title, headings, key judgement blocks and the first sentence under each heading. Write one or two sentences on what the piece argues and what it asks the reader to do. Fail if you cannot, or if the skim gives a different argument from the body.
3. **Round 1:** run the hard fails and fix them. Then the soft flags, the structure and voice tests and the CTI checks.
4. **Rounds 2 and 3:** re-run the hard fails over your own fixes only. Stop when none remain, or after round 3.
5. Write the report (format at the end).

## Hard fails: fix without asking

One sighting is enough. Show each fix in the diff.

| Hard fail | Examples | Fix |
|---|---|---|
| Em dashes, and spaced en dashes used as em dashes | 'The actor — known for stealth — pivoted' | Comma, colon, parentheses or full stop. Unspaced en dashes in ranges stay |
| Chatbot residue | 'I hope this helps', 'Certainly!', 'Would you like…' | Delete |
| Cutoff, refusal and source-availability disclaimers | 'based on available information', 'not widely documented' | Delete, or name the specific collection gap |
| Placeholders and tool artefacts | '[Your Name]', '2025-XX-XX', `oaicite`, `utm_source=chatgpt.com` | Remove; flag the missing source |
| Tier A words (list below) | 'delves into', 'a testament to' | Plain word, or cut |
| Inflated significance | 'plays a pivotal role', 'in today's evolving threat landscape' | State the specific effect |
| Trailing participle analysis | '…, highlighting the group's growing sophistication' | Cut, or make it a sourced sentence |
| Copula avoidance | 'serves as', 'stands as', 'boasts' | 'is', 'has' |
| Negative parallelism against a straw man | 'This isn't about X. It's about Y.' with nobody holding X | State Y |
| Vague attribution | 'Experts warn', 'researchers have observed' | Name the source, or flag the claim |
| Performative punchy lines and staged run-ups | 'Let that sink in.', 'Here's the thing.', 'The result? Chaos.' | State the point plainly |
| Sayings that sound deep | 'At its core', 'The real question is' | Cut |
| Formulaic summaries and outlooks | 'In conclusion', 'Despite these challenges', a 'Future outlook' heading | Cut; the closing key judgement does this job |
| Formatting by rule | Title Case headings, emoji, bold on random phrases, '**Label:** text' bullets everywhere | Sentence case; bold at most one item per section |
| Abstract triads | 'fast, reliable and scalable'; 'patch, monitor and educate' | Keep the real items only |
| Uncertainty-scale breaches | Likelihood and confidence in one sentence; 'believe', 'may', 'might', 'possibly', 'probably', 'could potentially', 'almost certainly' as estimative words; hybrids ('low to moderate'); likelihood on an observation | Rewrite to `report-writing` section 5 at the same strength |
| Elegant variation of entity names | 'the actor… the group… the cluster…' for one entity | One name per entity; aliases once |
| Off-standard spelling outside names and quotes | With the default Australian/British standard: 'prioritize', 'defense', 'analyze', 'behavior' | The organisation's standard (`report-writing` section 3; in the report builder, `meta/style` `language`) |
| The wrong quotation marks in the author's own prose | With the default: "like this" | 'like this'; verbatim quotes keep their marks |
| First person in an organisation's piece | 'I assess', 'my view' | '<Author> assesses', 'we' (talks and requested personal posts excepted) |

The three voice exceptions in `report-writing` section 1 are not hard fails: a real, attributed objection; a contrast against a view people actually hold; a closing restatement that adds a falsifier, implication or next step.

## Soft flags: report, never auto-fix

Give a line reference and a one-line reason. 'Fixing' plain formal prose risks stripping meaning.

- Too-even sentence rhythm, or runs of three or more clipped declaratives (the mid-2026 AI rhythm). Also sentences over 25 words or with nested clauses.
- Stacked qualifiers; generic abstractions with no name, number, date or artefact; tidy paragraphs with no verdict.
- 'Associated with' or 'linked to' without evidence or a confidence label; over-stressed identification ('was identified by [vendor] as').
- Nominalisation density; passive voice with a missing actor; transitions used as glue ('Additionally', 'Furthermore') in density; re-explaining what the reader already knows.
- A lone 'Y rather than X' or 'does not by itself establish'. Often a legitimate CTI caveat; hard fail only when stacked or aimed at a straw man.
- Tier B words at two or more per paragraph, or more than about one per 200 words.
- Hedged verbs where a stronger claim is defensible ('would have surfaced' vs 'would have prevented'). The author owns the call.
- A changed confidence level you think the evidence needs. Never change it yourself.

## Word lists (versioned 27 November 2026, review quarterly)

**Tier A, ban outright:** delve(s), underscore(s) (figurative), showcase/showcasing, tapestry, testament, pivotal, intricate/intricacies, interplay, meticulous(ly), vibrant, boasts, bolstered, garner, enduring, multifaceted, nestled, renowned, profound, deep dive, indelible mark, deeply rooted, evolving/ever-changing landscape, 'in today's … world', plays a crucial/pivotal/vital role, serves as, stands as, setting the stage for, marks a turning point, reflects broader, valuable insights, align with, resonate with, fostering, it's important to note, it is worth noting, let's dive in, here's what you need to know, let that sink in, at its core, the real question is, in conclusion, in summary, despite these challenges, realm, symbiotic, pinnacle, synergy, it is imperative, crucially, gathering dust, journey (figurative), demystifying.

**Tier B, flag in density:** crucial, key (adjective), additionally, notably, furthermore, moreover, comprehensive, robust, enhance, highlight (verb), ensuring, landscape, leverage, foster, navigate (figurative), seamless, streamline, potential, insights, particularly, actually, quietly, steady, practical, dependable, matters, clearer, prioritise, associated with, in connection with, rather than, does not by itself establish.

**Allow-list, never flag:** key judgement; API or encryption key, key exchange; threat landscape when it is the literal subject (including 'cyber threat landscape' reports); robust in statistics; underscore for the `_` character; potentially unwanted program; associated with when the link is evidenced and labelled; highlight as a UI term; leverage inside a quoted framework; critical infrastructure and critical asset; any word inside code, IOCs, quotations, titles or proper names.

## Structure and voice tests

For articles, reports and short versions. Cite the quoted draft text for each failure.

1. **Bottom line first.** The report-level key judgement, confidence, decision and one priority action come before anything else. For a web article, the impact on people (high level, dot points) comes before the framework.
2. **Key judgement blocks.** Every judgement section opens with an italic *Key judgement:* block giving the judgement and why. Reference sections (methodology, IOCs, detections, update history, appendices) skip it. No humour, bold or banned hedges inside. The closing block adds the implication, what would change it, or what to watch; if it only repeats, flag it.
3. **A human voice, not a performative one.** Flag contrast pairs built for effect, repeated punchlines, and fragments or one-line paragraphs used for drama. Offer a rewrite in the plain, slightly casual 'we' register, each sentence carrying one idea to the next. Do not just say 'make it more human'.
4. **Short opening.** One strong paragraph, then one on what the piece is about. Cut the rest.
5. **Prove first, justify after.** Examples and evidence before rationale and framework.
6. **Headings carry the takeaway**, not just a label. The first sentence of each section states its point.
7. **Dense paragraphs split** with descriptive subheadings or callouts. Confidence assessments work well as callouts.
8. **Title.** Short enough for the hero image in two or three lines; names the attack type and the target; avoids a single vendor's actor name. Offer two or three options, at least one statement form ('Preventing APT attacks on power grids: lessons from Ukraine') and one short question. Do not pick.
9. **Imagery** (web pieces). Large, literal hero image of the subject, contrasting with the page; one copy with the title overlaid for social and one clean; high resolution checked on the published render; visual breaks without unnecessary diagrams.
10. **Unclear sentences.** Quote any sentence a non-specialist could not parse. Offer a plainer rewrite, or delete and go straight on.
11. **No generic conclusion.** Web pieces end on a call to action with the organisation's contact line, not a 'Conclusion' heading or recap.
12. **Voice moves present** where they fit (`report-writing` section 8). Flag a draft with none as reading like 'a careful analyst, not the author'. Humour: at most one light line in a long report, never at victims, operators, safety, juniors or individuals.

## Social posts

LinkedIn model, about 100–130 words in five short paragraphs:

1. Open on the reader's stake (a broad, forward-looking question any defender shares), not the article's twist.
2. One impact number from the case, plus a recent, relatable event if one exists.
3. The article's question, the method in everyday words, then the view as 'we think'.
4. 'We' and 'our', not the organisation in the third person.
5. No lists and no takeaway dump: the post teases, it does not summarise.
6. No performative lines.
7. Softer, inviting claim; confidence-only mode if an assessment appears.
8. End by inviting the reader in ('Have a read and tell us if you agree' or 'Tell us where you think we're wrong'). The link goes in the first comment, not the body.
9. Use the title-overlay image.

X: one judgement in confidence-only mode, plus the link. A thread only when asked.

Offer one full rewrite in the model's register when asked. Do not change facts or numbers. Flag any new hook as needing a source check.

## Talks

- Write out the throughline in one sentence; every headline must serve it.
- Each slide headline is a full-sentence assertion, at most two lines; the body is visual evidence plus labels, not bullets.
- Confidence in the headline or a corner tag; reasoning and alternatives in the notes; same wording as the report.
- Hook first, throughline in the first minute or two; no agenda or bio slide as the opener.
- Humour mid-talk at a transition, marked droppable, never in a headline.
- Close on the restated throughline and two or three Monday actions.
- IOCs, full commands, rules and long tables go to the companion report, with a pointer.

## CTI checks

- The decision the piece supports and the reader it serves are named or obvious.
- Actions start with a verb and say What, Why, When and Who; 'do not' warnings where responders could do harm.
- Facts take no assessment language; every assessment has a confidence level; low-confidence judgements say what would raise them.
- Attribution level matches the evidence; alternatives not ruled out are disclosed; vendor actor names are treated as claims; aliases appear once.
- No certainty theatre or fear marketing; significance shown by counting or comparison.
- IOCs curated (atomic and computed apart), not dumped.
- Trivia test: actor detail that answers no reader's decision question is flagged for cutting.
- OT pieces carry the OT block: consequence (physical or service effect, duration, who is affected), protocol and asset class, how the environment allowed it, control mapping, asset-owner actions with 'test before you change', and anything withheld and why.
- A 'what we don't know' section names the gaps that would change the assessment.
- Long reports have an appendix saying the ratings map to the FIRST CTI SIG scale.
- Quotes, statistics and indicators are checked against their sources (in the report builder, `check_quotes.py` against the cards' sources); otherwise list them under 'Outside this review'.

## Does it read as AI?

Give a verdict on every review: **reads human**, **mixed**, or **reads AI-drafted**. Base it on:

- Hard-fail tells per 1,000 words before fixes (count them).
- Discourse-level tells: too-even or too-clipped rhythm, tidy paragraphs with no verdict, generic abstraction, 'rather than' framings, staged run-ups, summarising closers.
- Human signals: specific names, numbers and artefacts; uneven rhythm; real objections; opinions with a basis; small asides that carry the point.

Tells are symptoms, not proof. Perfect grammar, formality, bland prose and transition words on their own are not evidence. Say which passages read most and least like a person, and why.

## Report format

**Verdict:** ready to publish, or not yet, with the single biggest reason in one sentence.

**Does it read as AI?** Verdict, tells per 1,000 words, the passages driving it.

**Skim test:** what the piece argues, from headings, key judgement blocks and first sentences only.

**Hard-fail fixes:** a unified diff (or a before → after table for prose without line numbers), grouped by round. Count per type.

**Findings:** ranked, most important first. For each: test or flag, quoted text with line reference, why it matters in plain words, concrete fix.

**Checklist:** pass or fail.

- [ ] Bottom line first, with confidence, decision and one action
- [ ] Key judgement blocks present, italic, judgement and why; reference sections exempt; closings add something
- [ ] No hard fails left
- [ ] Uncertainty scale followed
- [ ] Reads like a person: no performative pairs, punchlines or dramatic fragments; varied rhythm
- [ ] Evidence before rationale; headings carry takeaways
- [ ] Actions with What, Why, When, Who
- [ ] What we don't know stated
- [ ] The organisation's spelling standard and quotation marks
- [ ] Ends on a call to action (web) or invitation (social), not a recap

**Outside this review:** one-line notes on technical or factual concerns. Do not fix them.

## What not to flag

- Technical accuracy, sources, citation formatting (except the uncertainty scale).
- Length of detail that is already split into skimmable pieces.
- 'Surfaced' versus 'prevented', and which title form to use: offer both, leave the call to the writer.
- Production placeholders that are not in the published text, unless they block the call to action.
- Posting time, unless asked.
