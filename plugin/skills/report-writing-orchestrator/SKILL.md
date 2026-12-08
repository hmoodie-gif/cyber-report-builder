---
name: report-writing-orchestrator
description: "Plan and run a threat intelligence writing job end to end: long CTI report, short version or blog, LinkedIn or X post, talk and slides. Asks for the key judgement, confidence, audience and action first, outlines the key judgements before any prose, drafts with report-writing, then reviews in a fresh context for up to 3 rounds and shows the writer the diff and flags. Use when someone asks to write, draft, turn into or convert a piece for publication, or to turn a report builder draft into a finished report."
---

# Report writing orchestrator

Load `report-writing` first; it holds the rules. This skill holds the process and one framework per format.

## 1. Intake: ask before drafting, every time

Ask these four first, in one message. Offer a suggested answer for each when the source material makes one obvious, so the writer can reply 'yes'.

1. **Key judgement:** what does the author assess, in one sentence?
2. **Confidence:** high, moderate or low, and the basis in a few words.
3. **Audience:** strategic (board, executives), operational (campaign defenders, CTI leads), tactical (SOC, detection engineers) or OT engineers and asset owners.
4. **Action:** the one thing the reader should do after reading.

Then settle, with defaults:

- **Format** (default from the request), **length** (section 9 of `report-writing`), **person** (the organisation's 'we'; talks first person; personal posts first person on request), **TLP** (default TLP:CLEAR for public pieces).
- Where the evidence lives. In the report builder it is the builder's cards (each with its exact quote, source and location) and the plan on its Framework tab: read them first, and let the plan's hypothesis and sections seed the four answers.

Never draft prose before the outline of judgements exists and the writer has seen it.

## 2. Staged sequence

1. **Outline the key judgements.** Bottom line, then one key judgement per section, each with its confidence. Show it to the writer as a short list.
2. **Reverse-outline against the bottom line.** Each section's judgement must support or qualify the bottom line and change what the reader knows. Merge sections that repeat; cut any that answer no decision question.
3. **Draft with `report-writing`.** Evidence before rationale. Key judgement blocks under each heading. Closing blocks add the implication, what would change it, or what to watch.
4. **Evidence pass:** check every quote word for word against its source (in the report builder: `load-evidence`'s `scripts/check_quotes.py paragraph`), and check statistics, CVEs, URLs, ATT&CK IDs and IOCs against where they came from. Never invent a source, page or figure: mark a gap `[citation needed]`.
5. **Review.** Run `report-writing-review` in a fresh context that sees only the draft, never the brief or this conversation: a subagent given only the draft's path where the session has one (it writes `<name>.reviewed.<ext>` and returns a report). Where none is available (most chat apps), apply `report-writing-review` yourself: re-read the draft from the top, judge it only from the text, and tell the writer the review was not a fresh-context one. For a fresh one, they can paste the draft into a new chat and ask for a report writing review.
6. **Repeat up to three rounds** while hard fails remain. Apply writer-approved soft-flag fixes between rounds yourself, then re-run the reviewer on the new file.
7. **Present to the writer:** the diff of hard-fail fixes, the soft flags, the AI verdict and the title options. The writer decides the soft flags. Never publish or post.

Save drafts as new files beside the original, never overwrite. In the report builder, a new draft is a new draft in its draft list, and changes follow the report's edit setting (`edit-draft`).

## 3. Long report

Microsoft and Talos band: 2,000–3,500 words, with indicators and rules in appendices or a repository.

```
# <Title: names the attack type and the target, in common words>

<Bottom line, 3–5 sentences: the report-level key judgement, its confidence (separate
sentence), the decision it supports, and the one priority action.>

| Decision question | Key finding | Confidence | Likelihood (forward claims only) |
(3–5 rows)

Also tracked as: <vendor aliases, one line>

## <Message heading: what happened>
*Key judgement: …*
Timeline braided with the context that answers the questions it raises. Open on the concrete
moment of discovery or compromise.
*<Closing key judgement that adds the implication or what to watch.>*

## <Message heading: how it worked>          (attack lifecycle; one observed instance per technique)
## <Message heading: who is behind it>       (attribution level the evidence supports; alternatives;
                                              what would change it)
## <Message heading: what it means>          (consequence; OT block where relevant)
## What to do                                (What, Why, When, Who; 'do not' warnings; one small first job)
## What we don't know                        (gaps that would change the assessment)

## Methodology and collection gaps           (no key judgement block from here down)
## Detections
## Indicators                                (curated; atomic and computed apart; defanged)
## About our confidence ratings              (maps to the FIRST CTI SIG scale; source grading if used)
## Update history
```

**OT block** for OT pieces, inside 'what it means': consequence (physical or service effect, duration, who is affected), protocol and asset class, how the environment allowed it, control-framework mapping, asset-owner actions with a 'test before you change' note, and anything withheld and why. Recommend testing only in approved labs, spares or exercises.

Web articles close on a call to action with the organisation's contact line, as a callout with a 'Get in touch' link whose subject is the topic. No 'Conclusion' heading.

## 4. Short version and blog

GTIG and Dragos band, about 1,000 words. Blogs use this shape too.

1. Title, then a visible link to the full report in the first lines.
2. Bottom line: the key judgement, its confidence, the action.
3. Three to five key findings, each a bold one-line judgement with two or three sentences of evidence.
4. What to do: imperative bullets with What, Why, When, Who.
5. What we don't know, in two or three sentences.
6. Call to action.

Same evidence rules as the long report; fewer citations, but nothing the long report does not support. Can be a little warmer.

## 5. LinkedIn

100–130 words in five short paragraphs. Model:

> APTs aren't going to stop targeting critical infrastructure. What can we do to make the next attack harder?
>
> In 2015, attacks on Ukraine's power grid left around 225,000 customers without electricity for hours. This July, attacks on more than 30 Minnesota water systems triggered a statewide cybersecurity response.
>
> Could consequence modelling help us spot the paths to disruption before attackers exploit them?
>
> In our latest article, we revisit Ukraine's grid attacks with that question in mind: start with the outcome we want to avoid, then work backwards to understand how an attacker could make it happen and where we could stop them. We think this could have exposed opportunities to act before the disruption.
>
> Have a read and tell us if you agree. Link in the comments.

(This model predates the scale rules. In new posts, a formal assessment uses confidence-only mode; a soft 'we think' view with no confidence term is fine.)

Shared stake first; one impact fact plus a recent hook; the question and method in everyday words; the view; an invitation. No lists. Link in the first comment. Title-overlay image.

## 6. X

One judgement in confidence-only mode, plus the link. Under 280 characters. A thread only when the writer asks, at most five posts, the judgement in the first.

## 7. Talk

Before any slide, write:

```
TALK: <hook title>: <literal subtitle>
Throughline (one sentence): ...
Audience: <expert / mixed / executive>   Slot: <25 min>   Person: first person
Abstract (Black Hat three parts): the problem, what is new, what attendees take away
```

Then one block per slide:

```
--- Slide 4 of 18 · target 1:30 ---
HEADLINE (assertion, one sentence, max two lines):
ON SCREEN (evidence, labels only, max two short lines of text):
SPEAKER NOTES (full sentences, said aloud):
  Claim:
  Evidence: <name the source and date>
  Confidence: we have <level> confidence because <reason>. <What would raise it.>
  Optional humour [DROPPABLE]: <one line, never about victims, juniors, individuals or safety>
  Transition: <sets up the next slide's assertion>
  Companion pointer: <report link or QR>
```

Rules: hook first (an incident moment, a surprising number, or the question), throughline within two minutes, no agenda or bio opener. A 25-minute slot holds one throughline, two or three findings and one action slide. Humour mid-talk at transitions. Close by restating the throughline, give two or three Monday actions, then thank you. A bookend ('If you learn nothing from today but this…', restated near the end) is the model. Do not send the deck ahead; publish the report with or after the talk.

## 8. Converting an existing draft

1. Read it fully without editing. Note the audience, the decision and every factual claim.
2. Run intake with suggested answers drawn from the draft.
3. Outline its judgements as they stand; show the writer where the structure departs from the format.
4. Convert voice and structure; keep the writer's directness, questions and real objections.
5. Mark any claim you cannot source as `[citation needed]`; never drop or invent.
6. Review as in section 2, and end with a short change log.
