---
name: report-writing
description: "House rules for public threat intelligence writing: long CTI reports, short versions and blogs, LinkedIn and X posts, talks and slides. Covers precedence, authorship, spelling, the key judgement block, the FIRST CTI SIG uncertainty scale, craft principles, voice moves, humour limits and the banned AI-tell words. Use when drafting, converting or editing any piece that will be published, or when another report-writing skill asks for the rules."
---

# Report writing

A good intelligence piece lets a busy reader say: I know what the author assesses, how sure they are, why, and what I should do on Monday. Every claim can be checked.

Related skills: `report-writing-orchestrator` plans a piece and runs the process; `report-writing-review` checks a draft in a fresh context. In the report builder, `load-evidence` and its word-for-word quote checker handle quotes and citations; `coach-section`, `writing-craft` and `title-ideas` work on one section at a time.

**Your house.** Where this skill says "the author", use your organisation's or your own name as the author of record. Set three things once per organisation and keep them: the author's name, the spelling standard (section 3) and the contact line for web pieces (section 9). Where they are not set, ask once. **In the report builder** the report's style sets them: read `meta/style` (each field wins; a field left out comes from `pack/manifest.style`, else no author, voice "we", US English, the FIRST CTI SIG scale) and follow its author, voice, spelling and uncertainty scale instead of asking.

## 1. Precedence

When rules conflict, the higher one wins:

1. **Accuracy and assessment clarity.** Facts, numbers, names, dates, sources and the uncertainty scale.
2. **The gate.** No AI tells (section 10, full list in `report-writing-review`).
3. **Voice.** The voice moves and humour (section 8).
4. **Craft.** The principles in section 7.

Three voice moves pass the gate even though they look like AI patterns:

- An objection that is real and attributed ('We hear this a lot: …') is not a straw man.
- A contrast against a view people actually hold is not negative parallelism.
- A closing restatement that adds a falsifier, an implication or a next step is not a formulaic summary.

## 2. Author and person

- The organisation is the author. '<Author> assesses with moderate confidence that…' for formal assessment sentences; 'we' in running prose. Spell out the organisation's full name with its short form on first use where readers may not know it.
- No 'I', 'my' or 'me' in an organisation's pieces. First person only for personal posts the writer asks for, and in talks, which default to first person. Assessment lines on slides stay in the organisation's wording.
- Never invent experience. 'Across the incidents in this report…', not 'In my years…'.
- Second person to the reader is fine: 'Start with one function.'

## 3. Spelling and punctuation

- One spelling standard per organisation, held throughout. The default here is Australian and British English (organisation, prioritise, analyse, defence, behaviour, centre, modelling, licence (n.) and license (v.), practice (n.) and practise (v.)). An organisation that writes US English sets that instead, and the review checks against it.
- Exceptions stay as written: proper names and an organisation's own spelling of its name, quotations, titles, code, commands, IOCs, ATT&CK technique names.
- Pick one quotation-mark style for your own prose (default: single marks, double inside them). Verbatim source quotes keep their own marks.
- No em dashes, and no spaced en dashes used as em dashes. Use a comma, colon, parentheses or a full stop. An unspaced en dash in a number or date range (10–40%, 2021–2026) is fine.
- Dates as 13 October 2026. Sentence case headings. Bold at most one item per section.

## 4. Structure: the key judgement block

The key judgement is the spine of every piece.

- **Bottom line first.** The report-level key judgement, its confidence, the decision it supports and the one priority action, before anything else.
- **Each section opens** with an italic block under its heading, starting *Key judgement:*, giving the judgement and why. A skimmer reading only headings and blocks should get the whole argument.
- **The body is the evidence** and the growing assessment. Examples and evidence come before rationale.
- **A longer key judgement closes the section.** It must add something: the implication, what would change it, or what to watch. A closing block that only repeats the opening reads as an AI recap: rewrite or cut it.
- **Skip the block** in sections that hold no judgement: methodology, IOCs, detections, update history, appendices.
- No humour, no bold and no hedging words inside a key judgement block.
- If a section's judgement repeats the previous one, merge the sections.

