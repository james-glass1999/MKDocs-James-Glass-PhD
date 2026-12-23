# ArriveBCN: MoSCoW Backlog

**Project:** [ArriveBCN](https://arrivebcn.com) · **Artifact:** Prioritised backlog · **Version:** 1.0, December 2026 · **Author:** James Glass

## Purpose

This backlog turns the gaps found in the [stakeholder map](stakeholder-map.md), [personas](personas.md) and [as-is journey map](journey-map.md) into a prioritised list of next steps for ArriveBCN. Every item traces back to a piece of evidence: a survey answer, LinkedIn feedback or a persona need.

## How I prioritised

| Priority | Meaning | Rule I used |
|---|---|---|
| **Must have** | Do in the next release | Fixes a pain point found in the research, or is needed to learn from real users, and is small enough to do soon |
| **Should have** | Important, but the site works without it | Serves one persona well, or needs more effort |
| **Could have** | Nice to have when there's time | Asked for by one or two people, or adds value without fixing a pain point |
| **Won't have (this time)** | Out of scope for now | Risky, against the project's principles, or too costly to maintain yet |

Effort is my estimate: **S** (a day or less), **M** (a few days), **L** (a week or more, or ongoing upkeep).

## Already in place

These came out of the same research and are live on the site, so they aren't in the backlog: the planner with an ordered route for each situation, daily monitoring of 42 official pages with "last checked" dates, a guide to getting appointments, the non-resident bank account route, the 6-month rule for UK driving licences, a Spanish version of every page, an email address for reporting mistakes, and visitor counts (GoatCounter).

## Must have

| ID | Item | Who it helps | Evidence | Effort |
|---|---|---|---|---|
| M1 | **Feedback on every guide**: a "Was this helpful?" yes/no and a link to report a mistake. Today, mistakes can only be reported by email from the About page and the planner | All personas; ArriveBCN | No follow-up interviews were done, so feedback through the site is the main way to learn from users | S |
| M2 | **A short reassurance note** in the planner results and the appointments and TIE guides: delays are normal, and it gets easier | All personas, especially Sarah | LinkedIn feedback from a therapist: the waiting wears people down more than the paperwork; the TIE was the lowest point in the journey map | S |
| M3 | **"Renting before your paperwork is ready"** section in the renting guide: what to offer a landlord when you don't yet have an NIE, Spanish payslips or a Spanish bank account. The guide already covers temporary and seasonal contracts; this adds the newcomer's side | Sarah, Marco, Amira | LinkedIn feedback from a property company founder; the rental and padrón loop in the journey map | M |

## Should have

| ID | Item | Who it helps | Evidence | Effort |
|---|---|---|---|---|
| S1 | **Count planner completions** as an event in GoatCounter, so success can be measured | ArriveBCN | Needed for [KPI K3](kpis.md#use) | S |
| S2 | **"What your employer does, and what you do"** in the planner results for people with a sponsored work permit | Amira | Persona need; one respondent's company provided a lawyer, but the rest was up to them | M |
| S3 | **Buying property: get your NIE before the notary date**, a short section in the NIE guide | Newcomers who buy | LinkedIn feedback from a property company founder | S |

## Could have

| ID | Item | Who it helps | Evidence | Effort |
|---|---|---|---|---|
| C1 | **Email alerts when a rule changes**, using the existing monitoring | All personas | Planned in the original project plan; contradictory and stale information was a problem for 6 of 19 | M |
| C2 | **A third language** | Amira | One survey respondent asked for instructions in at least 3 main languages | L |
| C3 | **A short, clearly labelled list of vetted gestorías and lawyers**, possibly with referral links | Newcomers with complex cases | 7 of 19 paid for help; the stakeholder map recommends saying plainly when a case needs a professional | M |
| C4 | **A "Leaving Barcelona" guide**: tax, deregistering, unemployment benefit, pension, lease and deposit, padrón, residence card and car | Residents who have lived here a few years and are moving abroad | Scope change: not backed by the survey, which only asked about arriving. Raised by the product owner. | M |

### Scope change: C4

C4 widens ArriveBCN from arriving to leaving, so I logged it here rather than adding it straight to the site. A research draft exists, fact-checked against official sources, but it's kept off the live site.

**Acceptance criteria before it goes live:**

1. Every step links to an official source, and anything that can't be confirmed is cut rather than guessed.
2. The guide is reviewed by the product owner.
3. A Spanish version is published at the same time.
4. Its official sources are added to the daily page monitor.
5. Its home on the site is decided, for example a "When you leave" section, so it doesn't blur the "arrive" focus.
6. Its use is measured like the other guides (see [KPIs](kpis.md)), to show whether leaving deserves more than a Could have.

## Won't have (this time)

| ID | Item | Why not |
|---|---|---|
| W1 | **Booking appointments automatically** | Bots that grab appointments are part of the problem: one respondent said they took DGT slots within seconds. Excluded in the project plan. |
| W2 | **A chatbot giving personalised legal answers** | Too risky without legal review. Excluded in the project plan. |
| W3 | **Publishing rule changes without human review** | Accuracy is the site's main value. Excluded in the project plan. |
| W4 | **City sections for other Spanish cities** | The Spain-wide guides already apply everywhere, but local pages need monitoring too. Revisit once Barcelona usage shows demand. |

## Progress

| ID | Status | What's done |
|---|---|---|
| M1 | **Done** (23 Dec 2026) | "Was this page helpful?" on every guide, counted anonymously, plus the existing report-a-mistake link. Feeds KPI K4. |
| M2 | **Done** (23 Dec 2026) | A note that waiting is normal, with the survey figure, in the planner results and the appointments and TIE guides. |
| S1 | **Done** (23 Dec 2026) | An anonymous event each time the planner shows a route. Feeds KPI K3. |
| M3 | **Done** (22–23 Dec 2026) | The planner now shows what each step **needs** and what it **unlocks**, and a "Stuck in a loop?" section gives the official ways out of the common loops: padrón without your own contract, NIE before signing a lease, a bank account without an NIE. Prompted by a second comment from the same property company founder. A renting section on what to offer a landlord before your paperwork is ready followed on 23 December. |
| S3 | **Done** (23 Dec 2026) | A "Buying property? Get your NIE before the notary date" section in the NIE guide, in English and Spanish, with official sources. |
| C4 | **Done** (23 Dec 2026) | The Leaving Barcelona guide, in English and Spanish, under a new "When you leave" section. All six acceptance criteria met: official sources for every step (anything unconfirmed was cut), product owner review, Spanish version, sources added to the daily monitor, a separate home on the site, and use measured through "Was this page helpful?". |

## Traceability

| Item | Pain point or need | Source |
|---|---|---|
| M1 | No direct user feedback | [Stakeholder map](stakeholder-map.md#how-arrivebcn-engages-with-each-group), limits of the [personas](personas.md#limits) |
| M2 | Waiting is stressful | [Stakeholder map: LinkedIn feedback](stakeholder-map.md#feedback-on-linkedin), [journey map: residence card](journey-map.md#3-residence-card-tie) |
| M3 | Renting before paperwork | [Journey map: settling in](journey-map.md#2-settling-in) |
| S1 | Measuring success | [KPIs](kpis.md) |
| S2 | Employer and newcomer roles unclear | [Persona: Amira](personas.md#amira-non-eu-professional) |
| S3 | NIE needed before buying | [Stakeholder map: LinkedIn feedback](stakeholder-map.md#feedback-on-linkedin) |
| C1 | Contradictory, stale information | [Survey at a glance](stakeholder-map.md#survey-at-a-glance) |
| C2 | Language barrier | [Persona: Amira](personas.md#amira-non-eu-professional) |
| C3 | Many people pay for help | [Survey at a glance](stakeholder-map.md#survey-at-a-glance) |
| C4 | Paperwork when leaving Spain | None yet: a scope change, to be validated by measuring use |

## Next

The [KPIs](kpis.md) define how to tell whether these changes work, starting with S1.