Example:

> *Key judgement: It is likely that the cluster will reuse this loader against water utilities in 2027. We have moderate confidence in this judgement, because the infrastructure overlap rests on one certificate pivot.*

## 5. Facts, assessments and the uncertainty scale

Use the FIRST CTI SIG terms ('Communicating Uncertainties in CTI Reporting'). An appendix in each long report says the ratings map to FIRST, and explains FIRST's A–F / 1–6 source grading when the report uses it.

**Facts take no label.** Use fixed verbs: observed, confirmed, reported (with the source named). 'Dragos reports…' is a source claim, not the author's judgement.

**Every assessment carries a confidence level**, stated in words:

| Confidence | Use when |
|---|---|
| High | Good-quality information from several collection sources; a clear judgement is possible |
| Moderate | Credible and plausible but uncorroborated, or open to several interpretations |
| Low | Fragmentary information, or sources of doubtful reliability |

**Likelihood only for forward-looking claims:**

| Term | Range |
|---|---|
| Highly unlikely | under 10% |
| Unlikely | 10–40% |
| Even chance | 40–60% |
| Likely | 60–90% |
| Highly likely | over 90% |

Rules:

- Likelihood and confidence never share a sentence, and neither converts into the other.
- No hybrids ('low to moderate'). No likelihood on an observation or on 'not observed' evidence.
- Gaps read 'we have not determined…'. Each low-confidence judgement says what would raise it.
- Banned as estimative words: believe, may, might, possibly, probably, could potentially, almost certainly. 'Believe' becomes 'assess'. ('May' as permission, or the month, is fine.)
- LinkedIn, X and slide corner tags use confidence only: '<Author> assesses with moderate confidence that…'.
- Bold claims are welcome in bottom lines and closings, but each carries a label and a stated basis.

## 6. Names and attribution

- One name per entity throughout. Give vendor aliases once, in one line, near the top. No elegant variation ('the actor… the group… the cluster…' for one thing).
- Another vendor's actor name is a claim, not a fact: 'tracked by Microsoft as…'.
- Attribute at the level the evidence supports, say which alternatives were not ruled out, and say what would change it. Signals from one source or pivot count as one.
- Name the plain state or sponsor wherever the evidence supports it.

## 7. Craft principles

Worked examples for each are in `references/principle-examples.md`.

1. Fix the structure before the sentences: outline the key judgements first, then reverse-outline the draft against the bottom line.
2. Lead with the point, make one ask, format sparingly.
3. Open long pieces on a concrete moment (discovery or compromise), right after the bottom line, not on actor background.
4. Make the method visible: name the telemetry, pivot or query behind each finding.
5. Show the document: one decoded command, log event (source plus event ID) or fingerprint on the page.
6. Attribute every contested claim to its source.
7. Be definitive where the evidence is, and open where it is not.
8. Let restraint carry the weight: no fear adjectives; show significance by counting or comparison.
9. Braid the timeline with the context that answers the questions it raises.
10. One concrete example for each abstraction: each ATT&CK technique named gets one observed instance.
11. Common words, untangled sentences, precise terms defined once. Slow down with short sentences at the technical crux. Flag sentences over 25 words and nested clauses.
12. Compress: cut actor detail that answers no reader's decision question.
13. Plain surface, pressure underneath: write the gravest findings (safety, OT consequence) in the plainest declaratives.
14. Turn every section: each key judgement changes what the reader knows.
15. Earn the humour and aim it at absurdity (section 8).
16. End where you began, and hold honest tension: return to the bottom line, add what would change it and what to watch.

Vary sentence length. Short-only prose is the current AI rhythm, as much a tell as ornate prose.

## 8. Voice

Carry the voice through moves, not persona:

- **Answer the reader's objection** in their words: 'We hear this a lot: …', then the answer.
- **Bookend the bold assessment**: state it in the bottom line, return to it in the closing key judgement with what would change it.
- **Doubt the headline number**: set a vendor's claim against the counter-data, with its source.
- **Offer a small first commitment**: one function, one asset, one exercise, one record.
- **Invite disagreement** at the end of social posts: 'Tell us where you think we're wrong.'
- **One deadpan line** about cyber-work absurdity, outside any key judgement.
- Say when the author changed an assessment. Nobody, however expert, is always right.
- Local flavour comes from place ('any organisation in the region') and understatement, not slang.
- Keep the writer's own sentence forms: one sentence joined by 'but' beats two clipped contrast lines.
- Military and OODA framing is welcome: freely in talks and personal posts, at most one explained reference in a report.

**Humour** is dry and self-aware, aimed at the absurdities of cyber work: vendors and hype, the profession's own rituals (PIR spreadsheets, long reports, the ATT&CK Navigator), the analyst stereotype, and the writer themselves.

- Never at victims, operators, safety impact, junior practitioners or any individual practitioner.
- Never inside a key judgement or a slide headline. Never sweary; mild exasperation is fine.
- Three tests: it arises from the material, it carries part of the point, it does not recur.
- Ceiling: one light line per long report. Short versions can be a little warmer. Talks run freer, placed mid-talk at a transition and marked droppable.
- Persona lines and self-heckles stay in first-person talks.

## 9. Formats

| Format | Length | Shape |
|---|---|---|
| Long report | 2,000–3,500 words plus appendices | Bottom line, Key Findings table (3–5 rows), alias line, message-headed sections with key judgement blocks, what to do, what we don't know, reference matter |
| Short version or blog | about 1,000 words | Bottom line, 3–5 key findings, what to do, what we don't know, visible link to the full report |
| LinkedIn | 100–130 words | Shared stake or question, one impact fact, the question and method in plain words, a 'we think' view, invitation; link in the first comment |
| X | one post or a short thread | One judgement in confidence-only mode, plus the link |
| Talk | 25-minute slot | Throughline, assertion headline slides with speaker notes, two or three findings, one action slide |

Web articles end on a call to action ('If you would like help with [topic], get in touch') with the organisation's contact line, not a 'Conclusion' heading. The full frameworks are in `report-writing-orchestrator`.

## 10. Gate summary

Prevention is cheaper than repair. Never write these; the reviewer auto-fixes them:

- Em dashes; chatbot residue; cutoff and 'based on available information' disclaimers; placeholders and tool artefacts.
- Inflated significance, trailing '…, highlighting X' clauses, 'serves as' and 'stands as' for 'is', straw-man 'This isn't X. It's Y.', 'Experts warn', staged run-ups ('Here's the thing.', 'The result? Chaos.'), 'At its core', 'In conclusion' and 'Future outlook' headings, Title Case headings, abstract triads.
- **Tier A words:** delve(s), underscore(s) (figurative), showcase, tapestry, testament, pivotal, intricate, interplay, meticulous, vibrant, boasts, bolstered, garner, enduring, multifaceted, nestled, renowned, profound, deep dive, indelible mark, deeply rooted, evolving or ever-changing landscape, 'in today's … world', plays a crucial/pivotal/vital role, setting the stage for, marks a turning point, reflects broader, valuable insights, align with, resonate with, fostering, it's important to note, it is worth noting, let's dive in, here's what you need to know, let that sink in, the real question is, in summary, despite these challenges, realm, symbiotic, pinnacle, synergy, it is imperative, crucially, gathering dust, journey (figurative), demystifying.
- **Tier B words** (crucial, key as an adjective, additionally, notably, furthermore, robust, leverage, landscape, potential, insights, rather than and others): fine alone, flagged at two or more per paragraph.
- Allowed: 'key judgement', 'threat landscape' when it is the literal subject, 'critical infrastructure', and any word inside code, quotes, titles or names.
